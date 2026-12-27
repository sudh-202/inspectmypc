"use client";

import { useState } from "react";
import Link from "@/components/Link";
import { computeScores, scoreLabel, useDevice } from "@/lib/useDevice";

/** Same weights as computeScores in lib/useDevice.ts. */
const USES = [
  { key: "gaming", name: "Gaming", w: { gpu: 55, ram: 25, cpu: 20 } },
  { key: "developer", name: "Developer", w: { gpu: 10, ram: 45, cpu: 45 } },
  { key: "productivity", name: "Office work", w: { gpu: 10, ram: 45, cpu: 45 } },
  { key: "performance", name: "All-round", w: { gpu: 25, ram: 35, cpu: 40 } },
] as const;

const PARTS = [
  { key: "gpu", name: "Graphics", how: "Four times the compute adds 25 points", fill: "bg-signal text-signal-ink" },
  { key: "ram", name: "Memory", how: "8 GB or more is the top value, at 85", fill: "bg-ink text-bg" },
  { key: "cpu", name: "CPU threads", how: "4 threads is 50, 16 threads is 94", fill: "bg-muted text-bg" },
] as const;

const SAMPLE = { gpu: 62, ram: 85, cpu: 83 };

/**
 * A score drawn as what it is, a weighted average: each part is a column as wide as its weight and as tall as its own
 * score, and the line is the result. Uses the visitor's own readings, or an example when the browser hides one.
 */
export default function ScoreMosaic() {
  const d = useDevice();
  const [use, setUse] = useState(0);
  const s = d ? computeScores(d) : null;
  const own = !!s && s.cpu != null && s.ram != null && s.gpu != null;
  const v = own ? { gpu: s.gpu!, ram: s.ram!, cpu: s.cpu! } : SAMPLE;
  const u = USES[use];
  const total = Math.round((v.gpu * u.w.gpu + v.ram * u.w.ram + v.cpu * u.w.cpu) / 100);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <h2 className="text-3xl sm:text-4xl">How to read the device scores</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Three readings make one score. A wider column counts for more, a taller one did better. Pick a use and watch the weights move.
        </p>
        <div role="group" aria-label="Score for" className="mt-6 flex flex-wrap gap-2">
          {USES.map((x, i) => (
            <button key={x.key} type="button" aria-pressed={i === use} onClick={() => setUse(i)} className={`rounded-xl px-4 py-2.5 text-sm font-bold ${i === use ? "bg-ink text-bg" : "border border-line hover:border-ink"}`}>{x.name}</button>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted">
          It is a quick sanity check, not a benchmark: a 35 for gaming on a thin laptop is expected. For measured numbers, the{" "}
          <Link href="/check-my-pc-performance/" className="text-accent underline underline-offset-4">performance test</Link>{" "}runs real CPU and GPU work for about 20 seconds.
        </p>
      </div>

      <figure className="min-w-0">
        <div className="flex items-end justify-between gap-4">
          <p className="font-display text-lg font-bold">{own ? "This device" : "An example PC"}, {u.name.toLowerCase()}</p>
          <p className="font-display text-6xl font-extrabold leading-none tabular sm:text-7xl" aria-live="polite">{total}<span className="ml-2 text-lg font-bold text-muted">{scoreLabel(total)}</span></p>
        </div>
        <div className="relative mt-5 h-64 border-b-2 border-ink sm:h-80">
          {[25, 50, 75, 100].map((n) => (
            <div key={n} className="absolute inset-x-0 border-t border-line" style={{ bottom: `${n}%` }}><span className="absolute right-0 top-0.5 text-xs text-muted">{n}</span></div>
          ))}
          <div className="absolute inset-0 flex items-end gap-1 pr-7">
            {PARTS.map((p) => (
              <div key={p.key} className={`relative min-w-0 rounded-t-md transition-[width,height] duration-500 ease-out ${p.fill}`} style={{ width: `${u.w[p.key]}%`, height: `${v[p.key]}%` }}>
                <span className="absolute inset-x-0 bottom-3 text-center font-display text-xl font-extrabold leading-none sm:text-3xl">{v[p.key]}</span>
              </div>
            ))}
          </div>
          <div className="absolute left-0 right-7 border-t-[3px] border-dashed border-bad transition-[bottom] duration-500 ease-out" style={{ bottom: `${total}%` }} aria-hidden="true" />
        </div>
        <figcaption>
          <ul className="mt-4 grid grid-cols-3 gap-4">
            {PARTS.map((p) => (
              <li key={p.key} className="min-w-0">
                <p className="flex items-center gap-2 font-semibold"><span className={`size-3 shrink-0 rounded-sm ${p.fill}`} aria-hidden="true" />{p.name}</p>
                <p className="mt-0.5 text-sm tabular text-muted">{u.w[p.key]}% of this score</p>
                <p className="mt-1 hidden text-sm text-muted sm:block">{p.how}</p>
              </li>
            ))}
          </ul>
        </figcaption>
      </figure>
    </div>
  );
}
