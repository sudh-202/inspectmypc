/*
 * CPU workloads shared by the CPU benchmark and the CPU stress test.
 *
 * The worker source is plain JavaScript kept in a string so it can be started
 * from a Blob URL (same pattern as components/tools/PerfTest.tsx). Every
 * workload is deterministic and fixed-size: it uses only integer math,
 * IEEE-754 double arithmetic (+ - * / and comparisons) and typed arrays, so
 * every JavaScript engine must produce the same checksum. No Math.sin/pow or
 * native helpers (crypto.subtle, TypedArray.sort) are used inside a workload,
 * because those measure the browser's native code rather than the CPU running
 * JavaScript.
 */

export type WorkloadId = "sieve" | "mandelbrot" | "sha256" | "sort" | "matmul" | "lz";

export interface WorkloadInfo {
  id: WorkloadId;
  name: string;
  /** What one operation is. */
  unit: string;
  detail: string;
  /**
   * Operations per second, on one thread, that equal 1000 points. These are
   * fixed constants taken from one reference run of this exact code in a
   * Chromium-based browser on our development machine in December 2026,
   * rounded. They are a yardstick only: they do not stand for any named
   * processor, and they must not change once results are in the wild.
   */
  baseline: number;
  /** Checksum every correct run must return. */
  expect: number;
}

export const WORKLOADS: WorkloadInfo[] = [
  { id: "sieve", name: "Prime sieve", unit: "sieves of 1,000,000", detail: "Integer math and memory writes: Sieve of Eratosthenes up to one million.", baseline: 325, expect: 78498 },
  { id: "mandelbrot", name: "Mandelbrot", unit: "192 × 192 frames", detail: "Floating-point math: a 192 × 192 Mandelbrot set, up to 256 iterations per point.", baseline: 115, expect: 2281121 },
  { id: "sha256", name: "SHA-256", unit: "128 KB hashes", detail: "Bit operations: SHA-256 written in JavaScript over a 128 KB buffer.", baseline: 1300, expect: 2959779901 },
  { id: "sort", name: "Sort", unit: "sorts of 100,000 integers", detail: "Branches and memory moves: quicksort of 100,000 seeded 32-bit integers.", baseline: 115, expect: 4288060540 },
  { id: "matmul", name: "Matrix multiply", unit: "112 × 112 products", detail: "Floating-point throughput: multiply two 112 × 112 double-precision matrices.", baseline: 415, expect: 4283259854 },
  { id: "lz", name: "LZ compression", unit: "256 KB round trips", detail: "Byte handling and hashing: LZ77-style compress and decompress of 256 KB of text-like data.", baseline: 570, expect: 2491723888 },
];

export const CPU_WORKER_SRC = `
"use strict";
function xorshift(seed){ var x = (seed|0) || 1; return function(){ x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return x >>> 0; }; }
var now = (typeof performance !== "undefined" && typeof performance.timeOrigin === "number")
  ? function(){ return performance.timeOrigin + performance.now(); }
  : function(){ return Date.now(); };

/* 1. Sieve of Eratosthenes: integer math, memory writes. Returns the prime count. */
function sieve(n, buf){
  buf.fill(1, 0, n + 1); buf[0] = 0; buf[1] = 0;
  for (var i = 2; i * i <= n; i++) { if (buf[i]) { for (var j = i * i; j <= n; j += i) buf[j] = 0; } }
  var c = 0;
  for (var k = 0; k <= n; k++) c += buf[k];
  return c;
}

/* 2. Mandelbrot: double-precision math. Returns the total iteration count. */
function mandel(w, h, maxIter){
  var total = 0;
  for (var py = 0; py < h; py++) {
    var ci = -1.25 + 2.5 * py / h;
    for (var px = 0; px < w; px++) {
      var cr = -2.0 + 2.75 * px / w;
      var zr = 0, zi = 0, i = 0;
      while (i < maxIter) {
        var r2 = zr * zr, i2 = zi * zi;
        if (r2 + i2 > 4) break;
        zi = 2 * zr * zi + ci; zr = r2 - i2 + cr; i++;
      }
      total += i;
    }
  }
  return total;
}

/* 3. SHA-256 in plain JavaScript. Returns the first 32 bits of the digest. */
var SHA_K = new Int32Array([
  0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
  0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
  0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
  0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);
var SHA_W = new Int32Array(64);
var SHA_TAIL = new Uint8Array(128);
function shaBlocks(H, data, off, count){
  var W = SHA_W, K = SHA_K;
  var h0 = H[0], h1 = H[1], h2 = H[2], h3 = H[3], h4 = H[4], h5 = H[5], h6 = H[6], h7 = H[7];
  for (var blk = 0; blk < count; blk++) {
    var i;
    for (i = 0; i < 16; i++) { W[i] = (data[off] << 24) | (data[off + 1] << 16) | (data[off + 2] << 8) | data[off + 3]; off += 4; }
    for (i = 16; i < 64; i++) {
      var w15 = W[i - 15], w2 = W[i - 2];
      var s0 = ((w15 >>> 7) | (w15 << 25)) ^ ((w15 >>> 18) | (w15 << 14)) ^ (w15 >>> 3);
      var s1 = ((w2 >>> 17) | (w2 << 15)) ^ ((w2 >>> 19) | (w2 << 13)) ^ (w2 >>> 10);
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0;
    }
    var a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (i = 0; i < 64; i++) {
      var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      var ch = (e & f) ^ (~e & g);
      var t1 = (h + S1 + ch + K[i] + W[i]) | 0;
      var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      var mj = (a & b) ^ (a & c) ^ (b & c);
      var t2 = (S0 + mj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
    h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
  }
  H[0] = h0; H[1] = h1; H[2] = h2; H[3] = h3; H[4] = h4; H[5] = h5; H[6] = h6; H[7] = h7;
}
var SHA_H = new Int32Array(8);
function sha256(data, len){
  var H = SHA_H;
  H[0] = 0x6a09e667; H[1] = 0xbb67ae85; H[2] = 0x3c6ef372; H[3] = 0xa54ff53a; H[4] = 0x510e527f; H[5] = 0x9b05688c; H[6] = 0x1f83d9ab; H[7] = 0x5be0cd19;
  var full = len >>> 6;
  shaBlocks(H, data, 0, full);
  var rem = len - (full << 6), tail = SHA_TAIL;
  tail.fill(0);
  for (var i = 0; i < rem; i++) tail[i] = data[(full << 6) + i];
  tail[rem] = 0x80;
  var tl = rem < 56 ? 64 : 128;
  var bitsHi = Math.floor(len / 536870912), bitsLo = (len << 3) >>> 0;
  tail[tl - 8] = bitsHi >>> 24; tail[tl - 7] = bitsHi >>> 16; tail[tl - 6] = bitsHi >>> 8; tail[tl - 5] = bitsHi;
  tail[tl - 4] = bitsLo >>> 24; tail[tl - 3] = bitsLo >>> 16; tail[tl - 2] = bitsLo >>> 8; tail[tl - 1] = bitsLo;
  shaBlocks(H, tail, 0, tl >>> 6);
  return H[0] >>> 0;
}

/* 4. Quicksort (median of three, insertion sort for short runs) on 32-bit integers. */
var SORT_STACK = new Int32Array(128);
function quicksort(a, n){
  var st = SORT_STACK, sp = 0, lo = 0, hi = n - 1;
  for (;;) {
    while (hi - lo > 16) {
      var mid = (lo + hi) >>> 1, t;
      if (a[mid] < a[lo]) { t = a[mid]; a[mid] = a[lo]; a[lo] = t; }
      if (a[hi] < a[lo]) { t = a[hi]; a[hi] = a[lo]; a[lo] = t; }
      if (a[hi] < a[mid]) { t = a[hi]; a[hi] = a[mid]; a[mid] = t; }
      var p = a[mid], i = lo, j = hi;
      while (i <= j) {
        while (a[i] < p) i++;
        while (a[j] > p) j--;
        if (i <= j) { t = a[i]; a[i] = a[j]; a[j] = t; i++; j--; }
      }
      /* Recurse into the smaller half first so the stack stays shallow. */
      if (j - lo < hi - i) { st[sp++] = i; st[sp++] = hi; hi = j; }
      else { st[sp++] = lo; st[sp++] = j; lo = i; }
    }
    for (var x = lo + 1; x <= hi; x++) {
      var v = a[x], y = x - 1;
      while (y >= lo && a[y] > v) { a[y + 1] = a[y]; y--; }
      a[y + 1] = v;
    }
    if (sp === 0) break;
    hi = st[--sp]; lo = st[--sp];
  }
}
function sortRun(src, work, n){
  work.set(src);
  quicksort(work, n);
  var ok = 1;
  for (var i = 1; i < n; i++) { if (work[i - 1] > work[i]) { ok = 0; break; } }
  return ((work[0] ^ work[n >>> 1] ^ work[n - 1]) + ok) >>> 0;
}

/* 5. Dense matrix multiply, i-k-j order. Returns a checksum of the product. */
function matmul(A, B, C, n){
  C.fill(0);
  for (var i = 0; i < n; i++) {
    var io = i * n;
    for (var k = 0; k < n; k++) {
      var aik = A[io + k], ko = k * n;
      for (var j = 0; j < n; j++) C[io + j] += aik * B[ko + j];
    }
  }
  var s = 0;
  for (var d = 0; d < n; d++) s += C[d * n + d] + C[d * n + (n - 1 - d)];
  return Math.floor(s * 4096) >>> 0;
}

/* 6. LZ77-style compressor and decompressor with a 15-bit hash table. */
function lzCompress(src, n, dst, table){
  table.fill(-1);
  var ip = 0, op = 0, lit = 0, end = n - 3, run, k;
  while (ip < end) {
    var h = Math.imul(src[ip] | (src[ip + 1] << 8) | (src[ip + 2] << 16), -1640531535) >>> 17;
    var ref = table[h];
    table[h] = ip;
    if (ref >= 0 && ip - ref < 65536 && src[ref] === src[ip] && src[ref + 1] === src[ip + 1] && src[ref + 2] === src[ip + 2]) {
      while (lit < ip) { run = ip - lit; if (run > 128) run = 128; dst[op++] = run - 1; for (k = 0; k < run; k++) dst[op++] = src[lit++]; }
      var len = 3, max = n - ip; if (max > 130) max = 130;
      while (len < max && src[ref + len] === src[ip + len]) len++;
      var off = ip - ref;
      dst[op++] = 0x80 | (len - 3); dst[op++] = off & 255; dst[op++] = off >>> 8;
      ip += len; lit = ip;
    } else ip++;
  }
  while (lit < n) { run = n - lit; if (run > 128) run = 128; dst[op++] = run - 1; for (k = 0; k < run; k++) dst[op++] = src[lit++]; }
  return op;
}
function lzDecompress(src, n, dst){
  var ip = 0, op = 0, k;
  while (ip < n) {
    var t = src[ip++];
    if (t < 128) { for (k = 0; k <= t; k++) dst[op++] = src[ip++]; }
    else { var len = (t & 127) + 3, r = op - (src[ip] | (src[ip + 1] << 8)); ip += 2; for (k = 0; k < len; k++) dst[op++] = dst[r++]; }
  }
  return op;
}
function lzRun(src, n, comp, out, table){
  var c = lzCompress(src, n, comp, table);
  var d = lzDecompress(comp, c, out);
  var sum = d === n ? 1 : 0;
  for (var i = 0; i < n; i += 61) sum = (Math.imul(sum, 31) + (out[i] ^ src[i]) + out[i]) | 0;
  return (sum ^ c) >>> 0;
}

/* ---------- Seeded data, created once per size ---------- */
function makeBytes(n, seed){ var r = xorshift(seed), b = new Uint8Array(n); for (var i = 0; i < n; i++) b[i] = r() & 255; return b; }
function makeText(n, seed){
  var r = xorshift(seed), words = [], i, j;
  for (i = 0; i < 512; i++) { var wl = 2 + (r() % 9), w = []; for (j = 0; j < wl; j++) w.push(97 + (r() % 26)); words.push(w); }
  var b = new Uint8Array(n), p = 0;
  while (p < n) {
    /* Skewed word choice, a little like real text. */
    var a = r() % 512, c = r() % 512, pick = words[a < c ? a : c];
    for (j = 0; j < pick.length && p < n; j++) b[p++] = pick[j];
    if (p < n) b[p++] = (r() & 15) === 0 ? 10 : 32;
  }
  return b;
}
function makeInts(n, seed){ var r = xorshift(seed), a = new Int32Array(n); for (var i = 0; i < n; i++) a[i] = r() | 0; return a; }
function makeMatrix(n, seed){ var r = xorshift(seed), m = new Float64Array(n * n); for (var i = 0; i < n * n; i++) m[i] = ((r() & 65535) - 32768) / 4096; return m; }

function makeSuite(sz){
  var sieveBuf = new Uint8Array(sz.sieve + 1);
  var shaData = makeBytes(sz.sha, 0x1234abcd);
  var sortSrc = makeInts(sz.sort, 0x51f15eed), sortWork = new Int32Array(sz.sort);
  var mA = makeMatrix(sz.mat, 0x0badf00d), mB = makeMatrix(sz.mat, 0x00c0ffee), mC = new Float64Array(sz.mat * sz.mat);
  var lzSrc = makeText(sz.lz, 0x7e57da7a), lzComp = new Uint8Array(sz.lz + (sz.lz >>> 6) + 64), lzOut = new Uint8Array(sz.lz), lzTable = new Int32Array(32768);
  return {
    sieve: function(){ return sieve(sz.sieve, sieveBuf); },
    mandelbrot: function(){ return mandel(sz.mandel, sz.mandel, 256); },
    sha256: function(){ return sha256(shaData, sz.sha); },
    sort: function(){ return sortRun(sortSrc, sortWork, sz.sort); },
    matmul: function(){ return matmul(mA, mB, mC, sz.mat); },
    lz: function(){ return lzRun(lzSrc, sz.lz, lzComp, lzOut, lzTable); }
  };
}

var BENCH_SIZES = { sieve: 1000000, mandel: 192, sha: 131072, sort: 100000, mat: 112, lz: 262144 };
/* The stress test runs all six kernels at a smaller size as one unit of work. */
var STRESS_SIZES = { sieve: 100000, mandel: 48, sha: 16384, sort: 10000, mat: 40, lz: 32768 };
var benchSuite = null, stressSuite = null;

function stressUnit(){
  var s = stressSuite;
  var c = s.sieve();
  c = (Math.imul(c, 31) + s.mandelbrot()) | 0;
  c = (Math.imul(c, 31) + s.sha256()) | 0;
  c = (Math.imul(c, 31) + s.sort()) | 0;
  c = (Math.imul(c, 31) + s.matmul()) | 0;
  c = (Math.imul(c, 31) + s.lz()) | 0;
  return c >>> 0;
}

self.onmessage = function(e){
  var m = e.data;
  try {
    if (m.cmd === "ping") {
      if (!benchSuite && m.suite === "bench") benchSuite = makeSuite(BENCH_SIZES);
      if (!stressSuite && m.suite === "stress") stressSuite = makeSuite(STRESS_SIZES);
      self.postMessage({ type: "ready" });
    } else if (m.cmd === "run") {
      /* Warm up until the shared start time, then count whole operations until the shared end time. */
      if (!benchSuite) benchSuite = makeSuite(BENCH_SIZES);
      var fn = benchSuite[m.workload];
      /* If this worker's clock doesn't line up with the page's, time the warm-up locally instead. */
      var recv = now(), startAt = m.startAt;
      if (!(startAt - recv >= 0 && startAt - recv <= m.warmMs + 500)) startAt = recv + m.warmMs;
      var check = fn(), ok = true;
      while (now() < startAt) { if (fn() !== check) ok = false; }
      var t0 = now(), t = t0, endAt = startAt + m.ms, ops = 0;
      do { if (fn() !== check) ok = false; ops++; t = now(); } while (t < endAt);
      self.postMessage({ type: "result", id: m.id, ops: ops, sec: (t - t0) / 1000, check: check, stable: ok });
    } else if (m.cmd === "stress") {
      /* Runs until the worker is terminated. Reports once a second. */
      if (!stressSuite) stressSuite = makeSuite(STRESS_SIZES);
      var first = stressUnit(), last = performance.now(), count = 0, errors = 0, k = 0;
      self.postMessage({ type: "started", first: first });
      for (;;) {
        if (stressUnit() !== first) errors++;
        count++;
        var tn = performance.now();
        if (tn - last >= 1000) {
          self.postMessage({ type: "tick", k: k++, rate: count / ((tn - last) / 1000), errors: errors });
          count = 0; last = tn;
        }
      }
    }
  } catch (err) {
    self.postMessage({ type: "error", id: m && m.id, message: String((err && err.message) || err) });
  }
};
`;
