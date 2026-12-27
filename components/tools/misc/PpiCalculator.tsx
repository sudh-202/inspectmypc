"use client";

import { useMemo, useState } from "react";
import { Panel, Stat, Row, Note, Button } from "@/components/ui";
import { computePpi, pixelsPerDegree, MM_PER_INCH, type PpiResult } from "./ppi-math";

const inputCls = "w-full rounded-lg border border-line bg-bg px-3 py-2 font-mono text-sm tabular outline-none focus:border-accent";

const PRESETS: [number, number][] = [
  [1280, 720], [1366, 768], [1600, 900], [1920, 1080], [1920, 1200], [2560, 1080], [2560, 1440], [2560, 1600],
  [3440, 1440], [3840, 2160], [5120, 1440], [5120, 2880],
];

const COMPARE: { size: number; w: number; h: number; note?: string }[] = [
  { size: 13.3, w: 1366, h: 768, note: "Laptop" },
  { size: 15.6, w: 1920, h: 1080, note: "Laptop" },
  { size: 24, w: 1920, h: 1080 },
  { size: 24, w: 2560, h: 1440 },
  { size: 27, w: 1920, h: 1080 },
  { size: 27, w: 2560, h: 1440 },
  { size: 27, w: 3840, h: 2160 },
  { size: 27, w: 5120, h: 2880 },
  { size: 32, w: 2560, h: 1440 },
  { size: 32, w: 3840, h: 2160 },
  { size: 34, w: 3440, h: 1440, note: "Ultrawide" },
  { size: 49, w: 5120, h: 1440, note: "Super ultrawide" },
];

const toNum = (s: string) => (s.trim() === "" ? NaN : Number(s.replace(",", ".")));
const f1 = (n: number) => (Math.round(n * 10) / 10).toLocaleString("en-US");
const f2 = (n: number) => (Math.round(n * 100) / 100).toLocaleString("en-US");

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-muted">{label}</span>
      {children}
    </label>
  );
}

export function PpiCalculator() {
  const [diag, setDiag] = useState("27");
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [w, setW] = useState("2560");
  const [h, setH] = useState("1440");
  const [dist, setDist] = useState("24");
  const [detected, setDetected] = useState<string | null>(null);

  const diagIn = toNum(diag) / (unit === "cm" ? 2.54 : 1);
  const distIn = toNum(dist) / (unit === "cm" ? 2.54 : 1);
  const r: PpiResult | null = computePpi(diagIn, toNum(w), toNum(h));
  const ppd = r && distIn > 0 ? pixelsPerDegree(r.ppi, distIn) : null;

  function changeUnit(u: "in" | "cm") {
    if (u === unit) return;
    const k = u === "cm" ? 2.54 : 1 / 2.54;
    const conv = (s: string) => { const n = toNum(s); return Number.isFinite(n) ? String(Math.round(n * k * 100) / 100) : s; };
    setDiag(conv(diag));
    setDist(conv(dist));
    setUnit(u);
  }
  function useThisScreen() {
    const dpr = window.devicePixelRatio || 1;
    const pw = Math.round(screen.width * dpr);
    const ph = Math.round(screen.height * dpr);
    setW(String(pw));
    setH(String(ph));
    setDetected(`${pw} × ${ph}, from ${screen.width} × ${screen.height} CSS pixels at a pixel ratio of ${Math.round(dpr * 100) / 100}`);
  }

  const dm = (mm: number) => `${f1(mm)} mm`;
  const retinaCm = r ? r.retinaIn * 2.54 : 0;

  const compare = useMemo(
    () => COMPARE.map((c) => ({ ...c, r: computePpi(c.size, c.w, c.h)! })),
    [],
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Panel title="Your screen">
          <div className="grid grid-cols-2 gap-3">
            <Field label={`Diagonal (${unit === "in" ? "inches" : "cm"})`}>
              <input inputMode="decimal" value={diag} onChange={(e) => setDiag(e.target.value)} className={inputCls} />
            </Field>
            <Field label="Diagonal unit">
              <div role="group" aria-label="Diagonal unit" className="inline-flex w-full rounded-lg border border-line bg-surface p-1">
                {(["in", "cm"] as const).map((u) => (
                  <button key={u} aria-pressed={unit === u} onClick={() => changeUnit(u)}
                    className={`flex-1 rounded-md px-3 py-1 text-sm font-medium ${unit === u ? "bg-accent text-on-accent" : "text-muted hover:text-ink"}`}>
                    {u === "in" ? "Inches" : "cm"}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Width (pixels)">
              <input inputMode="numeric" value={w} onChange={(e) => setW(e.target.value)} className={inputCls} />
            </Field>
            <Field label="Height (pixels)">
              <input inputMode="numeric" value={h} onChange={(e) => setH(e.target.value)} className={inputCls} />
            </Field>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {PRESETS.map(([pw, ph]) => (
              <button key={`${pw}x${ph}`} onClick={() => { setW(String(pw)); setH(String(ph)); }}
                className={`rounded-full border px-2.5 py-1 font-mono text-xs ${Number(w) === pw && Number(h) === ph ? "border-accent bg-accent-soft text-accent" : "border-line bg-surface hover:bg-surface-2"}`}>
                {pw}×{ph}
              </button>
            ))}
          </div>
          <div className="mt-4">
            <Button variant="secondary" onClick={useThisScreen}>Use this screen&apos;s resolution</Button>
            {detected && <p className="mt-2 text-xs text-muted">Filled in {detected}.</p>}
          </div>
          <div className="mt-4">
            <Note>
              <strong>The browser can&apos;t measure your screen&apos;s physical size.</strong>{" "}It only knows pixels. A CSS inch is a fixed reference unit, not a real one, and the monitor&apos;s true dimensions aren&apos;t shared with web pages. Measure the diagonal of the visible area with a tape measure, or take it from the spec sheet, and type it in. Browser zoom and OS scaling change the detected pixel ratio, so reset zoom first.
            </Note>
          </div>
        </Panel>

        <Panel title="Results">
          {!r ? (
            <Note tone="warn">Enter a diagonal and a resolution above zero.</Note>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Stat label="Pixel density" value={`${f1(r.ppi)} PPI`} />
                <Stat label="Pixel pitch" value={`${(Math.round(r.pitchMm * 1000) / 1000).toFixed(3)} mm`} />
                <Stat label="Megapixels" value={`${f2(r.megapixels)} MP`} />
                <Stat label="Aspect ratio" value={`${r.ratio.w}:${r.ratio.h}`} sub={r.ratioLabel ? `Sold as ${r.ratioLabel}` : "Not a standard ratio"} />
                <Stat label="Width × height" value={`${dm(r.widthMm)} × ${dm(r.heightMm)}`} />
                <Stat label="In inches" value={`${f2(r.widthIn)} × ${f2(r.heightIn)}`} />
              </div>
              <div className="mt-5 rounded-lg border border-line bg-bg/60 p-4">
                <p className="text-sm font-medium">Retina distance estimate</p>
                <p className="mt-1 font-mono text-2xl font-semibold tabular">{f1(r.retinaIn)} in <span className="text-base text-muted">({Math.round(retinaCm)} cm)</span></p>
                <p className="mt-2 text-sm text-muted">
                  Sit farther than this and a single pixel looks smaller than one arcminute (1/60 of a degree), the usual 20/20 limit of the eye. Closer, a sharp eye can pick out individual pixels.
                </p>
                <p className="mt-2 font-mono text-xs text-muted">distance = pixel pitch ÷ (2 × tan(0.5 arcminute))</p>
                <div className="mt-3 flex flex-wrap items-end gap-3">
                  <label className="block text-sm">
                    <span className="mb-1 block text-muted">Your viewing distance ({unit === "in" ? "inches" : "cm"})</span>
                    <input inputMode="decimal" value={dist} onChange={(e) => setDist(e.target.value)} className={`${inputCls} w-32`} />
                  </label>
                  {ppd != null && (
                    <p className="pb-2 text-sm">
                      <span className="font-mono font-semibold tabular">{f1(ppd)}</span> pixels per degree
                      <span className="text-muted"> (60 or more is past the 20/20 limit)</span>
                    </p>
                  )}
                </div>
                <p className="mt-3 text-xs text-muted">Assumption: one arcminute is the standard definition of 20/20 vision. It&apos;s an average, not a guarantee. Many people resolve finer detail on high-contrast text, and some see less.</p>
              </div>
            </>
          )}
        </Panel>
      </div>

      <Panel title="Common monitor sizes compared">
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[40rem] text-sm">
            <thead>
              <tr className="bg-surface-2 text-left text-xs text-muted">
                <th className="px-3 py-2 font-medium">Screen</th>
                <th className="px-3 py-2 font-medium">Resolution</th>
                <th className="px-3 py-2 font-medium">PPI</th>
                <th className="px-3 py-2 font-medium">Pixel pitch</th>
                <th className="px-3 py-2 font-medium">Size (mm)</th>
                <th className="px-3 py-2 font-medium">Retina distance</th>
              </tr>
            </thead>
            <tbody>
              {r && (
                <tr className="border-t border-line bg-accent-soft font-medium">
                  <td className="px-3 py-2">Yours: {f1(r.diagonalIn)}&quot;</td>
                  <td className="px-3 py-2 font-mono tabular">{Number(w)} × {Number(h)}</td>
                  <td className="px-3 py-2 font-mono tabular">{f1(r.ppi)}</td>
                  <td className="px-3 py-2 font-mono tabular">{r.pitchMm.toFixed(3)} mm</td>
                  <td className="px-3 py-2 font-mono tabular">{Math.round(r.widthMm)} × {Math.round(r.heightMm)}</td>
                  <td className="px-3 py-2 font-mono tabular">{Math.round(r.retinaIn * MM_PER_INCH / 10)} cm</td>
                </tr>
              )}
              {compare.map((c) => (
                <tr key={`${c.size}-${c.w}`} className="border-t border-line">
                  <td className="px-3 py-2">{c.size}&quot;{c.note ? <span className="text-muted"> · {c.note}</span> : null}</td>
                  <td className="px-3 py-2 font-mono tabular">{c.w} × {c.h}</td>
                  <td className="px-3 py-2 font-mono tabular">{f1(c.r.ppi)}</td>
                  <td className="px-3 py-2 font-mono tabular">{c.r.pitchMm.toFixed(3)} mm</td>
                  <td className="px-3 py-2 font-mono tabular">{Math.round(c.r.widthMm)} × {Math.round(c.r.heightMm)}</td>
                  <td className="px-3 py-2 font-mono tabular">{Math.round((c.r.retinaIn * MM_PER_INCH) / 10)} cm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">Computed from the formulas above for a flat 16:9, 16:10 or ultrawide panel using the nominal diagonal. Real panels differ slightly from their advertised size.</p>
      </Panel>
      <Panel title="How the numbers are worked out">
        <dl>
          <Row label="PPI" value="diagonal in pixels ÷ diagonal in inches" />
          <Row label="Diagonal in pixels" value="√(width² + height²)" />
          <Row label="Pixel pitch" value="25.4 mm ÷ PPI" />
          <Row label="Physical width" value="diagonal × width ÷ diagonal in pixels" />
        </dl>
      </Panel>
    </div>
  );
}
