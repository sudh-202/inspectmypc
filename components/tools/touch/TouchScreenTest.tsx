"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Panel, Stat, Button, Note, Meter } from "@/components/ui";

type Mode = "points" | "draw" | "grid";

interface PointInfo {
  id: number;
  type: string;
  x: number;
  y: number;
  pressure: number;
  w: number;
  h: number;
}

interface Snapshot {
  points: PointInfo[];
  max: number;
  total: number;
  cancels: number;
  touched: number;
  cells: number;
  pressureVaries: boolean;
  sizeReported: boolean;
  lastType: string;
}

const EMPTY: Snapshot = { points: [], max: 0, total: 0, cancels: 0, touched: 0, cells: 0, pressureVaries: false, sizeReported: false, lastType: "" };
const PALETTE = ["--accent", "--ok", "--warn", "--bad", "--ink"];
const MODES: { id: Mode; label: string; hint: string }[] = [
  { id: "points", label: "Touch points", hint: "Shows every finger live. Nothing is drawn." },
  { id: "draw", label: "Draw and trace", hint: "Leaves a line behind each finger. Gaps or jumps in a line point to a dead or noisy area." },
  { id: "grid", label: "Dead-zone grid", hint: "Cells turn green as the reported touch crosses them. Cells that stay empty were never registered." },
];

const noopSubscribe = () => () => {};
function subscribeFullscreen(cb: () => void) {
  document.addEventListener("fullscreenchange", cb);
  return () => document.removeEventListener("fullscreenchange", cb);
}

interface Api {
  clear: () => void;
  resetCounters: () => void;
  redraw: () => void;
}

export default function TouchScreenTest() {
  const [mode, setMode] = useState<Mode>("points");
  const [snap, setSnap] = useState<Snapshot>(EMPTY);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<Mode>("points");
  const api = useRef<Api>({ clear: () => {}, resetCounters: () => {}, redraw: () => {} });

  const maxTouch = useSyncExternalStore(noopSubscribe, () => (typeof navigator.maxTouchPoints === "number" ? navigator.maxTouchPoints : 0), () => -1);
  const isFs = useSyncExternalStore(subscribeFullscreen, () => !!document.fullscreenElement, () => false);
  const fsSupported = useSyncExternalStore(noopSubscribe, () => !!document.fullscreenEnabled, () => false);

  useEffect(() => {
    modeRef.current = mode;
    api.current.redraw();
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !wrap || !ctx) return;

    interface Live extends PointInfo { color: string }
    const trace = document.createElement("canvas");
    const tctx = trace.getContext("2d")!;
    const size = { w: 0, h: 0 };
    const ptrs = new Map<number, Live>();
    let grid = { cols: 0, rows: 0, cells: new Uint8Array(0), touched: 0 };
    let max = 0;
    let total = 0;
    let cancels = 0;
    let lastType = "";
    const pressures = new Set<number>();
    let sizeReported = false;
    let colorCounter = 0;
    let raf = 0;
    let lastSnap = 0;
    let forceSnap = true;
    let trail: ReturnType<typeof setTimeout> | null = null;

    const cssVar = (name: string) => getComputedStyle(canvas).getPropertyValue(name).trim() || "#888";

    function snapshot() {
      setSnap({
        points: [...ptrs.values()].map(({ id, type, x, y, pressure, w, h }) => ({ id, type, x, y, pressure, w, h })),
        max,
        total,
        cancels,
        touched: grid.touched,
        cells: grid.cols * grid.rows,
        pressureVaries: pressures.size > 1,
        sizeReported,
        lastType,
      });
    }

    function draw() {
      if (!ctx || !size.w) return;
      ctx.clearRect(0, 0, size.w, size.h);
      if (modeRef.current === "grid" && grid.cols) {
        const cw = size.w / grid.cols;
        const ch = size.h / grid.rows;
        ctx.globalAlpha = 0.32;
        ctx.fillStyle = cssVar("--ok");
        for (let r = 0; r < grid.rows; r++) {
          for (let c = 0; c < grid.cols; c++) if (grid.cells[r * grid.cols + c]) ctx.fillRect(c * cw, r * ch, cw, ch);
        }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = cssVar("--line");
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let c = 0; c <= grid.cols; c++) { ctx.moveTo(c * cw, 0); ctx.lineTo(c * cw, size.h); }
        for (let r = 0; r <= grid.rows; r++) { ctx.moveTo(0, r * ch); ctx.lineTo(size.w, r * ch); }
        ctx.stroke();
      }
      ctx.drawImage(trace, 0, 0, size.w, size.h);
      ctx.font = "12px ui-monospace, Menlo, Consolas, monospace";
      ctx.textBaseline = "middle";
      for (const p of ptrs.values()) {
        ctx.strokeStyle = p.color;
        ctx.fillStyle = p.color;
        ctx.lineWidth = 2;
        if (p.w > 1 || p.h > 1) {
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, Math.max(2, p.w / 2), Math.max(2, p.h / 2), 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, 20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(p.x - 30, p.y); ctx.lineTo(p.x + 30, p.y);
        ctx.moveTo(p.x, p.y - 30); ctx.lineTo(p.x, p.y + 30);
        ctx.stroke();
        const label = `#${p.id}`;
        const lx = p.x + 26 + 60 > size.w ? p.x - 26 - ctx.measureText(label).width : p.x + 26;
        ctx.fillText(label, lx, Math.max(10, p.y - 24));
      }
    }

    function frame(t: number) {
      raf = 0;
      draw();
      if (forceSnap || t - lastSnap >= 100) {
        snapshot();
        lastSnap = t;
        forceSnap = false;
      }
    }
    function schedule(snap = false) {
      if (snap) forceSnap = true;
      if (!raf) raf = requestAnimationFrame(frame);
    }

    function buildGrid() {
      const cols = Math.max(3, Math.round(size.w / 56));
      const rows = Math.max(3, Math.round(size.h / 56));
      grid = { cols, rows, cells: new Uint8Array(cols * rows), touched: 0 };
    }

    function resize() {
      const r = canvas!.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      size.w = r.width;
      size.h = r.height;
      canvas!.width = Math.round(r.width * dpr);
      canvas!.height = Math.round(r.height * dpr);
      trace.width = canvas!.width;
      trace.height = canvas!.height;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
      schedule(true);
    }

    function stroke(x0: number, y0: number, x1: number, y1: number, color: string) {
      if (modeRef.current === "points") return;
      tctx.strokeStyle = color;
      tctx.lineWidth = modeRef.current === "draw" ? 6 : 3;
      tctx.lineCap = "round";
      tctx.beginPath();
      tctx.moveTo(x0, y0);
      tctx.lineTo(x1, y1);
      tctx.stroke();
    }

    function markCells(x0: number, y0: number, x1: number, y1: number) {
      if (modeRef.current !== "grid" || !grid.cols) return;
      const cw = size.w / grid.cols;
      const ch = size.h / grid.rows;
      const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / (Math.min(cw, ch) / 2)));
      for (let i = 0; i <= steps; i++) {
        const x = x0 + ((x1 - x0) * i) / steps;
        const y = y0 + ((y1 - y0) * i) / steps;
        const c = Math.min(grid.cols - 1, Math.max(0, Math.floor(x / cw)));
        const r = Math.min(grid.rows - 1, Math.max(0, Math.floor(y / ch)));
        const idx = r * grid.cols + c;
        if (!grid.cells[idx]) {
          grid.cells[idx] = 1;
          grid.touched++;
        }
      }
    }

    function track(e: PointerEvent) {
      lastType = e.pointerType;
      pressures.add(Math.round(e.pressure * 100) / 100);
      if (e.width > 1 || e.height > 1) sizeReported = true;
    }

    function onDown(e: PointerEvent) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      try { canvas!.setPointerCapture(e.pointerId); } catch { /* not capturable */ }
      const r = canvas!.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const color = cssVar(PALETTE[colorCounter++ % PALETTE.length]);
      ptrs.set(e.pointerId, { id: e.pointerId, type: e.pointerType, x, y, pressure: e.pressure, w: e.width, h: e.height, color });
      track(e);
      max = Math.max(max, ptrs.size);
      total++;
      stroke(x, y, x, y, color);
      markCells(x, y, x, y);
      schedule(true);
    }

    function onMove(e: PointerEvent) {
      const p = ptrs.get(e.pointerId);
      if (!p) return;
      e.preventDefault();
      const r = canvas!.getBoundingClientRect();
      const list = e.getCoalescedEvents?.();
      for (const ev of list && list.length ? list : [e]) {
        const x = ev.clientX - r.left;
        const y = ev.clientY - r.top;
        stroke(p.x, p.y, x, y, p.color);
        markCells(p.x, p.y, x, y);
        p.x = x;
        p.y = y;
      }
      p.pressure = e.pressure;
      p.w = e.width;
      p.h = e.height;
      track(e);
      schedule();
      if (!trail) trail = setTimeout(() => { trail = null; schedule(true); }, 120);
    }

    function onEnd(e: PointerEvent) {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.delete(e.pointerId);
      if (e.type === "pointercancel") cancels++;
      try { canvas!.releasePointerCapture(e.pointerId); } catch { /* already released */ }
      schedule(true);
    }

    const onContext = (e: Event) => e.preventDefault();
    const onTouchMove = (e: TouchEvent) => e.preventDefault();
    const onBlur = () => { ptrs.clear(); schedule(true); };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onEnd);
    canvas.addEventListener("pointercancel", onEnd);
    canvas.addEventListener("contextmenu", onContext);
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("blur", onBlur);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    api.current = {
      clear: () => {
        tctx.clearRect(0, 0, size.w, size.h);
        grid.cells.fill(0);
        grid.touched = 0;
        schedule(true);
      },
      resetCounters: () => {
        max = ptrs.size;
        total = 0;
        cancels = 0;
        pressures.clear();
        sizeReported = false;
        schedule(true);
      },
      redraw: () => schedule(true),
    };
    resize();

    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onEnd);
      canvas.removeEventListener("pointercancel", onEnd);
      canvas.removeEventListener("contextmenu", onContext);
      canvas.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("blur", onBlur);
      ro.disconnect();
      cancelAnimationFrame(raf);
      if (trail) clearTimeout(trail);
      api.current = { clear: () => {}, resetCounters: () => {}, redraw: () => {} };
      if (document.fullscreenElement === wrap) document.exitFullscreen().catch(() => {});
    };
  }, []);

  function enterFullscreen() {
    wrapRef.current?.requestFullscreen?.().catch(() => {});
  }
  function exitFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }

  const active = snap.points.length;
  const hint = MODES.find((m) => m.id === mode)?.hint;
  const noTouch = maxTouch === 0;

  return (
    <div className="space-y-4">
      <Panel>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => setMode(m.id)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                mode === m.id ? "border-accent bg-accent-soft text-accent" : "border-line bg-surface hover:bg-surface-2"
              }`}
            >
              {m.label}
            </button>
          ))}
          <div className="ml-auto flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => api.current.clear()}>Clear drawing and grid</Button>
            {fsSupported && <Button variant="secondary" onClick={enterFullscreen}>Full screen</Button>}
          </div>
        </div>
        <p className="mb-3 text-sm text-muted">{hint}</p>

        <div ref={wrapRef} className={`relative ${isFs ? "bg-bg" : ""}`}>
          <canvas
            ref={canvasRef}
            aria-label="Touch test area. Touch or click and drag here."
            role="img"
            className={`bench-grid block w-full touch-none select-none rounded-xl border border-line bg-bg/60 ${isFs ? "h-full rounded-none border-0" : "h-[55vh] min-h-[300px]"}`}
            style={{ WebkitTouchCallout: "none", cursor: "crosshair" }}
          />
          {active === 0 && snap.total === 0 && (
            <p className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-muted">
              Touch the screen with one or more fingers. On a computer, hold the mouse button and drag.
            </p>
          )}
          {isFs && (
            <>
              <div className="absolute right-3 top-3 flex gap-2">
                <Button variant="secondary" onClick={() => api.current.clear()}>Clear</Button>
                <Button variant="secondary" onClick={exitFullscreen}>Exit full screen</Button>
              </div>
              <p className="pointer-events-none absolute bottom-3 left-3 rounded-lg border border-line bg-surface/90 px-3 py-1.5 font-mono text-xs tabular">
                {active} down · max {snap.max}{mode === "grid" ? ` · cells ${snap.touched}/${snap.cells}` : ""}
              </p>
            </>
          )}
        </div>
        <p className="mt-2 text-xs text-muted">
          The box blocks scrolling and pinch-zoom while your finger is on it, so drag outside it to scroll the page. Resizing, rotating or going full screen restarts the grid.
          In full screen the buttons sit in the top-right corner, so test that corner without full screen too.
        </p>
      </Panel>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Touching now" value={active} />
            <Stat label="Most at once" value={snap.max} sub={maxTouch > 0 ? `device reports up to ${maxTouch}` : undefined} />
            <Stat label="Touches this session" value={snap.total} />
            <Stat label="Cancelled by system" value={snap.cancels} sub="pointercancel events" />
            {mode === "grid" && <Stat label="Grid cells touched" value={`${snap.touched} / ${snap.cells}`} />}
            <Stat label="Last input type" value={snap.lastType || "—"} mono={false} />
          </div>
          {maxTouch > 0 && (
            <div>
              <div className="mb-1 flex justify-between text-xs text-muted">
                <span>Simultaneous points reached</span>
                <span className="font-mono tabular">{snap.max} of {maxTouch}</span>
              </div>
              <Meter value={snap.max} max={maxTouch} tone={snap.max >= maxTouch ? "ok" : "accent"} />
            </div>
          )}
          {mode === "grid" && snap.cells > 0 && (
            <div>
              <div className="mb-1 flex justify-between text-xs text-muted">
                <span>Screen covered</span>
                <span className="font-mono tabular">{Math.round((snap.touched / snap.cells) * 100)}%</span>
              </div>
              <Meter value={snap.touched} max={snap.cells} tone={snap.touched === snap.cells ? "ok" : "accent"} />
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => api.current.resetCounters()}>Reset counters</Button>
          </div>
          {noTouch && (
            <Note>
              Your browser reports no touch screen (<code>maxTouchPoints</code>{" "}is 0), so only mouse input works here: one point at a time while the button is held. Open this page on a
              phone, tablet or touch laptop for multi-touch.
            </Note>
          )}
        </div>

        <Panel title="Points on screen">
          {active === 0 ? (
            <p className="text-sm text-muted">Nothing touching right now.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-muted">
                  <tr>
                    <th className="pb-1 font-medium">Id</th>
                    <th className="pb-1 font-medium">Type</th>
                    <th className="pb-1 font-medium">Position</th>
                    <th className="pb-1 font-medium">Pressure</th>
                    <th className="pb-1 font-medium">Contact size</th>
                  </tr>
                </thead>
                <tbody className="font-mono tabular">
                  {snap.points.map((p) => (
                    <tr key={p.id} className="border-t border-line">
                      <td className="py-1.5 pr-2">#{p.id}</td>
                      <td className="pr-2 font-sans">{p.type}</td>
                      <td className="pr-2">{Math.round(p.x)}, {Math.round(p.y)}</td>
                      <td className="pr-2">{p.pressure.toFixed(2)}</td>
                      <td>{p.w > 1 || p.h > 1 ? `${p.w.toFixed(0)} × ${p.h.toFixed(0)} px` : "not reported"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <dl className="mt-3 space-y-1 text-xs text-muted">
            <div>
              Pressure: {snap.total === 0 ? "touch to find out" : snap.pressureVaries ? "varies with how hard you press, so this screen or pen reports pressure." : "the same value every time, so this screen doesn't report pressure (a fixed 0.5 is the browser's default)."}
            </div>
            <div>
              Contact size: {snap.total === 0 ? "touch to find out" : snap.sizeReported ? "reported by this device." : "not reported (the browser gives 1 × 1)."}
            </div>
          </dl>
        </Panel>
      </div>

      <Note>
        <strong>Palm rejection:</strong>{" "}if resting your hand adds extra points, or lines jump when your palm touches, that is your device passing palm contact through. Most devices
        filter palms in software, and some only when a pen is nearby. The browser only sees what the operating system forwards, so a palm it rejected never shows up here.
        Cancelled touches in the counter are often the system taking over a gesture or rejecting a contact.
      </Note>
    </div>
  );
}
