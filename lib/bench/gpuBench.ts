import { RENDER_H, RENDER_W, SCENES, createBackend, releaseBackend, type ApiChoice, type BackendHandle, type GpuApi, type SceneId } from "./gpu";
import { Store, pushHistory } from "./store";
import { AbortedError, errorMessage, frameStats, geomean, isAborted, makeYield, ratio, type FrameStats } from "./util";

/*
 * GPU benchmark.
 *
 * requestAnimationFrame is tied to the display, so counting animation frames
 * would cap every fast GPU at its monitor's refresh rate. Instead each scene is
 * drawn back to back without waiting for the display, and after every frame
 * the page waits until the GPU has actually finished it (a one-pixel read-back
 * in WebGL 2, queue.onSubmittedWorkDone() in WebGPU). The time from issuing a
 * frame to that confirmation is the frame time, so the result is not capped by
 * vsync. The canvas still shows whichever frame is newest at each refresh.
 *
 * Every scene renders at 1920 × 1080 internally, whatever the window size.
 *
 * Scoring:
 *   scene score = 1000 × (average FPS ÷ 60)      (60 FPS at 1080p = 1000 points)
 *   score       = geometric mean of the three scene scores
 */

export const GPU_HISTORY_KEY = "imp-gpu-benchmark-history";
export const GPU_REFERENCE_FPS = 60;

const WARM_MS = 700;
const MEASURE_MS = 6000;

export interface GpuSceneResult extends FrameStats {
  id: SceneId;
  score: number;
}

export interface GpuResult {
  date: string;
  api: GpuApi;
  renderer: string | null;
  software: boolean;
  score: number;
  scenes: { id: SceneId; avgFps: number; low1Fps: number; score: number }[];
}

export interface GpuBenchState {
  phase: "idle" | "starting" | "running" | "done" | "error";
  step: string | null;
  progress: number;
  api: GpuApi | null;
  renderer: string | null;
  software: boolean;
  note: string | null;
  /** Finished scenes of the current or last run, with their frame times in ms for the graph. */
  scenes: (GpuSceneResult & { times: number[] })[];
  liveFps: number | null;
  result: GpuResult | null;
  error: string | null;
}

export function sceneScore(avgFps: number): number {
  return 1000 * ratio(avgFps, GPU_REFERENCE_FPS);
}

export class GpuBenchStore extends Store<GpuBenchState> {
  private handle: BackendHandle | null = null;
  private mount: HTMLElement | null = null;
  private abort: AbortController | null = null;

  constructor() {
    super({ phase: "idle", step: null, progress: 0, api: null, renderer: null, software: false, note: null, scenes: [], liveFps: null, result: null, error: null });
  }

  private release() {
    releaseBackend(this.handle, this.mount);
    this.handle = null;
  }

  async start(choice: ApiChoice, mount: HTMLElement) {
    if (this.state.phase === "running" || this.state.phase === "starting") return;
    const abort = new AbortController();
    this.abort = abort;
    this.mount = mount;
    const yielder = makeYield();
    let lostReason: string | null = null;
    this.set({ phase: "starting", step: "Compiling shaders", progress: 1, scenes: [], liveFps: null, error: null, note: null, api: null, renderer: null, software: false });
    try {
      const handle = await createBackend(choice, mount);
      if (abort.signal.aborted) {
        releaseBackend(handle, mount);
        throw new AbortedError();
      }
      this.handle = handle;
      const { backend } = handle;
      backend.onLost = (reason) => {
        lostReason = reason;
      };
      this.set({ phase: "running", api: backend.api, renderer: backend.renderer, software: backend.software, note: handle.note });

      const check = () => {
        if (abort.signal.aborted) throw new AbortedError();
        if (lostReason || backend.isLost()) throw new Error("The graphics context was lost during the run (" + (lostReason ?? "no reason given") + "). That can happen when the driver resets or the GPU runs out of memory. Try again; if it keeps happening, update the graphics driver.");
        if (document.hidden) throw new Error("The tab was hidden, so the run was cancelled. Keep this tab in front while the benchmark runs.");
      };
      const runStart = performance.now();
      const now = () => performance.now();
      const done: GpuBenchState["scenes"] = [];
      for (let s = 0; s < SCENES.length; s++) {
        const scene = SCENES[s];
        this.set({ step: `Scene ${s + 1} of ${SCENES.length}: ${scene.name}`, progress: (s / SCENES.length) * 100, liveFps: null });
        /* Warm-up: first-use shader compilation and driver caches, not measured. */
        const w0 = now();
        do {
          backend.draw(scene.id, (now() - runStart) / 1000, 1);
          await backend.finish();
          await yielder.tick();
          check();
        } while (now() - w0 < WARM_MS);

        const times: number[] = [];
        const m0 = now();
        let lastUi = m0;
        let uiFrames = 0;
        let uiMs = 0;
        for (;;) {
          const a = now();
          backend.draw(scene.id, (a - runStart) / 1000, 1);
          await backend.finish();
          const b = now();
          check();
          times.push(b - a);
          uiFrames++;
          uiMs += b - a;
          if (b - m0 >= MEASURE_MS) break;
          if (b - lastUi >= 500) {
            this.set({ liveFps: ratio(1000 * uiFrames, uiMs), progress: ((s + (b - m0) / MEASURE_MS) / SCENES.length) * 100 });
            lastUi = b;
            uiFrames = 0;
            uiMs = 0;
          }
          await yielder.tick();
        }
        const st = frameStats(times);
        done.push({ ...st, id: scene.id, score: Math.round(sceneScore(st.avgFps)), times });
        this.set({ scenes: done.slice() });
      }
      const result: GpuResult = {
        date: new Date().toISOString(),
        api: backend.api,
        renderer: backend.renderer,
        software: backend.software,
        score: Math.round(geomean(done.map((d) => sceneScore(d.avgFps)))),
        scenes: done.map((d) => ({ id: d.id, avgFps: Math.round(d.avgFps * 10) / 10, low1Fps: Math.round(d.low1Fps * 10) / 10, score: d.score })),
      };
      yielder.close();
      this.release();
      this.abort = null;
      this.set({ phase: "done", step: null, progress: 100, liveFps: null, result });
      pushHistory(GPU_HISTORY_KEY, result);
    } catch (e) {
      yielder.close();
      this.release();
      if (this.abort === abort) this.abort = null;
      if (isAborted(e)) return;
      this.set({ phase: "error", step: null, progress: 0, liveFps: null, error: errorMessage(e) });
    }
  }

  stop() {
    const active = this.state.phase === "running" || this.state.phase === "starting";
    this.abort?.abort();
    this.abort = null;
    this.release();
    if (active) this.set({ phase: this.state.result ? "done" : "idle", step: null, progress: 0, liveFps: null, scenes: [] });
  }

  dispose() {
    this.stop();
  }
}

export function gpuSummary(r: GpuResult): string {
  return [
    "InspectMyPC GPU benchmark (browser)",
    `Score: ${r.score}`,
    ...r.scenes.map((s) => `${SCENES.find((x) => x.id === s.id)?.name ?? s.id}: ${s.avgFps.toFixed(1)} FPS average, ${s.low1Fps.toFixed(1)} FPS 1% low`),
    `API: ${r.api === "webgpu" ? "WebGPU" : "WebGL 2"}, ${RENDER_W} x ${RENDER_H}`,
    r.renderer ? `Renderer: ${r.renderer}` : "",
    `Run: ${new Date(r.date).toLocaleString()}`,
    "Uncapped frame rates measured in the browser; not comparable with 3DMark.",
    "https://inspectmypc.com/gpu-benchmark/",
  ].filter(Boolean).join("\n");
}
