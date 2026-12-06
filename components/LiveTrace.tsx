"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A live frame-time trace of this display, drawn like an oscilloscope strip.
 * It is real data (requestAnimationFrame intervals), not decoration, and it
 * stops when the tab is hidden or the visitor prefers reduced motion.
 */
export default function LiveTrace({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [hz, setHz] = useState<number | null>(null);
  const [ms, setMs] = useState<number | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = 180;
    const samples: number[] = [];
    let raf = 0;
    let last = 0;
    let lastLabel = 0;

    const draw = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (samples.length < 2) return;
      const sorted = [...samples].sort((a, b) => a - b);
      const med = sorted[Math.floor(sorted.length / 2)];
      const top = Math.max(med * 2.2, 10);
      const css = getComputedStyle(canvas);
      ctx.strokeStyle = css.getPropertyValue("--line");
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      const yMed = h - (med / top) * h;
      ctx.beginPath(); ctx.moveTo(0, yMed); ctx.lineTo(w, yMed); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = css.getPropertyValue("--accent");
      ctx.lineWidth = 1.5;
      ctx.lineJoin = "round";
      ctx.beginPath();
      samples.forEach((s, i) => {
        const x = (i / (N - 1)) * w;
        const y = h - Math.min(1, s / top) * (h - 2) - 1;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      return med;
    };

    const tick = (t: number) => {
      if (last) {
        const d = t - last;
        if (d < 250) {
          samples.push(d);
          if (samples.length > N) samples.shift();
        }
      }
      last = t;
      const med = draw();
      if (med && t - lastLabel > 500) {
        lastLabel = t;
        setMs(med);
        setHz(1000 / med);
      }
      if (!reduce || samples.length < 90) raf = requestAnimationFrame(tick);
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-4 text-xs text-muted">
        <span>Frame time on this display, live</span>
        <span className="font-mono tabular text-ink">
          {hz ? `${Math.round(hz)} Hz` : "measuring"}{ms ? ` / ${ms.toFixed(1)} ms` : ""}
        </span>
      </div>
      <canvas ref={ref} className="bench-grid mt-2 h-16 w-full rounded-md border border-line" aria-hidden="true" />
    </div>
  );
}
