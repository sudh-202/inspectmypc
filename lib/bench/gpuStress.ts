import { createBackend, releaseBackend, type ApiChoice, type BackendHandle, type GpuApi, type SceneId } from "./gpu";
import { Store } from "./store";
import { FrameHistogram, ScreenWakeLock, errorMessage, mean, percentile, ratio, type FrameStats } from "./util";
import type { WakeState } from "./cpuStress";

/*
 * GPU stress test.
 *
 * One scene from the benchmark is drawn once per display refresh for as long
 * as the test runs. After each frame the page waits for the GPU to confirm it
 * has finished (the same technique as the benchmark), which gives two numbers
 * per frame: the frame rate actually delivered and the GPU work time.
 *
 *   load estimate = work time per frame ÷ display refresh interval
 *
 * When that is at or near 100% the GPU is saturated and the frame rate is its
 * real capacity, so a frame rate that sinks over the run means the GPU has
 * slowed down. The browser can't read GPU temperature, so that is reported as
 * "likely" throttling. A lost graphics context (driver reset) is counted too.
 */

export type LoadLevel = "light" | "medium" | "heavy" | "extreme";
export const LOAD_LEVELS: { id: LoadLevel; name: string; multiplier: number }[] = [
  { id: "light", name: "Light (0.5×)", multiplier: 0.5 },
  { id: "medium", name: "Medium (1×, the benchmark load)", multiplier: 1 },
  { id: "heavy", name: "Heavy (2×)", multiplier: 2 },
  { id: "extreme", name: "Extreme (4×)", multiplier: 4 },
];

export interface GpuStressState {
  phase: "idle" | "starting" | "running" | "done" | "error";
  api: GpuApi | null;
  renderer: string | null;
  software: boolean;
  note: string | null;
  scene: SceneId;
  load: LoadLevel;
  durationSec: number | null;
  /** Display refresh rate measured just before the load started. */
  refreshHz: number | null;
  /** Frames delivered in each completed second. */
  fps: number[];
  /** Mean GPU work time per frame (ms) in each completed second. */
  workMs: number[];
  /** Frame-interval statistics for the whole run. */
  stats: FrameStats | null;
  contextLost: number;
  wake: WakeState;
  endedBy: "timer" | "user" | "hidden" | "lost" | null;
  error: string | null;
}

export interface GpuStability {
  /** Mean FPS of seconds 2 to 30. */
  baselineFps: number | null;
  /** Mean FPS of the latest 30 seconds. */
  currentFps: number | null;
  dropPct: number | null;
  /** Lowest one-second FPS after the first second. */
  minSecondFps: number | null;
  /** Recent work time ÷ refresh interval, 0 to 100 (100 = saturated). */
  loadPct: number | null;
  saturated: boolean;
  verdict: "measuring" | "steady" | "possible" | "likely";
}

export function analyseGpu(fps: number[], workMs: number[], refreshHz: number | null): GpuStability {
  const out: GpuStability = { baselineFps: null, currentFps: null, dropPct: null, minSecondFps: null, loadPct: null, saturated: false, verdict: "measuring" };
  if (fps.length > 1) out.minSecondFps = Math.min(...fps.slice(1));
  if (workMs.length && refreshHz && refreshHz > 0) {
    const recent = mean(workMs.slice(-10));
    out.loadPct = Math.max(0, Math.min(100, (recent / (1000 / refreshHz)) * 100));
    out.saturated = out.loadPct >= 90;
  }
  if (fps.length < 30) return out;
  const baseline = mean(fps.slice(1, 30));
  out.baselineFps = baseline;
  if (!(baseline > 0) || fps.length < 60) return out;
  const current = mean(fps.slice(-30));
  out.currentFps = current;
  out.dropPct = (1 - current / baseline) * 100;
  out.verdict = out.dropPct > 15 ? "likely" : out.dropPct > 10 ? "possible" : "steady";
  return out;
}

const IDLE: GpuStressState = {
  phase: "idle", api: null, renderer: null, software: false, note: null, scene: "raymarch", load: "medium", durationSec: null,
  refreshHz: null, fps: [], workMs: [], stats: null, contextLost: 0, wake: "off", endedBy: null, error: null,
};

function nextFrame(): Promise<number> {
  return new Promise((r) => requestAnimationFrame(r));
}

export class GpuStressStore extends Store<GpuStressState> {
  private handle: BackendHandle | null = null;
  private mount: HTMLElement | null = null;
  private wakeLock = new ScreenWakeLock();
  private run = 0;

  constructor() {
    super(IDLE);
  }

  private onVisibility = () => {
    if (document.hidden && (this.state.phase === "running" || this.state.phase === "starting")) this.end("hidden");
  };

  private cleanup() {
    this.run++;
    document.removeEventListener("visibilitychange", this.onVisibility);
    releaseBackend(this.handle, this.mount);
    this.handle = null;
    this.wakeLock.release();
  }

  private wakeOff(): WakeState {
    return this.state.wake === "unsupported" ? "unsupported" : "off";
  }

  private end(by: "timer" | "user" | "hidden" | "lost") {
    this.cleanup();
    this.set({ phase: this.state.fps.length ? "done" : "idle", endedBy: by, wake: this.wakeOff() });
  }

  async start(opts: { api: ApiChoice; scene: SceneId; load: LoadLevel; durationSec: number | null }, mount: HTMLElement) {
    if (this.state.phase === "running" || this.state.phase === "starting") return;
    const run = ++this.run;
    const alive = () => run === this.run;
    this.mount = mount;
    const multiplier = LOAD_LEVELS.find((l) => l.id === opts.load)?.multiplier ?? 1;
    this.set({ ...IDLE, phase: "starting", scene: opts.scene, load: opts.load, durationSec: opts.durationSec, wake: ScreenWakeLock.supported() ? "off" : "unsupported" });
    document.addEventListener("visibilitychange", this.onVisibility);
    try {
      /* Measure the display's refresh interval before any load is applied. */
      const stamps: number[] = [];
      for (let i = 0; i < 24; i++) {
        stamps.push(await nextFrame());
        if (!alive()) return;
      }
      const deltas = stamps.slice(1).map((t, i) => t - stamps[i]).filter((d) => d > 0);
      const interval = percentile(deltas, 0.5);
      /* Below 20 Hz the browser is throttling animation frames (covered window, power saving), so don't trust it. */
      const refreshHz = interval > 0 && 1000 / interval >= 20 ? 1000 / interval : null;

      const handle = await createBackend(opts.api, mount);
      if (!alive()) {
        releaseBackend(handle, mount);
        return;
      }
      this.handle = handle;
      const { backend } = handle;
      let contextLost = 0;
      this.set({ phase: "running", api: backend.api, renderer: backend.renderer, software: backend.software, note: handle.note, refreshHz });
      void this.wakeLock.acquire().then((ok) => {
        if (ok && alive()) this.set({ wake: "on" });
      });

      const hist = new FrameHistogram();
      const fps: number[] = [];
      const workMs: number[] = [];
      const start = performance.now();
      let lastDone = 0;
      let bucketStart = start;
      let bucketFrames = 0;
      let bucketWork = 0;
      for (;;) {
        await nextFrame();
        if (!alive()) return;
        if (backend.isLost()) {
          /* Driver reset or GPU hang: count it, then try to carry on with a rebuilt context. */
          contextLost++;
          this.set({ contextLost });
          const ok = await backend.recover(10000);
          if (!alive()) return;
          if (!ok) {
            this.end("lost");
            return;
          }
          lastDone = 0;
          bucketStart = performance.now();
          bucketFrames = 0;
          bucketWork = 0;
          continue;
        }
        const a = performance.now();
        backend.draw(opts.scene, (a - start) / 1000, multiplier);
        await backend.finish();
        const b = performance.now();
        if (!alive()) return;
        if (backend.isLost()) continue; // this frame never finished; the next pass handles the loss
        if (lastDone) hist.add(b - lastDone);
        lastDone = b;
        bucketFrames++;
        bucketWork += b - a;
        if (b - bucketStart >= 1000) {
          fps.push(ratio(bucketFrames * 1000, b - bucketStart));
          workMs.push(ratio(bucketWork, bucketFrames));
          bucketStart = b;
          bucketFrames = 0;
          bucketWork = 0;
          this.set({ fps: fps.slice(), workMs: workMs.slice(), stats: hist.stats() });
          if (opts.durationSec != null && b - start >= opts.durationSec * 1000) {
            this.end("timer");
            return;
          }
        }
      }
    } catch (e) {
      if (!alive()) return;
      this.cleanup();
      this.set({ phase: "error", error: errorMessage(e), wake: this.wakeOff() });
    }
  }

  stop() {
    if (this.state.phase === "running" || this.state.phase === "starting") this.end("user");
  }

  dispose() {
    this.cleanup();
  }
}
