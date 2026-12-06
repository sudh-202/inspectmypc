"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Badge, Button, Panel } from "@/components/ui";
import { clearHistory } from "@/lib/bench/store";
import { copyText, fmt } from "@/lib/bench/util";
import type { WakeState } from "@/lib/bench/cpuStress";

/**
 * A score to draw next to the visitor's own. Scores must be on the same scale
 * as the tool they are passed to (this site's own points), from a real source.
 */
export interface RefScore {
  label: string;
  score: number;
}

/* ---------- Line chart on a canvas ---------- */

export interface ChartSeries {
  values: ArrayLike<number>;
  /** CSS variable to draw with. */
  color?: "accent" | "muted" | "warn" | "ok";
}

function cssVar(el: Element, name: string): string {
  return getComputedStyle(el).getPropertyValue(name).trim() || "#888";
}

/** Average `values` into at most `n` buckets so long runs still draw quickly. */
function bucket(values: ArrayLike<number>, n: number): number[] {
  const len = values.length;
  if (len <= n) return Array.from(values);
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const from = Math.floor((i * len) / n);
    const to = Math.max(from + 1, Math.floor(((i + 1) * len) / n));
    let s = 0;
    for (let k = from; k < to; k++) s += values[k];
    out.push(s / (to - from));
  }
  return out;
}

export function LineChart({
  series, label, formatY = (v) => fmt(v), yMax, refLine, className = "h-40",
}: {
  series: ChartSeries[];
  /** Read by screen readers; the numbers are also shown as text elsewhere. */
  label: string;
  formatY?: (v: number) => string;
  /** Fixed top of the scale; otherwise 1.15 × the largest value. */
  yMax?: number;
  /** A dashed horizontal marker, e.g. the baseline. */
  refLine?: { value: number; label: string } | null;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const hasData = series.some((s) => s.values.length > 0);
      let top = yMax ?? 0;
      if (yMax == null) {
        for (const s of series) for (let i = 0; i < s.values.length; i++) if (s.values[i] > top) top = s.values[i];
        if (refLine && refLine.value > top) top = refLine.value;
        top *= 1.15;
      }
      if (!(top > 0)) top = 1;
      const padL = 4, padR = 4, padT = 6, padB = 6;
      const y = (v: number) => padT + (1 - Math.max(0, Math.min(1, v / top))) * (h - padT - padB);
      ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textBaseline = "middle";
      ctx.lineWidth = 1;
      ctx.strokeStyle = cssVar(canvas, "--line");
      ctx.fillStyle = cssVar(canvas, "--muted");
      for (const f of [0.5, 1]) {
        const v = (top / 1.15) * f;
        ctx.beginPath();
        ctx.moveTo(0, y(v));
        ctx.lineTo(w, y(v));
        ctx.stroke();
        if (hasData) ctx.fillText(formatY(v), padL + 2, y(v) - 7);
      }
      if (hasData && refLine && refLine.value > 0) {
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = cssVar(canvas, "--muted");
        ctx.beginPath();
        ctx.moveTo(0, y(refLine.value));
        ctx.lineTo(w, y(refLine.value));
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.textAlign = "right";
        ctx.fillText(refLine.label, w - padR - 2, y(refLine.value) - 7);
        ctx.textAlign = "left";
      }
      for (const s of series) {
        const pts = bucket(s.values, Math.max(2, Math.floor(w - padL - padR)));
        if (!pts.length) continue;
        ctx.strokeStyle = cssVar(canvas, "--" + (s.color ?? "accent"));
        ctx.lineWidth = 1.5;
        ctx.lineJoin = "round";
        ctx.beginPath();
        const span = Math.max(1, pts.length - 1);
        pts.forEach((v, i) => {
          const x = padL + (i / span) * (w - padL - padR);
          if (i === 0) ctx.moveTo(x, y(v));
          else ctx.lineTo(x, y(v));
        });
        if (pts.length === 1) ctx.lineTo(w - padR, y(pts[0]));
        ctx.stroke();
      }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", draw);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", draw);
    };
  }, [series, yMax, refLine, formatY]);
  return <canvas ref={ref} role="img" aria-label={label} className={`bench-grid block w-full rounded-lg border border-line ${className}`} />;
}

/* ---------- Horizontal comparison bars ---------- */

export function ScoreBars({ items, unit = "", digits = 0 }: { items: { label: ReactNode; value: number; highlight?: boolean; key: string }[]; unit?: string; digits?: number }) {
  const max = Math.max(1e-9, ...items.map((i) => i.value));
  return (
    <ul className="space-y-2">
      {items.map((it) => (
        <li key={it.key} className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)_auto] items-center gap-3 text-sm sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto]">
          <span className={`truncate ${it.highlight ? "font-medium" : "text-muted"}`}>{it.label}</span>
          <span className="h-2.5 overflow-hidden rounded-full bg-surface-2">
            <span className={`block h-full rounded-full ${it.highlight ? "bg-accent" : "bg-muted/50"}`} style={{ width: `${Math.max(1, (it.value / max) * 100)}%` }} />
          </span>
          <span className="font-mono tabular">{fmt(it.value, digits)}{unit}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Small controls ---------- */

export function SelectField<T extends string>({
  label, value, onChange, options, disabled,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; disabled?: boolean }[];
  disabled?: boolean;
}) {
  return (
    <label className="block min-w-0 text-sm">
      <span className="mb-1 block text-xs text-muted">{label}</span>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full min-w-0 rounded-lg border border-line bg-surface px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}

export function CopyButton({ getText, children = "Copy result" }: { getText: () => string; children?: ReactNode }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  return (
    <Button
      variant="secondary"
      onClick={() => {
        void copyText(getText()).then((ok) => {
          setState(ok ? "ok" : "fail");
          window.setTimeout(() => setState("idle"), 2000);
        });
      }}
    >
      <span aria-live="polite">{state === "ok" ? "Copied" : state === "fail" ? "Copy failed" : children}</span>
    </Button>
  );
}

export function WakeBadge({ wake }: { wake: WakeState }) {
  if (wake === "on") return <Badge tone="ok">Screen kept awake</Badge>;
  if (wake === "unsupported") return <Badge>Wake lock not supported: keep the screen on yourself</Badge>;
  return <Badge>Screen wake lock off</Badge>;
}

/* ---------- Saved runs ---------- */

export function HistoryPanel<T extends { date: string }>({
  title = "Your previous runs (this browser only)", storageKey, rows, columns, actions,
}: {
  title?: string;
  storageKey: string;
  rows: T[];
  columns: { head: string; cell: (row: T) => ReactNode }[];
  actions?: ReactNode;
}) {
  if (!rows.length) return null;
  return (
    <Panel
      title={title}
      actions={
        <div className="flex flex-wrap items-center justify-end gap-2">
          {actions}
          <Button variant="secondary" onClick={() => clearHistory(storageKey)}>Clear</Button>
        </div>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-muted">
            <tr>
              <th className="py-1.5 pr-4 font-medium">Date</th>
              {columns.map((c) => (
                <th key={c.head} className="pr-4 font-medium last:pr-0">{c.head}</th>
              ))}
            </tr>
          </thead>
          <tbody className="font-mono tabular">
            {rows.map((r) => (
              <tr key={r.date} className="border-t border-line">
                <td className="whitespace-nowrap py-1.5 pr-4">{new Date(r.date).toLocaleString()}</td>
                {columns.map((c) => (
                  <td key={c.head} className="pr-4 last:pr-0">{c.cell(r)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/** Run progress: a status line for screen readers plus the bar. */
export function RunStatus({ step, progress }: { step: string | null; progress: number }) {
  return (
    <div className="mt-3">
      <p className="mb-2 text-sm text-muted" role="status" aria-live="polite">{step ? `Running: ${step}` : "Running"}</p>
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
        <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${Math.max(0, Math.min(100, progress))}%` }} />
      </div>
    </div>
  );
}

const noopSubscribe = () => () => {};

/** True in browsers that expose navigator.gpu. False on the server and until hydrated. */
export function useHasWebGPU(): boolean {
  return useSyncExternalStore(noopSubscribe, () => typeof navigator !== "undefined" && "gpu" in navigator, () => false);
}

/** The 16:9 frame the GPU tools render into. The canvas is created by the test and placed in `mountRef`. */
export function RenderStage({ mountRef, idleText }: { mountRef: React.RefObject<HTMLDivElement | null>; idleText: string }) {
  return (
    <div className="bench-grid relative aspect-video w-full overflow-hidden rounded-lg border border-line bg-surface-2">
      <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-muted">{idleText}</p>
      <div ref={mountRef} className="absolute inset-0" />
    </div>
  );
}
