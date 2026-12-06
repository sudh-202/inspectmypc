import { Store, pushHistory } from "./store";
import { askWorker, errorMessage, isAborted, logicalCores, makeWorker, ratio, sharedNow } from "./util";

/*
 * RAM speed test.
 *
 * All figures are memory throughput as JavaScript sees it, measured in a
 * worker on buffers much larger than the CPU caches:
 *   write   Uint8Array.fill over the whole buffer (the engine's memset)
 *   read    a JavaScript loop summing the buffer as 64-bit floats (there is
 *           no native "read everything" call, so this one is partly limited
 *           by the JavaScript engine rather than by memory)
 *   copy    Uint8Array.set from one buffer to another (the engine's memmove)
 *   random  a dependent chain of reads at pseudo-random offsets: each address
 *           is derived from the value just read, so reads can't overlap and
 *           the time per step is the latency of one cache-missing access
 *   multi-thread copy: several workers copying their own buffers at once
 * 1 GB here is 1,000,000,000 bytes.
 *
 * None of this can find faulty memory or read the installed capacity.
 */

export const RAM_HISTORY_KEY = "imp-ram-benchmark-history";

const MB = 1024 * 1024;

export const RAM_WORKER_SRC = `
"use strict";
var a = null, b = null, size = 0;
var now = (typeof performance !== "undefined" && typeof performance.timeOrigin === "number")
  ? function(){ return performance.timeOrigin + performance.now(); }
  : function(){ return Date.now(); };

function alloc(maxBytes, minBytes){
  var s = maxBytes;
  for (;;) {
    try {
      a = null; b = null;
      a = new ArrayBuffer(s); b = new ArrayBuffer(s);
      /* Touch every page so the operating system really backs the buffers. */
      new Uint8Array(a).fill(1); new Uint8Array(b).fill(2);
      size = s;
      return s;
    } catch (e) {
      a = null; b = null;
      if (s <= minBytes) throw new Error("The browser could not allocate a " + Math.round(minBytes / 1048576) + " MB test buffer.");
      s = s / 2;
    }
  }
}
function testWrite(ms){
  var u = new Uint8Array(a), t0 = performance.now(), t = t0, passes = 0;
  do { u.fill(passes & 255); passes++; t = performance.now(); } while (t - t0 < ms);
  return { gbs: passes * size / ((t - t0) / 1000) / 1e9 };
}
function sumPass(f, n){
  var s0 = 0, s1 = 0, s2 = 0, s3 = 0, s4 = 0, s5 = 0, s6 = 0, s7 = 0;
  for (var i = 0; i < n; i += 8) { s0 += f[i]; s1 += f[i + 1]; s2 += f[i + 2]; s3 += f[i + 3]; s4 += f[i + 4]; s5 += f[i + 5]; s6 += f[i + 6]; s7 += f[i + 7]; }
  return s0 + s1 + s2 + s3 + s4 + s5 + s6 + s7;
}
function testRead(ms){
  /* 1.5 keeps every partial sum exact, so the total proves each element was read. */
  var f = new Float64Array(a); f.fill(1.5);
  var n = f.length - (f.length % 8), want = n * 1.5, ok = true;
  sumPass(f, 65536); sumPass(f, 65536);
  var t0 = performance.now(), t = t0, passes = 0;
  do { if (sumPass(f, n) !== want) ok = false; passes++; t = performance.now(); } while (t - t0 < ms);
  return { gbs: passes * n * 8 / ((t - t0) / 1000) / 1e9, ok: ok };
}
function testCopy(ms){
  var ua = new Uint8Array(a), ub = new Uint8Array(b), t0 = performance.now(), t = t0, passes = 0;
  do { ub.set(ua); passes++; t = performance.now(); } while (t - t0 < ms);
  return { gbs: passes * size / ((t - t0) / 1000) / 1e9 };
}
function fillRandom(u){
  var x = 0x2545f491 | 0;
  for (var i = 0; i < u.length; i++) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; u[i] = x; }
}
function chase(u, shift, steps, idx){
  /* The next index depends on the value just loaded, so the loads run one after another. */
  for (var i = 0; i < steps; i++) idx = Math.imul((u[idx] + i) | 0, -1640531535) >>> shift;
  return idx;
}
function timeChase(u, bits, ms, chunk){
  var shift = 32 - bits, idx = chase(u, shift, 4096, 1), steps = 0, t0 = performance.now(), t = t0;
  do { idx = chase(u, shift, chunk, idx); steps += chunk; t = performance.now(); } while (t - t0 < ms);
  return (t - t0) * 1e6 / steps;
}
function testRandom(ms){
  var bits = 0; while ((1 << (bits + 1)) * 4 <= size && bits < 29) bits++;
  var big = new Uint32Array(a, 0, 1 << bits);
  fillRandom(big);
  var small = new Uint32Array(4096);
  fillRandom(small);
  var ns = timeChase(big, bits, ms, 1 << 17);
  var cacheNs = timeChase(small, 12, Math.max(200, ms / 4), 1 << 20);
  return { ns: ns, cacheNs: cacheNs, tableBytes: (1 << bits) * 4 };
}
function mtCopy(m){
  var ua = new Uint8Array(a), ub = new Uint8Array(b);
  var recv = now(), startAt = m.startAt;
  if (!(startAt - recv >= 0 && startAt - recv <= m.warmMs + 500)) startAt = recv + m.warmMs;
  do { ub.set(ua); } while (now() < startAt);
  var t0 = now(), t = t0, endAt = startAt + m.ms, passes = 0;
  do { ub.set(ua); passes++; t = now(); } while (t < endAt);
  return { bytes: passes * size, sec: (t - t0) / 1000 };
}
function allocTest(stepBytes, capBytes){
  var keep = [], total = 0, reason = "cap", message = "";
  while (total + stepBytes <= capBytes) {
    try {
      var u = new Uint8Array(stepBytes);
      /* One write per 4 KB page commits the memory without spending time filling it. */
      for (var i = 0; i < stepBytes; i += 4096) u[i] = 1;
      keep.push(u);
      total += stepBytes;
      self.postMessage({ type: "alloc-progress", bytes: total });
    } catch (e) {
      reason = "failed"; message = String((e && e.message) || e);
      break;
    }
  }
  var sum = 0;
  for (var k = 0; k < keep.length; k++) sum += keep[k][0];
  keep.length = 0;
  return { bytes: total, reason: reason, message: message, touched: sum };
}

self.onmessage = function(e){
  var m = e.data, r;
  try {
    if (m.cmd === "alloc") { self.postMessage({ type: "allocated", size: alloc(m.maxBytes, m.minBytes) }); }
    else if (m.cmd === "write") { r = testWrite(m.ms); r.type = "write"; self.postMessage(r); }
    else if (m.cmd === "read") { r = testRead(m.ms); r.type = "read"; self.postMessage(r); }
    else if (m.cmd === "copy") { r = testCopy(m.ms); r.type = "copy"; self.postMessage(r); }
    else if (m.cmd === "random") { r = testRandom(m.ms); r.type = "random"; self.postMessage(r); }
    else if (m.cmd === "mt-copy") { r = mtCopy(m); r.type = "mt-copy"; self.postMessage(r); }
    else if (m.cmd === "alloc-test") { r = allocTest(m.stepBytes, m.capBytes); r.type = "alloc-done"; self.postMessage(r); }
  } catch (err) {
    self.postMessage({ type: "error", message: String((err && err.message) || err) });
  }
};
`;

export interface RamResult {
  date: string;
  /** Size of each of the two test buffers, in MB (1 MB = 1,048,576 bytes). */
  bufferMB: number;
  writeGbs: number;
  readGbs: number;
  copyGbs: number;
  /** Nanoseconds per dependent random read across the big buffer. */
  randomNs: number;
  /** The same loop on a 16 KB table that fits in the L1 cache. */
  cacheNs: number;
  randomTableMB: number;
  mtCopyGbs: number;
  mtThreads: number;
  mtBufferMB: number;
  readVerified: boolean;
}

export interface AllocResult {
  /** MB actually allocated and touched. */
  allocatedMB: number;
  capMB: number;
  hitCap: boolean;
  message: string;
}

export interface RamBenchState {
  phase: "idle" | "running" | "done" | "error";
  step: string | null;
  progress: number;
  live: Partial<RamResult>;
  result: RamResult | null;
  error: string | null;
  alloc: { phase: "idle" | "running" | "done" | "error"; mb: number; capMB: number; result: AllocResult | null; error: string | null };
}

function isMobile(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

function deviceMemoryGB(): number | null {
  const m = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  return typeof m === "number" && m > 0 ? m : null;
}

/** Buffer size used when the visitor leaves the choice on "Auto". */
export function autoBufferMB(): number {
  const mem = deviceMemoryGB();
  if (isMobile()) return mem != null && mem >= 8 ? 128 : 64;
  if (mem != null && mem <= 2) return 64;
  if (mem != null && mem <= 4) return 128;
  return 256;
}

/** Upper limit for the allocation test: half of what the browser reports, between 512 MB and 4 GB. */
export function autoAllocCapMB(): number {
  const mem = deviceMemoryGB();
  if (isMobile()) return mem != null && mem >= 8 ? 1024 : 512;
  if (mem == null) return 2048;
  return Math.max(512, Math.min(4096, Math.round(mem * 512)));
}

const MEASURE_MS = 1500;

export class RamBenchStore extends Store<RamBenchState> {
  private workers: Worker[] = [];
  private abort: AbortController | null = null;
  private allocWorker: Worker | null = null;
  private allocAbort: AbortController | null = null;

  constructor() {
    super({
      phase: "idle", step: null, progress: 0, live: {}, result: null, error: null,
      alloc: { phase: "idle", mb: 0, capMB: 0, result: null, error: null },
    });
  }

  private kill() {
    this.workers.forEach((w) => w.terminate());
    this.workers = [];
  }

  /** bufferMB: size of each test buffer, or null for the automatic choice. */
  async start(bufferMB: number | null) {
    if (this.state.phase === "running" || this.state.alloc.phase === "running") return;
    const abort = new AbortController();
    this.abort = abort;
    const { signal } = abort;
    const wantMB = bufferMB ?? autoBufferMB();
    const live: Partial<RamResult> = {};
    const step = (text: string, progress: number) => this.set({ step: text, progress, live: { ...live } });
    this.set({ phase: "running", error: null, live: {}, step: `Allocating two ${wantMB} MB buffers`, progress: 3 });
    try {
      const w = makeWorker(RAM_WORKER_SRC);
      this.workers = [w];
      const ask = <T,>(msg: object, type: string) => askWorker<T>(w, msg, type, { timeoutMs: 90000, signal });
      const al = await ask<{ size: number }>({ cmd: "alloc", maxBytes: wantMB * MB, minBytes: Math.min(wantMB, 16) * MB }, "allocated");
      live.bufferMB = al.size / MB;
      step("Sequential write", 12);
      live.writeGbs = (await ask<{ gbs: number }>({ cmd: "write", ms: MEASURE_MS }, "write")).gbs;
      step("Sequential read", 28);
      const rd = await ask<{ gbs: number; ok: boolean }>({ cmd: "read", ms: MEASURE_MS }, "read");
      live.readGbs = rd.gbs;
      live.readVerified = rd.ok;
      step("Copy", 44);
      live.copyGbs = (await ask<{ gbs: number }>({ cmd: "copy", ms: MEASURE_MS }, "copy")).gbs;
      step("Random access", 60);
      const rnd = await ask<{ ns: number; cacheNs: number; tableBytes: number }>({ cmd: "random", ms: MEASURE_MS }, "random");
      live.randomNs = rnd.ns;
      live.cacheNs = rnd.cacheNs;
      live.randomTableMB = rnd.tableBytes / MB;
      /* Free the big buffers before the multi-thread pass. */
      this.kill();

      const threads = Math.min(8, logicalCores());
      const mtMB = Math.max(4, Math.min(32, Math.floor(live.bufferMB / 4)));
      step(`Multi-thread copy (${threads} threads)`, 78);
      for (let i = 0; i < threads; i++) this.workers.push(makeWorker(RAM_WORKER_SRC));
      const sizes = await Promise.all(
        this.workers.map((mw) => askWorker<{ size: number }>(mw, { cmd: "alloc", maxBytes: mtMB * MB, minBytes: 4 * MB }, "allocated", { timeoutMs: 60000, signal })),
      );
      const warmMs = 200;
      const startAt = sharedNow() + warmMs;
      const parts = await Promise.all(
        this.workers.map((mw) =>
          askWorker<{ bytes: number; sec: number }>(mw, { cmd: "mt-copy", startAt, warmMs, ms: MEASURE_MS }, "mt-copy", { timeoutMs: 60000, signal }),
        ),
      );
      this.kill();
      live.mtCopyGbs = parts.reduce((s, p) => s + ratio(p.bytes, p.sec), 0) / 1e9;
      live.mtThreads = threads;
      live.mtBufferMB = Math.min(...sizes.map((s) => s.size)) / MB;

      const r3 = (x: number | undefined) => Math.round((x ?? 0) * 100) / 100;
      const result: RamResult = {
        date: new Date().toISOString(),
        bufferMB: live.bufferMB,
        writeGbs: r3(live.writeGbs),
        readGbs: r3(live.readGbs),
        copyGbs: r3(live.copyGbs),
        randomNs: r3(live.randomNs),
        cacheNs: r3(live.cacheNs),
        randomTableMB: live.randomTableMB ?? 0,
        mtCopyGbs: r3(live.mtCopyGbs),
        mtThreads: threads,
        mtBufferMB: live.mtBufferMB,
        readVerified: !!live.readVerified,
      };
      this.abort = null;
      this.set({ phase: "done", step: null, progress: 100, result, live: {} });
      pushHistory(RAM_HISTORY_KEY, result);
    } catch (e) {
      this.kill();
      if (this.abort === abort) this.abort = null;
      if (isAborted(e)) return;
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

  /** Allocate memory in 128 MB steps up to capMB, then free it all by ending the worker. */
  async startAlloc(capMB: number) {
    if (this.state.alloc.phase === "running" || this.state.phase === "running") return;
    const abort = new AbortController();
    this.allocAbort = abort;
    const stepMB = 128;
    this.set({ alloc: { phase: "running", mb: 0, capMB, result: null, error: null } });
    const w = makeWorker(RAM_WORKER_SRC);
    this.allocWorker = w;
    try {
      const r = await askWorker<{ bytes: number; reason: string; message: string }>(
        w,
        { cmd: "alloc-test", stepBytes: stepMB * MB, capBytes: capMB * MB },
        "alloc-done",
        {
          timeoutMs: 180000,
          signal: abort.signal,
          onOther: (d) => {
            if (d.type === "alloc-progress" && typeof d.bytes === "number") {
              this.set({ alloc: { ...this.state.alloc, mb: d.bytes / MB } });
            }
          },
        },
      );
      w.terminate();
      this.allocWorker = null;
      this.allocAbort = null;
      const result: AllocResult = { allocatedMB: r.bytes / MB, capMB, hitCap: r.reason === "cap", message: r.message };
      this.set({ alloc: { phase: "done", mb: result.allocatedMB, capMB, result, error: null } });
    } catch (e) {
      w.terminate();
      if (this.allocWorker === w) this.allocWorker = null;
      if (this.allocAbort === abort) this.allocAbort = null;
      if (isAborted(e)) return;
      this.set({ alloc: { phase: "error", mb: this.state.alloc.mb, capMB, result: null, error: errorMessage(e) } });
    }
  }

  stopAlloc() {
    const wasRunning = this.state.alloc.phase === "running";
    this.allocAbort?.abort();
    this.allocAbort = null;
    this.allocWorker?.terminate();
    this.allocWorker = null;
    if (wasRunning) this.set({ alloc: { phase: "idle", mb: 0, capMB: this.state.alloc.capMB, result: null, error: null } });
  }

  dispose() {
    this.stop();
    this.stopAlloc();
  }
}

export function ramSummary(r: RamResult): string {
  return [
    "InspectMyPC RAM speed test (browser)",
    `Sequential write: ${r.writeGbs.toFixed(2)} GB/s`,
    `Sequential read: ${r.readGbs.toFixed(2)} GB/s`,
    `Copy: ${r.copyGbs.toFixed(2)} GB/s`,
    `Random access: ${r.randomNs.toFixed(1)} ns per read (${r.cacheNs.toFixed(2)} ns in cache)`,
    `Multi-thread copy: ${r.mtCopyGbs.toFixed(2)} GB/s on ${r.mtThreads} threads`,
    `Buffers: 2 x ${r.bufferMB} MB`,
    `Run: ${new Date(r.date).toLocaleString()}`,
    "Memory throughput as seen by JavaScript. Not a memory fault test.",
    "https://inspectmypc.com/ram-benchmark/",
  ].join("\n");
}
