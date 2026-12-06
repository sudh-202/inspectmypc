/* Small helpers shared by the benchmark and stress-test tools. No React in here. */

/** Start a dedicated worker from a source string (Blob URL, revoked straight away). */
export function makeWorker(src: string): Worker {
  const url = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
  try {
    return new Worker(url);
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Logical processors to use, clamped to a sane range. */
export function logicalCores(max = 64): number {
  const n = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 4 : 4;
  return Math.max(1, Math.min(max, Math.floor(n)));
}

/** A clock that reads the same in the page and in workers (ms since the Unix epoch, sub-ms steps). */
export function sharedNow(): number {
  return typeof performance.timeOrigin === "number" ? performance.timeOrigin + performance.now() : Date.now();
}

export function mean(xs: ArrayLike<number>): number {
  if (!xs.length) return 0;
  let s = 0;
  for (let i = 0; i < xs.length; i++) s += xs[i];
  return s / xs.length;
}

/** Geometric mean of positive numbers; 0 if any value is missing or not positive. */
export function geomean(xs: number[]): number {
  if (!xs.length) return 0;
  let s = 0;
  for (const x of xs) {
    if (!(x > 0) || !Number.isFinite(x)) return 0;
    s += Math.log(x);
  }
  return Math.exp(s / xs.length);
}

/** a / b, or 0 when b is zero or either side isn't finite. */
export function ratio(a: number, b: number): number {
  const r = a / b;
  return Number.isFinite(r) ? r : 0;
}

/** p in 0..1, linear interpolation between ranks. */
export function percentile(xs: ArrayLike<number>, p: number): number {
  if (!xs.length) return 0;
  const s = Float64Array.from(xs as ArrayLike<number>).sort();
  const pos = Math.max(0, Math.min(1, p)) * (s.length - 1);
  const lo = Math.floor(pos);
  const hi = Math.min(s.length - 1, lo + 1);
  return s[lo] + (s[hi] - s[lo]) * (pos - lo);
}

export interface FrameStats {
  frames: number;
  /** Frames per second over the whole run: frames ÷ total frame time. */
  avgFps: number;
  /** Average FPS across the slowest 1% of frames (at least one frame). */
  low1Fps: number;
  /** FPS of the single slowest frame. */
  minFps: number;
  avgMs: number;
  p99Ms: number;
  maxMs: number;
}

/** Frame statistics from a list of frame times in milliseconds. */
export function frameStats(ms: ArrayLike<number>): FrameStats {
  const n = ms.length;
  if (!n) return { frames: 0, avgFps: 0, low1Fps: 0, minFps: 0, avgMs: 0, p99Ms: 0, maxMs: 0 };
  const s = Float64Array.from(ms as ArrayLike<number>).sort();
  let total = 0;
  for (let i = 0; i < n; i++) total += s[i];
  const worst = Math.max(1, Math.ceil(n * 0.01));
  let worstTotal = 0;
  for (let i = n - worst; i < n; i++) worstTotal += s[i];
  const avgMs = total / n;
  return {
    frames: n,
    avgFps: ratio(1000, avgMs),
    low1Fps: ratio(1000, worstTotal / worst),
    minFps: ratio(1000, s[n - 1]),
    avgMs,
    p99Ms: s[Math.min(n - 1, Math.floor(n * 0.99))],
    maxMs: s[n - 1],
  };
}

/**
 * Fixed-memory histogram of frame times for runs of any length (0.25 ms bins
 * up to 2 s). Used by the GPU stress test, where keeping every frame of a
 * half-hour run would be wasteful.
 */
export class FrameHistogram {
  private bins = new Uint32Array(8001);
  private n = 0;
  private total = 0;
  private maxMs = 0;
  add(ms: number) {
    if (!(ms >= 0) || !Number.isFinite(ms)) return;
    this.bins[Math.min(8000, Math.floor(ms * 4))]++;
    this.n++;
    this.total += ms;
    if (ms > this.maxMs) this.maxMs = ms;
  }
  get count() {
    return this.n;
  }
  stats(): FrameStats {
    const n = this.n;
    if (!n) return { frames: 0, avgFps: 0, low1Fps: 0, minFps: 0, avgMs: 0, p99Ms: 0, maxMs: 0 };
    const worst = Math.max(1, Math.ceil(n * 0.01));
    let left = worst, worstTotal = 0, p99 = 0;
    for (let b = 8000; b >= 0 && left > 0; b--) {
      const c = Math.min(left, this.bins[b]);
      if (c > 0) {
        /* Bin centre; the top bin uses the true maximum. */
        const v = b === 8000 ? this.maxMs : (b + 0.5) / 4;
        worstTotal += c * v;
        left -= c;
        p99 = v;
      }
    }
    const avgMs = this.total / n;
    return {
      frames: n,
      avgFps: ratio(1000, avgMs),
      low1Fps: ratio(1000, worstTotal / worst),
      minFps: ratio(1000, this.maxMs),
      avgMs,
      p99Ms: p99,
      maxMs: this.maxMs,
    };
  }
}

/** Yield to the event loop without the 4 ms clamp that nested setTimeout(0) gets. */
export function makeYield(): { tick: () => Promise<void>; close: () => void } {
  const ch = new MessageChannel();
  let pending: (() => void) | null = null;
  ch.port1.onmessage = () => {
    const p = pending;
    pending = null;
    p?.();
  };
  return {
    tick: () =>
      new Promise<void>((res) => {
        pending = res;
        ch.port2.postMessage(0);
      }),
    close: () => {
      ch.port1.onmessage = null;
      ch.port1.close();
      ch.port2.close();
      const p = pending;
      pending = null;
      p?.();
    },
  };
}

export function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * Keeps the screen awake while a long test runs. Browsers drop the lock when
 * the tab is hidden, so it is requested again when the tab comes back.
 */
export class ScreenWakeLock {
  private sentinel: WakeLockSentinel | null = null;
  private wanted = false;
  static supported(): boolean {
    return typeof navigator !== "undefined" && "wakeLock" in navigator;
  }
  private onVisible = () => {
    if (this.wanted && !document.hidden) void this.request();
  };
  private async request(): Promise<boolean> {
    try {
      const s = await navigator.wakeLock.request("screen");
      if (!this.wanted) {
        void s.release().catch(() => undefined);
        return false;
      }
      this.sentinel = s;
      return true;
    } catch {
      /* Denied (low battery, power saver, not visible): the test still runs. */
      return false;
    }
  }
  async acquire(): Promise<boolean> {
    if (!ScreenWakeLock.supported()) return false;
    this.wanted = true;
    document.addEventListener("visibilitychange", this.onVisible);
    return this.request();
  }
  release() {
    this.wanted = false;
    if (typeof document !== "undefined") document.removeEventListener("visibilitychange", this.onVisible);
    const s = this.sentinel;
    this.sentinel = null;
    if (s) void s.release().catch(() => undefined);
  }
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

/* ---------- Formatting ---------- */

export function fmt(n: number | null | undefined, digits = 0): string {
  if (n == null || !Number.isFinite(n)) return "—";
  return n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Three significant figures or so, without trailing noise: 1234, 123, 12.3, 1.23. */
export function fmtAuto(n: number | null | undefined): string {
  if (n == null || !Number.isFinite(n)) return "—";
  const a = Math.abs(n);
  return fmt(n, a >= 100 ? 0 : a >= 10 ? 1 : 2);
}

export function fmtDuration(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const mm = h ? String(m).padStart(2, "0") : String(m);
  return (h ? h + ":" : "") + mm + ":" + String(r).padStart(2, "0");
}

export function errorMessage(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (typeof e === "object" && e && "message" in e) return String((e as { message: unknown }).message);
  return String(e);
}

/* ---------- Worker request/response ---------- */

export class AbortedError extends Error {
  constructor() {
    super("Stopped");
    this.name = "AbortedError";
  }
}

export function isAborted(e: unknown): boolean {
  return e instanceof AbortedError;
}

/**
 * Post a message to a worker and wait for the first reply whose `type` matches.
 * A reply of `{ type: "error", message }`, a worker error event, the timeout or
 * the abort signal all reject. Other message types are passed to `onOther`.
 */
export function askWorker<T>(
  w: Worker,
  msg: unknown,
  expectType: string,
  opts: { timeoutMs: number; signal?: AbortSignal; onOther?: (data: { type?: string } & Record<string, unknown>) => void; transfer?: Transferable[] },
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const { signal } = opts;
    if (signal?.aborted) {
      reject(new AbortedError());
      return;
    }
    const done = () => {
      clearTimeout(timer);
      w.removeEventListener("message", onMsg);
      w.removeEventListener("error", onErr);
      signal?.removeEventListener("abort", onAbort);
    };
    const onMsg = (e: MessageEvent) => {
      const d = e.data as ({ type?: string; message?: string } & Record<string, unknown>) | null;
      if (!d || typeof d !== "object") return;
      if (d.type === "error") {
        done();
        reject(new Error(d.message || "The worker reported an error."));
      } else if (d.type === expectType) {
        done();
        resolve(d as unknown as T);
      } else opts.onOther?.(d);
    };
    const onErr = (e: ErrorEvent) => {
      done();
      reject(new Error(e.message || "A background worker could not start."));
    };
    const onAbort = () => {
      done();
      reject(new AbortedError());
    };
    const timer = setTimeout(() => {
      done();
      reject(new Error("A background worker stopped responding."));
    }, opts.timeoutMs);
    w.addEventListener("message", onMsg);
    w.addEventListener("error", onErr);
    signal?.addEventListener("abort", onAbort);
    w.postMessage(msg, opts.transfer ?? []);
  });
}
