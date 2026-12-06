import { CPU_WORKER_SRC } from "./cpuWorker";
import { Store } from "./store";
import { ScreenWakeLock, makeWorker, mean } from "./util";

/*
 * CPU stress test.
 *
 * Each worker loops over a fixed unit of work (all six benchmark kernels at a
 * small size) until it is terminated, and reports how many units it finished
 * about once a second. The page adds the threads up per second. Because every
 * unit is the same amount of work, a falling rate means the processor has
 * slowed down: the browser can't read temperature or clock speed, so that is
 * the only signal available, and it is reported as "likely" throttling.
 *
 * Every unit also returns a checksum. A unit that returns a different answer
 * from the first one means the machine computed something wrong.
 */

export type WakeState = "unsupported" | "on" | "off";

export interface CpuStressState {
  phase: "idle" | "starting" | "running" | "done" | "error";
  threads: number;
  /** Planned length in seconds, or null to run until stopped. */
  durationSec: number | null;
  /** Units per second across all threads, one entry per completed second. */
  total: number[];
  /** Latest units per second for each thread. */
  perThread: number[];
  /** Units that returned a wrong checksum, across all threads. */
  errors: number;
  /** False if threads disagreed about the reference checksum. */
  consistent: boolean;
  wake: WakeState;
  endedBy: "timer" | "user" | "hidden" | null;
  error: string | null;
}

export interface ThrottleReport {
  /** Mean of seconds 2 to 10 (the first second includes start-up). */
  baseline: number | null;
  /** Mean of the latest 10 seconds. */
  current: number | null;
  /** Percent below baseline now; negative means faster. */
  dropPct: number | null;
  /** Largest drop of any 10-second window against the baseline. */
  worstDropPct: number | null;
  avg: number;
  verdict: "measuring" | "steady" | "possible" | "likely";
}

export function analyseThrottle(total: number[]): ThrottleReport {
  const out: ThrottleReport = { baseline: null, current: null, dropPct: null, worstDropPct: null, avg: mean(total), verdict: "measuring" };
  if (total.length < 10) return out;
  const baseline = mean(total.slice(1, 10));
  out.baseline = baseline;
  if (!(baseline > 0) || total.length < 20) return out;
  const current = mean(total.slice(-10));
  out.current = current;
  out.dropPct = (1 - current / baseline) * 100;
  /* Rolling 10-second windows after the baseline period. */
  let sum = 0;
  let worst = Infinity;
  for (let i = 10; i < total.length; i++) {
    sum += total[i];
    if (i >= 20) sum -= total[i - 10];
    if (i >= 19) worst = Math.min(worst, sum / 10);
  }
  if (Number.isFinite(worst)) out.worstDropPct = (1 - worst / baseline) * 100;
  if (total.length < 30) return out;
  out.verdict = out.dropPct > 15 ? "likely" : out.dropPct > 10 ? "possible" : "steady";
  return out;
}

const IDLE: CpuStressState = {
  phase: "idle", threads: 0, durationSec: null, total: [], perThread: [], errors: 0, consistent: true,
  wake: "off", endedBy: null, error: null,
};

export class CpuStressStore extends Store<CpuStressState> {
  private workers: Worker[] = [];
  private wakeLock = new ScreenWakeLock();
  private buckets = new Map<number, Float64Array>();
  private reported: Int32Array = new Int32Array(0);
  private latest: Float64Array = new Float64Array(0);
  private errs: Int32Array = new Int32Array(0);
  private firsts: (number | null)[] = [];
  private total: number[] = [];
  private nextBucket = 0;
  private run = 0;

  constructor() {
    super(IDLE);
  }

  start(threads: number, durationSec: number | null) {
    if (this.state.phase === "running" || this.state.phase === "starting") return;
    const n = Math.max(1, Math.min(64, Math.floor(threads)));
    const run = ++this.run;
    this.buckets.clear();
    this.reported = new Int32Array(n).fill(-1);
    this.latest = new Float64Array(n);
    this.errs = new Int32Array(n);
    this.firsts = new Array<number | null>(n).fill(null);
    this.total = [];
    this.nextBucket = 0;
    this.set({
      ...IDLE, phase: "starting", threads: n, durationSec,
      wake: ScreenWakeLock.supported() ? "off" : "unsupported",
    });
    try {
      for (let i = 0; i < n; i++) {
        const w = makeWorker(CPU_WORKER_SRC);
        w.onmessage = (e) => {
          if (run === this.run) this.onMessage(i, e.data as { type: string; k?: number; rate?: number; errors?: number; first?: number; message?: string });
        };
        w.onerror = (e) => {
          if (run === this.run) this.fail(e.message || "A worker crashed.");
        };
        this.workers.push(w);
        w.postMessage({ cmd: "stress" });
      }
    } catch (e) {
      this.fail(e instanceof Error ? e.message : "Could not start workers.");
      return;
    }
    void this.wakeLock.acquire().then((ok) => {
      if (run === this.run && (this.state.phase === "running" || this.state.phase === "starting")) {
        if (ok) this.set({ wake: "on" });
      } else if (run === this.run) this.wakeLock.release();
    });
  }

  private onMessage(i: number, d: { type: string; k?: number; rate?: number; errors?: number; first?: number; message?: string }) {
    if (d.type === "error") {
      this.fail(d.message || "A worker reported an error.");
      return;
    }
    if (d.type === "started") {
      this.firsts[i] = d.first ?? null;
      if (this.firsts.every((f) => f != null)) {
        const consistent = this.firsts.every((f) => f === this.firsts[0]);
        this.set({ phase: "running", consistent });
      }
      return;
    }
    if (d.type !== "tick" || d.k == null || d.rate == null) return;
    const n = this.workers.length;
    let b = this.buckets.get(d.k);
    if (!b) {
      b = new Float64Array(n);
      this.buckets.set(d.k, b);
    }
    b[i] = d.rate;
    this.reported[i] = d.k;
    this.latest[i] = d.rate;
    this.errs[i] = d.errors ?? 0;
    /* A second is complete once every thread has reported it. */
    let complete = Infinity;
    for (let t = 0; t < n; t++) complete = Math.min(complete, this.reported[t]);
    let advanced = false;
    while (this.nextBucket <= complete) {
      const row = this.buckets.get(this.nextBucket);
      let sum = 0;
      if (row) for (let t = 0; t < n; t++) sum += row[t];
      this.total.push(sum);
      this.buckets.delete(this.nextBucket);
      this.nextBucket++;
      advanced = true;
    }
    if (!advanced) return;
    let errors = 0;
    for (let t = 0; t < n; t++) errors += this.errs[t];
    this.set({ phase: "running", total: this.total.slice(), perThread: Array.from(this.latest), errors });
    const limit = this.state.durationSec;
    if (limit != null && this.total.length >= limit) this.finish("timer");
  }

  private teardown() {
    this.run++;
    this.workers.forEach((w) => w.terminate());
    this.workers = [];
    this.buckets.clear();
    this.wakeLock.release();
  }

  private finish(by: "timer" | "user" | "hidden") {
    this.teardown();
    this.set({ phase: this.total.length ? "done" : "idle", endedBy: by, wake: this.state.wake === "unsupported" ? "unsupported" : "off" });
  }

  private fail(message: string) {
    this.teardown();
    this.set({ phase: "error", error: message, wake: this.state.wake === "unsupported" ? "unsupported" : "off" });
  }

  stop() {
    if (this.state.phase === "running" || this.state.phase === "starting") this.finish("user");
  }

  dispose() {
    this.teardown();
  }
}
