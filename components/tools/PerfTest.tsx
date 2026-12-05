"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Panel, Stat, Button, Meter, Note } from "@/components/ui";
import { useDevice } from "@/lib/useDevice";
import { gpuLabel } from "./DeviceReport";

/*
 * Real workloads, timed in this browser:
 *  - CPU single-thread: fixed mixed integer/float/array kernel in one Web Worker.
 *  - CPU multi-thread: the same kernel in one worker per logical processor.
 *  - Memory: large typed-array copies in a worker (GB/s).
 *  - GPU: a heavy WebGL2 fragment shader over a 1024×1024 target.
 * Results are in points (kernel iterations per second / 1000) so you can compare
 * runs and machines on this page. They aren't comparable with other benchmarks.
 */

const WORKER_SRC = `
function kernel(n){
  let x=123456789|0, acc=0, f=0.5;
  const arr=new Float64Array(64);
  for(let i=0;i<n;i++){
    x^=x<<13; x^=x>>>17; x^=x<<5;
    f=Math.sqrt(f*1.0001+ (x&1023))*0.5 + Math.sin(f);
    arr[i&63]=f+(x&255);
    if((i&63)===63){ arr.sort(); acc+=arr[32]; }
  }
  return acc+f;
}
onmessage=(e)=>{
  const {kind,ms}=e.data;
  if(kind==='cpu'){
    const end=performance.now()+ms; let it=0; let sink=0;
    while(performance.now()<end){ sink+=kernel(2048); it++; }
    postMessage({it, ms, sink});
  } else if(kind==='mem'){
    const N=8*1024*1024; const a=new Float64Array(N), b=new Float64Array(N);
    for(let i=0;i<N;i++) a[i]=i;
    const end=performance.now()+ms; let bytes=0; const t0=performance.now();
    while(performance.now()<end){ b.set(a); a.set(b); bytes+=2*N*8*2; }
    postMessage({gbs: bytes/((performance.now()-t0)/1000)/1e9});
  }
};`;

function makeWorker() {
  const url = URL.createObjectURL(new Blob([WORKER_SRC], { type: "text/javascript" }));
  const w = new Worker(url);
  URL.revokeObjectURL(url);
  return w;
}

function runWorker<T>(w: Worker, msg: unknown): Promise<T> {
  return new Promise((res, rej) => {
    w.onmessage = (e) => res(e.data as T);
    w.onerror = (e) => rej(e);
    w.postMessage(msg);
  });
}

async function cpuSingle(ms: number) {
  const w = makeWorker();
  await runWorker(w, { kind: "cpu", ms: 300 }); // warm-up for the JIT
  const r = await runWorker<{ it: number }>(w, { kind: "cpu", ms });
  w.terminate();
  return (r.it / (ms / 1000)) / 1000;
}

async function cpuMulti(ms: number, threads: number) {
  const ws = Array.from({ length: threads }, makeWorker);
  await Promise.all(ws.map((w) => runWorker(w, { kind: "cpu", ms: 300 })));
  const rs = await Promise.all(ws.map((w) => runWorker<{ it: number }>(w, { kind: "cpu", ms })));
  ws.forEach((w) => w.terminate());
  return rs.reduce((s, r) => s + r.it, 0) / (ms / 1000) / 1000;
}

async function memBandwidth(ms: number) {
  const w = makeWorker();
  const r = await runWorker<{ gbs: number }>(w, { kind: "mem", ms });
  w.terminate();
  return r.gbs;
}

const FS = `#version 300 es
precision highp float;
uniform float u_t;
out vec4 o;
void main(){
  vec2 p = gl_FragCoord.xy / 1024.0;
  float a = p.x + u_t, b = p.y;
  for (int i = 0; i < 256; i++) {
    a = fract(sin(a * 12.9898 + b) * 43758.5453);
    b = b * 0.999 + a * 0.001;
  }
  o = vec4(a, b, 0.5, 1.0);
}`;
const VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

async function gpuThroughput(ms: number): Promise<number | null> {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const gl = c.getContext("webgl2", { antialias: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  const sh = (t: number, s: string) => {
    const x = gl.createShader(t)!;
    gl.shaderSource(x, s);
    gl.compileShader(x);
    return x;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const ut = gl.getUniformLocation(prog, "u_t");
  gl.viewport(0, 0, 1024, 1024);
  const px = new Uint8Array(4);
  const frame = (i: number) => {
    gl.uniform1f(ut, i * 0.001);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); // forces the GPU to finish
  };
  for (let i = 0; i < 3; i++) frame(i); // warm-up
  let frames = 0;
  const t0 = performance.now();
  while (performance.now() - t0 < ms) {
    frame(frames++);
    if (frames % 4 === 0) await new Promise((r) => setTimeout(r, 0)); // keep the page responsive
  }
  const sec = (performance.now() - t0) / 1000;
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  // 1024×1024 pixels × 256 iterations per frame, reported in billions of iterations per second.
  return (frames * 1024 * 1024 * 256) / sec / 1e9;
}

interface Result {
  date: string;
  single: number;
  multi: number;
  mem: number;
  gpu: number | null;
  threads: number;
  label: string;
}

const KEY = "imp-perf-history";

function subscribeHistory(cb: () => void) {
  window.addEventListener(KEY, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(KEY, cb);
    window.removeEventListener("storage", cb);
  };
}
function readHistory() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export default function PerfTest() {
  const d = useDevice();
  const [step, setStep] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const stored = useSyncExternalStore(subscribeHistory, readHistory, () => null);
  const history = useMemo<Result[]>(() => {
    try {
      return JSON.parse(stored ?? "[]");
    } catch {
      return [];
    }
  }, [stored]);

  async function run() {
    const threads = Math.max(1, Math.min(32, navigator.hardwareConcurrency || 4));
    setResult(null);
    setStep("CPU single-thread");
    setProgress(5);
    const single = await cpuSingle(3000);
    setStep(`CPU multi-thread (${threads} workers)`);
    setProgress(30);
    const multi = await cpuMulti(4000, threads);
    setStep("Memory bandwidth");
    setProgress(60);
    const mem = await memBandwidth(2000);
    setStep("GPU shader throughput");
    setProgress(75);
    const gpu = await gpuThroughput(4000);
    setProgress(100);
    const r: Result = {
      date: new Date().toISOString(),
      single: Math.round(single),
      multi: Math.round(multi),
      mem: Math.round(mem * 10) / 10,
      gpu: gpu == null ? null : Math.round(gpu * 10) / 10,
      threads,
      label: d ? gpuLabel(d) : "",
    };
    setResult(r);
    setStep(null);
    const h = [r, ...history].slice(0, 10);
    try {
      localStorage.setItem(KEY, JSON.stringify(h));
      window.dispatchEvent(new Event(KEY));
    } catch {
      /* storage blocked: history just won't persist */
    }
  }

  const running = step != null;
  return (
    <div className="space-y-4">
      <Panel title="Benchmark">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="CPU single-thread" value={result?.single ?? "—"} sub="points" />
          <Stat label="CPU multi-thread" value={result?.multi ?? "—"} sub={result ? `${(result.multi / result.single).toFixed(1)}× scaling on ${result.threads} threads` : "points"} />
          <Stat label="Memory copy" value={result ? result.mem : "—"} sub="GB/s" />
          <Stat label="GPU shader" value={result ? (result.gpu ?? "n/a") : "—"} sub="G iterations/s" />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button onClick={run} disabled={running || !d}>{result ? "Run again" : "Start benchmark (about 20 s)"}</Button>
          {running && <span className="text-sm text-muted">Running: {step}…</span>}
        </div>
        {running && <div className="mt-3"><Meter value={progress} /></div>}
        <p className="mt-4 text-xs text-muted">
          Close other heavy tabs and plug in your laptop first. On battery, many laptops limit CPU and GPU speed, which
          can lower results by a large margin. Results are saved only in this browser.
        </p>
      </Panel>
      {result && result.gpu == null && <Note tone="warn">WebGL 2 isn&apos;t available, so the GPU test was skipped. Check that hardware acceleration is on in your browser settings.</Note>}
      {history.length > 0 && (
        <Panel title="Your previous runs (this browser only)" actions={
          <Button variant="secondary" onClick={() => { try { localStorage.removeItem(KEY); window.dispatchEvent(new Event(KEY)); } catch { /* ignore */ } }}>Clear</Button>
        }>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-muted">
                <tr><th className="py-1.5 pr-4 font-medium">Date</th><th className="pr-4 font-medium">Single</th><th className="pr-4 font-medium">Multi</th><th className="pr-4 font-medium">Mem GB/s</th><th className="pr-4 font-medium">GPU</th><th className="font-medium">Graphics</th></tr>
              </thead>
              <tbody className="font-mono">
                {history.map((h) => (
                  <tr key={h.date} className="border-t border-line">
                    <td className="py-1.5 pr-4">{new Date(h.date).toLocaleString()}</td>
                    <td className="pr-4">{h.single}</td>
                    <td className="pr-4">{h.multi}</td>
                    <td className="pr-4">{h.mem}</td>
                    <td className="pr-4">{h.gpu ?? "n/a"}</td>
                    <td className="font-sans text-xs text-muted">{h.label}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}
    </div>
  );
}
