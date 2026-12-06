import { Store, pushHistory } from "./store";
import { askWorker, errorMessage, isAborted, makeWorker, sleep } from "./util";

/*
 * Disk speed test through the Origin Private File System (OPFS).
 *
 * A dedicated worker opens one test file with createSyncAccessHandle() and
 * runs, in order:
 *   1. sequential write of the whole file in 1 MB blocks, then flush()
 *   2. sequential read of the whole file in 1 MB blocks (stamps are checked)
 *   3. 4 KB random reads for a fixed time
 *   4. 4 KB random writes for a fixed time, then one flush()
 *   5. 4 KB random writes with a flush() after every write
 * The data is pseudo-random (incompressible) and every 4 KB page carries a
 * unique stamp, so a drive or file system can't shrink or deduplicate it.
 * The file is closed and deleted at the end, on Stop, and on any error.
 *
 * Units: 1 MB/s = 1,000,000 bytes per second, as disk tools report it.
 * File sizes are binary (128 MB = 128 × 1,048,576 bytes).
 */

export const DISK_HISTORY_KEY = "imp-disk-speed-history";
export const DISK_TEST_FILE = "inspectmypc-disk-speed-test.bin";
export const DISK_SIZES_MB = [128, 512, 1024] as const;

const MB = 1024 * 1024;

export const DISK_WORKER_SRC = `
"use strict";
var NAME = ${JSON.stringify(DISK_TEST_FILE)};
var BLOCK = 1048576, K4 = 4096, POOL = 8;
var stopFlag = false, busy = false;
var ch = new MessageChannel(), pending = null;
ch.port1.onmessage = function(){ var p = pending; pending = null; if (p) p(); };
function tick(){ return new Promise(function(res){ pending = res; ch.port2.postMessage(0); }); }
function check(){ if (stopFlag) { var e = new Error("stopped"); e.stopped = true; throw e; } }
function fail(code, message){ var e = new Error(message); e.code = code; return e; }
function hasSync(){ return typeof FileSystemFileHandle !== "undefined" && "createSyncAccessHandle" in FileSystemFileHandle.prototype; }
function hasOpfs(){ return typeof navigator !== "undefined" && !!navigator.storage && typeof navigator.storage.getDirectory === "function"; }
function xorshift(seed){ var x = (seed|0) || 1; return function(){ x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return x >>> 0; }; }

async function probe(){
  if (!hasOpfs()) return { supported: false, reason: "no-opfs" };
  if (!hasSync()) return { supported: false, reason: "no-sync" };
  try {
    var root = await navigator.storage.getDirectory();
    /* Remove a file left behind by a tab that was closed mid-test. Fails harmlessly if another tab is using it. */
    try { await root.removeEntry(NAME); } catch (e) {}
    return { supported: true, reason: "" };
  } catch (e) {
    return { supported: false, reason: "blocked", detail: String((e && e.message) || e) };
  }
}

/* Runs op in growing batches so each batch takes a few milliseconds, yielding between batches so Stop can arrive. */
async function timed(ms, op, isAsync){
  var batch = 4, ops = 0, t0 = performance.now(), t = t0, i;
  do {
    var b0 = performance.now();
    if (isAsync) { for (i = 0; i < batch; i++) await op(); }
    else { for (i = 0; i < batch; i++) op(); }
    ops += batch;
    t = performance.now();
    if (t - b0 < 4 && batch < 4096) batch *= 2;
    await tick(); check();
  } while (t - t0 < ms);
  return { ops: ops, t0: t0, t: t };
}

async function run(m){
  var size = m.sizeBytes, blocks = Math.floor(size / BLOCK), pages = Math.floor(size / K4), i, n, t0, t1;
  if (!hasOpfs() || !hasSync()) throw fail("unsupported", "This browser doesn't offer synchronous file access in workers.");
  var root;
  try { root = await navigator.storage.getDirectory(); }
  catch (e) { throw fail("blocked", "The browser refused access to its private file system (common in private windows)."); }
  try { await root.removeEntry(NAME); } catch (e) {}
  var fh = await root.getFileHandle(NAME, { create: true });
  var h;
  try { h = await fh.createSyncAccessHandle(); }
  catch (e) {
    if (e && e.name === "NoModificationAllowedError") throw fail("locked", "The test file is in use by another tab. Close other tabs running this test and try again.");
    throw e;
  }
  var result = { sizeBytes: size };
  var say = function(phase, frac){ self.postMessage({ type: "progress", phase: phase, frac: frac }); };
  try {
    /* 8 MB of pseudo-random data; each 4 KB page is stamped with its block number before it is written. */
    var pool = new Uint8Array(POOL * BLOCK), words = new Uint32Array(pool.buffer), view = new DataView(pool.buffer);
    var rnd = xorshift((Date.now() ^ (performance.now() * 1000)) | 0);
    for (i = 0; i < words.length; i++) words[i] = rnd();

    say("seq-write", 0);
    t0 = performance.now();
    for (i = 0; i < blocks; i++) {
      var off = (i % POOL) * BLOCK;
      for (var p = 0; p < BLOCK; p += K4) { view.setUint32(off + p, i, true); view.setUint32(off + p + 4, p, true); }
      n = h.write(pool.subarray(off, off + BLOCK), { at: i * BLOCK });
      if (n !== BLOCK) throw fail("quota", "The browser stopped accepting data after " + Math.round((i * BLOCK + n) / 1048576) + " MB. Its storage quota is probably full.");
      if ((i & 3) === 3) { await tick(); check(); if ((i & 15) === 15) say("seq-write", (i + 1) / blocks); }
    }
    await h.flush();
    t1 = performance.now();
    result.seqWriteMBs = size / ((t1 - t0) / 1000) / 1e6;
    self.postMessage({ type: "partial", key: "seqWriteMBs", value: result.seqWriteMBs });

    say("seq-read", 0);
    var buf = new Uint8Array(BLOCK), bview = new DataView(buf.buffer), verified = true;
    t0 = performance.now();
    for (i = 0; i < blocks; i++) {
      n = h.read(buf, { at: i * BLOCK });
      if (n !== BLOCK) throw fail("read", "The file could not be read back in full.");
      if (bview.getUint32(0, true) !== i || bview.getUint32(BLOCK - K4, true) !== i || bview.getUint32(BLOCK - K4 + 4, true) !== BLOCK - K4) verified = false;
      if ((i & 3) === 3) { await tick(); check(); if ((i & 15) === 15) say("seq-read", (i + 1) / blocks); }
    }
    t1 = performance.now();
    result.seqReadMBs = size / ((t1 - t0) / 1000) / 1e6;
    result.verified = verified;
    self.postMessage({ type: "partial", key: "seqReadMBs", value: result.seqReadMBs });

    say("rand-read", 0);
    var b4 = new Uint8Array(K4), r;
    r = await timed(m.randMs, function(){ h.read(b4, { at: (rnd() % pages) * K4 }); }, false);
    result.randReadIops = r.ops / ((r.t - r.t0) / 1000);
    self.postMessage({ type: "partial", key: "randReadIops", value: result.randReadIops });

    say("rand-write", 0);
    var w4 = pool.subarray(0, K4), stamp = 0;
    r = await timed(m.randMs, function(){ view.setUint32(8, stamp++, true); h.write(w4, { at: (rnd() % pages) * K4 }); }, false);
    await h.flush();
    t1 = performance.now();
    result.randWriteIops = r.ops / ((t1 - r.t0) / 1000);
    self.postMessage({ type: "partial", key: "randWriteIops", value: result.randWriteIops });

    say("sync-write", 0);
    r = await timed(m.randMs, async function(){ view.setUint32(8, stamp++, true); h.write(w4, { at: (rnd() % pages) * K4 }); await h.flush(); }, true);
    result.syncWriteIops = r.ops / ((r.t - r.t0) / 1000);
    result.syncWriteMs = (r.t - r.t0) / r.ops;
    self.postMessage({ type: "partial", key: "syncWriteIops", value: result.syncWriteIops });
    return result;
  } finally {
    try { await h.close(); } catch (e) {}
    try { await root.removeEntry(NAME); } catch (e) {}
  }
}

self.onmessage = function(e){
  var m = e.data;
  if (m.cmd === "stop") { stopFlag = true; if (!busy) self.postMessage({ type: "stopped" }); return; }
  if (m.cmd === "probe") {
    probe().then(function(r){ r.type = "probe"; self.postMessage(r); }, function(err){ self.postMessage({ type: "probe", supported: false, reason: "blocked", detail: String(err) }); });
    return;
  }
  if (m.cmd === "run") {
    busy = true; stopFlag = false;
    run(m).then(function(r){ busy = false; self.postMessage({ type: "done", result: r }); }, function(err){
      busy = false;
      if (err && err.stopped) self.postMessage({ type: "stopped" });
      else if (err && err.name === "QuotaExceededError") self.postMessage({ type: "error", code: "quota", message: "The browser's storage quota filled up before the test file was written. Pick a smaller size." });
      else self.postMessage({ type: "error", code: (err && err.code) || "failed", message: String((err && err.message) || err) });
    });
  }
};
`;

export interface DiskResult {
  date: string;
  sizeMB: number;
  seqWriteMBs: number;
  seqReadMBs: number;
  randReadIops: number;
  randWriteIops: number;
  syncWriteIops: number;
  /** Average milliseconds for one 4 KB write plus flush. */
  syncWriteMs: number;
  /** The page stamps read back matched what was written. */
  verified: boolean;
}

export type DiskSupport =
  | { state: "checking" }
  | { state: "ok" }
  | { state: "unsupported"; reason: "no-worker" | "no-opfs" | "no-sync" | "blocked" };

export interface DiskBenchState {
  support: DiskSupport;
  /** Free space in the browser's quota for this site, in MB, if it reports one. */
  freeMB: number | null;
  phase: "idle" | "running" | "stopping" | "done" | "error";
  step: string | null;
  progress: number;
  live: Partial<DiskResult>;
  result: DiskResult | null;
  error: string | null;
}

const RAND_MS = 2000;
const PHASES: Record<string, { label: string; from: number; to: number }> = {
  "seq-write": { label: "Sequential write", from: 2, to: 30 },
  "seq-read": { label: "Sequential read", from: 30, to: 45 },
  "rand-read": { label: "4K random read", from: 45, to: 62 },
  "rand-write": { label: "4K random write", from: 62, to: 81 },
  "sync-write": { label: "4K write with flush", from: 81, to: 99 },
};

/** Delete the test file from the page side, retrying while a just-ended worker still holds its lock. */
export async function removeDiskTestFile(tries = 6): Promise<void> {
  for (let i = 0; i < tries; i++) {
    try {
      const root = await navigator.storage.getDirectory();
      await root.removeEntry(DISK_TEST_FILE);
      return;
    } catch (e) {
      if (e instanceof DOMException && e.name === "NotFoundError") return;
      await sleep(400);
    }
  }
}

export class DiskBenchStore extends Store<DiskBenchState> {
  private worker: Worker | null = null;
  private abort: AbortController | null = null;
  private started = false;

  constructor() {
    super({ support: { state: "checking" }, freeMB: null, phase: "idle", step: null, progress: 0, live: {}, result: null, error: null });
  }

  /** Feature-detect OPFS sync handles (only visible inside a worker) and read the storage quota. */
  async init() {
    if (this.started) return;
    this.started = true;
    if (typeof Worker === "undefined") {
      this.set({ support: { state: "unsupported", reason: "no-worker" } });
      return;
    }
    void this.refreshQuota();
    let w: Worker | null = null;
    try {
      w = makeWorker(DISK_WORKER_SRC);
      const r = await askWorker<{ supported: boolean; reason: string }>(w, { cmd: "probe" }, "probe", { timeoutMs: 15000 });
      const reason = r.reason === "no-opfs" || r.reason === "no-sync" ? r.reason : "blocked";
      this.set({ support: r.supported ? { state: "ok" } : { state: "unsupported", reason } });
    } catch {
      this.set({ support: { state: "unsupported", reason: "blocked" } });
    } finally {
      w?.terminate();
    }
  }

  private async refreshQuota() {
    try {
      const est = await navigator.storage.estimate();
      if (typeof est.quota === "number") this.set({ freeMB: Math.max(0, Math.floor((est.quota - (est.usage ?? 0)) / MB)) });
    } catch {
      /* No estimate: the test will report a quota error if it runs out. */
    }
  }

  async start(sizeMB: number) {
    if (this.state.phase === "running" || this.state.phase === "stopping" || this.state.support.state !== "ok") return;
    const abort = new AbortController();
    this.abort = abort;
    const live: Partial<DiskResult> = { sizeMB };
    this.set({ phase: "running", step: "Opening the test file", progress: 1, live, error: null });
    const w = makeWorker(DISK_WORKER_SRC);
    this.worker = w;
    try {
      const r = await askWorker<{ result: Omit<DiskResult, "date" | "sizeMB"> }>(w, { cmd: "run", sizeBytes: sizeMB * MB, randMs: RAND_MS }, "done", {
        /* Generous: a slow USB stick or SD card can take minutes for 1 GB. */
        timeoutMs: 15 * 60 * 1000,
        signal: abort.signal,
        onOther: (d) => {
          if (d.type === "progress" && typeof d.phase === "string") {
            const p = PHASES[d.phase];
            const frac = typeof d.frac === "number" ? d.frac : 0;
            if (p) this.set({ step: p.label, progress: p.from + (p.to - p.from) * frac });
          } else if (d.type === "partial" && typeof d.key === "string" && typeof d.value === "number") {
            this.set({ live: { ...this.state.live, [d.key]: d.value } });
          }
        },
      });
      w.terminate();
      this.worker = null;
      this.abort = null;
      const x = r.result;
      const result: DiskResult = {
        date: new Date().toISOString(),
        sizeMB,
        seqWriteMBs: Math.round(x.seqWriteMBs * 10) / 10,
        seqReadMBs: Math.round(x.seqReadMBs * 10) / 10,
        randReadIops: Math.round(x.randReadIops),
        randWriteIops: Math.round(x.randWriteIops),
        syncWriteIops: Math.round(x.syncWriteIops * 10) / 10,
        syncWriteMs: Math.round(x.syncWriteMs * 1000) / 1000,
        verified: !!x.verified,
      };
      this.set({ phase: "done", step: null, progress: 100, live: {}, result });
      pushHistory(DISK_HISTORY_KEY, result);
      void this.refreshQuota();
    } catch (e) {
      if (isAborted(e)) return; // stop() owns the clean-up
      w.terminate();
      if (this.worker === w) this.worker = null;
      if (this.abort === abort) this.abort = null;
      void removeDiskTestFile();
      this.set({ phase: "error", step: null, progress: 0, live: {}, error: errorMessage(e) });
    }
  }

  /** Ask the worker to stop and delete its file; if it doesn't answer in time, end it and delete from here. */
  private async shutdown(w: Worker) {
    try {
      await askWorker(w, { cmd: "stop" }, "stopped", { timeoutMs: 4000 });
    } catch {
      /* Timed out, or it finished or failed at the same moment. */
    }
    w.terminate();
    await removeDiskTestFile();
  }

  async stop() {
    const w = this.worker;
    if (this.state.phase !== "running" || !w) return;
    this.abort?.abort();
    this.abort = null;
    this.worker = null;
    this.set({ phase: "stopping", step: "Stopping and deleting the test file" });
    await this.shutdown(w);
    this.set({ phase: this.state.result ? "done" : "idle", step: null, progress: 0, live: {} });
    void this.refreshQuota();
  }

  dispose() {
    const w = this.worker;
    this.abort?.abort();
    this.abort = null;
    this.worker = null;
    if (w) void this.shutdown(w);
  }
}

export function diskSummary(r: DiskResult): string {
  const mbs = (iops: number) => ((iops * 4096) / 1e6).toFixed(1);
  return [
    "InspectMyPC disk speed test (browser, OPFS)",
    `Test file: ${r.sizeMB} MB`,
    `Sequential write: ${r.seqWriteMBs.toFixed(1)} MB/s`,
    `Sequential read: ${r.seqReadMBs.toFixed(1)} MB/s`,
    `4K random read: ${r.randReadIops} IOPS (${mbs(r.randReadIops)} MB/s)`,
    `4K random write: ${r.randWriteIops} IOPS (${mbs(r.randWriteIops)} MB/s)`,
    `4K write with flush: ${r.syncWriteIops} IOPS (${r.syncWriteMs.toFixed(2)} ms each)`,
    `Run: ${new Date(r.date).toLocaleString()}`,
    "Measured through the browser's storage layer and OS cache; not comparable with CrystalDiskMark.",
    "https://inspectmypc.com/storage-speed-test/",
  ].join("\n");
}
