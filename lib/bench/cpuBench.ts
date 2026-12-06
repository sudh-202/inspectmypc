import { CPU_WORKER_SRC, WORKLOADS, type WorkloadId } from "./cpuWorker";
import { Store, pushHistory } from "./store";
import { askWorker, errorMessage, geomean, isAborted, logicalCores, makeWorker, ratio, sharedNow } from "./util";

/*
 * CPU benchmark.
 *
 * Single-thread: one worker runs each of the six workloads in turn.
 * Multi-thread: one worker per logical processor runs the same workload at the
 * same moment, and the operations per second of all workers are added up.
 *
 * Scoring (the same formula for both):
 *   workload score = 1000 × (operations per second ÷ that workload's baseline)
 *   score          = geometric mean of the six workload scores
 *   scaling        = multi-thread score ÷ single-thread score
 * The baselines are the fixed constants in cpuWorker.ts.
 */

export const CPU_HISTORY_KEY = "imp-cpu-benchmark-history";

const WARM_MS = 300;
const MEASURE_MS = 1500;

export interface CpuWorkloadResult {
  id: WorkloadId;
  /** Operations per second on one thread. */
  single: number;
  /** Operations per second summed over all threads. */
  multi: number;
  /** Checksums matched on every thread. */
  ok: boolean;
}

export interface CpuResult {
  date: string;
  threads: number;
  single: number;
  multi: number;
  scaling: number;
  verified: boolean;
  workloads: CpuWorkloadResult[];
}

export interface CpuBenchState {
  phase: "idle" | "running" | "done" | "error";
  step: string | null;
  progress: number;
  /** Rates measured so far in the current run. */
  live: Partial<Record<WorkloadId, { single?: number; multi?: number }>>;
  result: CpuResult | null;
  error: string | null;
}

interface RunReply {
  ops: number;
  sec: number;
  check: number;
  stable: boolean;
}

export function workloadScore(id: WorkloadId, opsPerSec: number): number {
  const w = WORKLOADS.find((x) => x.id === id);
  return w ? 1000 * ratio(opsPerSec, w.baseline) : 0;
}

export function totalScore(rates: { id: WorkloadId; rate: number }[]): number {
  return Math.round(geomean(rates.map((r) => workloadScore(r.id, r.rate))));
}

export class CpuBenchStore extends Store<CpuBenchState> {
  private workers: Worker[] = [];
  private abort: AbortController | null = null;

  constructor() {
    super({ phase: "idle", step: null, progress: 0, live: {}, result: null, error: null });
  }

  private kill() {
    this.workers.forEach((w) => w.terminate());
    this.workers = [];
  }

  private async runAll(id: WorkloadId, signal: AbortSignal): Promise<{ rate: number; ok: boolean }> {
    const info = WORKLOADS.find((w) => w.id === id)!;
    const startAt = sharedNow() + WARM_MS;
    const replies = await Promise.all(
      this.workers.map((w, i) =>
        askWorker<RunReply>(w, { cmd: "run", id: i, workload: id, startAt, warmMs: WARM_MS, ms: MEASURE_MS }, "result", {
          timeoutMs: WARM_MS + MEASURE_MS + 30000,
          signal,
        }),
      ),
    );
    let rate = 0;
    let ok = true;
    for (const r of replies) {
      rate += ratio(r.ops, r.sec);
      if (r.check !== info.expect || !r.stable) ok = false;
    }
    return { rate, ok };
  }

  async start() {
    if (this.state.phase === "running") return;
    const abort = new AbortController();
    this.abort = abort;
    const { signal } = abort;
    const threads = logicalCores();
    const steps = WORKLOADS.length * 2 + 1;
    let stepNo = 0;
    const live: CpuBenchState["live"] = {};
    this.set({ phase: "running", step: "Starting a worker", progress: 2, live: {}, error: null });
    try {
      this.workers = [makeWorker(CPU_WORKER_SRC)];
      await askWorker(this.workers[0], { cmd: "ping", suite: "bench" }, "ready", { timeoutMs: 20000, signal });
      const single: Record<string, { rate: number; ok: boolean }> = {};
      for (const w of WORKLOADS) {
        this.set({ step: `Single-thread: ${w.name}`, progress: (stepNo / steps) * 100 });
        single[w.id] = await this.runAll(w.id, signal);
        live[w.id] = { single: single[w.id].rate };
        stepNo++;
        this.set({ live: { ...live } });
      }

      this.set({ step: `Starting ${threads} workers`, progress: (stepNo / steps) * 100 });
      for (let i = 1; i < threads; i++) this.workers.push(makeWorker(CPU_WORKER_SRC));
      await Promise.all(this.workers.map((w) => askWorker(w, { cmd: "ping", suite: "bench" }, "ready", { timeoutMs: 30000, signal })));
      stepNo++;
      const multi: Record<string, { rate: number; ok: boolean }> = {};
      for (const w of WORKLOADS) {
        this.set({ step: `Multi-thread (${threads} threads): ${w.name}`, progress: (stepNo / steps) * 100 });
        multi[w.id] = await this.runAll(w.id, signal);
        live[w.id] = { ...live[w.id], multi: multi[w.id].rate };
        stepNo++;
        this.set({ live: { ...live } });
      }

      const workloads: CpuWorkloadResult[] = WORKLOADS.map((w) => ({
        id: w.id,
        single: single[w.id].rate,
        multi: multi[w.id].rate,
        ok: single[w.id].ok && multi[w.id].ok,
      }));
      const s = totalScore(workloads.map((w) => ({ id: w.id, rate: w.single })));
      const m = totalScore(workloads.map((w) => ({ id: w.id, rate: w.multi })));
      const result: CpuResult = {
        date: new Date().toISOString(),
        threads,
        single: s,
        multi: m,
        scaling: Math.round(ratio(m, s) * 100) / 100,
        verified: workloads.every((w) => w.ok),
        workloads: workloads.map((w) => ({ ...w, single: Math.round(w.single * 100) / 100, multi: Math.round(w.multi * 100) / 100 })),
      };
      this.kill();
      this.abort = null;
      this.set({ phase: "done", step: null, progress: 100, result });
      pushHistory(CPU_HISTORY_KEY, result);
    } catch (e) {
      this.kill();
      if (this.abort === abort) this.abort = null;
      if (isAborted(e)) return; // stop() already reset the state
      this.set({ phase: "error", step: null, progress: 0, error: errorMessage(e) });
    }
  }

  stop() {
    const wasRunning = this.state.phase === "running";
    this.abort?.abort();
    this.abort = null;
    this.kill();
    if (wasRunning) this.set({ phase: this.state.result ? "done" : "idle", step: null, progress: 0, live: {} });
  }

  dispose() {
    this.stop();
  }
}

export function cpuSummary(r: CpuResult): string {
  const lines = [
    "InspectMyPC CPU benchmark (browser)",
    `Single-thread score: ${r.single}`,
    `Multi-thread score: ${r.multi} (${r.threads} threads, ${r.scaling.toFixed(2)}x scaling)`,
    ...r.workloads.map((w) => {
      const info = WORKLOADS.find((x) => x.id === w.id);
      return `${info?.name ?? w.id}: ${w.single.toFixed(1)} ops/s single, ${w.multi.toFixed(1)} ops/s multi`;
    }),
    `Run: ${new Date(r.date).toLocaleString()}`,
    typeof navigator !== "undefined" ? `Browser: ${navigator.userAgent}` : "",
    "Scores are specific to this page and are not comparable with Cinebench or Geekbench.",
    "https://inspectmypc.com/cpu-benchmark/",
  ];
  return lines.filter(Boolean).join("\n");
}
