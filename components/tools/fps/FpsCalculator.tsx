"use client";

import { useId, useMemo, useState } from "react";
import { Panel, Stat, Button, Note, Badge } from "@/components/ui";
import { useRefreshInterval } from "@/components/tools/latency/useRefreshInterval";
import {
  BOUND_ASSUMPTIONS, DLSS, FRAME_TARGETS, FSR, RESOLUTIONS, UPSCALER_SOURCES, XESS_NEW, XESS_OLD,
  analyzeFrames, budgetShare, downsampleMax, fmtFps, fmtMs, fmtPct, fpsToMs, msToFps, nearestStandardHz,
  parseFrameData, parseNumber, pixelCount, pixelRatio, pixelSaving, predictFpsRange, renderResolution,
  renderedPixelShare, slowestSideFps, STUTTER_FACTOR,
  type FrameAnalysis, type Resolution, type SampleUnit, type UpscalerFamily,
} from "@/lib/fps";

type TabId = "converter" | "predictor" | "upscaler" | "analyzer";

const TABS: { id: TabId; label: string }[] = [
  { id: "converter", label: "Frame time" },
  { id: "predictor", label: "Settings predictor" },
  { id: "upscaler", label: "Upscaler resolution" },
  { id: "analyzer", label: "Frame-time analyzer" },
];

const INPUT = "w-full min-w-0 rounded-lg border border-line bg-surface px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50";

export default function FpsCalculator() {
  const [tab, setTab] = useState<TabId>("converter");
  const [fpsText, setFpsText] = useState("144");
  const refresh = useRefreshInterval();
  const uid = useId();

  function onTabKey(e: React.KeyboardEvent) {
    const i = TABS.findIndex((t) => t.id === tab);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setTab(TABS[next].id);
    document.getElementById(`${uid}-tab-${TABS[next].id}`)?.focus();
  }

  return (
    <div className="space-y-4">
      <RefreshLine
        refreshMs={refresh}
        onUse={(fps) => {
          setFpsText(String(fps));
          setTab("converter");
        }}
      />

      <div role="tablist" aria-label="FPS calculator sections" onKeyDown={onTabKey} className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            id={`${uid}-tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            aria-controls={`${uid}-panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              tab === t.id ? "border-accent bg-accent-soft text-accent" : "border-line bg-surface hover:bg-surface-2"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Every panel stays mounted so typed values survive switching tabs. */}
      <div role="tabpanel" id={`${uid}-panel-converter`} aria-labelledby={`${uid}-tab-converter`} hidden={tab !== "converter"}>
        <Converter fpsText={fpsText} setFpsText={setFpsText} />
      </div>
      <div role="tabpanel" id={`${uid}-panel-predictor`} aria-labelledby={`${uid}-tab-predictor`} hidden={tab !== "predictor"}>
        <Predictor />
      </div>
      <div role="tabpanel" id={`${uid}-panel-upscaler`} aria-labelledby={`${uid}-tab-upscaler`} hidden={tab !== "upscaler"}>
        <Upscalers />
      </div>
      <div role="tabpanel" id={`${uid}-panel-analyzer`} aria-labelledby={`${uid}-tab-analyzer`} hidden={tab !== "analyzer"}>
        <Analyzer />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={htmlFor} className="mb-1 block text-xs font-medium text-muted">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

function NumberInput({ id, value, onChange, placeholder, label, hint }: { id: string; value: string; onChange: (v: string) => void; placeholder?: string; label: string; hint?: string }) {
  return (
    <Field label={label} htmlFor={id} hint={hint}>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`${INPUT} font-mono tabular`}
      />
    </Field>
  );
}

const CUSTOM = "custom";
interface ResState { preset: string; w: string; h: string }

function resolveRes(s: ResState): Resolution | null {
  if (s.preset !== CUSTOM) {
    const p = RESOLUTIONS.find((r) => r.id === s.preset);
    return p ? { w: p.w, h: p.h } : null;
  }
  const w = parseNumber(s.w);
  const h = parseNumber(s.h);
  if (!(w >= 64 && h >= 64 && w <= 32768 && h <= 32768)) return null;
  return { w: Math.round(w), h: Math.round(h) };
}

function ResolutionPicker({ label, value, onChange }: { label: string; value: ResState; onChange: (v: ResState) => void }) {
  const id = useId();
  return (
    <div className="min-w-0 space-y-2">
      <Field label={label} htmlFor={`${id}-preset`}>
        <select id={`${id}-preset`} value={value.preset} onChange={(e) => onChange({ ...value, preset: e.target.value })} className={INPUT}>
          {RESOLUTIONS.map((r) => (
            <option key={r.id} value={r.id}>{r.label}</option>
          ))}
          <option value={CUSTOM}>Custom…</option>
        </select>
      </Field>
      {value.preset === CUSTOM && (
        <div className="grid grid-cols-2 gap-2">
          <NumberInput id={`${id}-w`} label="Width (px)" value={value.w} onChange={(w) => onChange({ ...value, w })} placeholder="3840" />
          <NumberInput id={`${id}-h`} label="Height (px)" value={value.h} onChange={(h) => onChange({ ...value, h })} placeholder="2160" />
        </div>
      )}
    </div>
  );
}

function Th({ children, right }: { children: React.ReactNode; right?: boolean }) {
  return <th scope="col" className={`px-3 py-2 text-xs font-medium text-muted ${right ? "text-right" : "text-left"}`}>{children}</th>;
}
function Td({ children, right, strong }: { children: React.ReactNode; right?: boolean; strong?: boolean }) {
  return <td className={`px-3 py-2 font-mono tabular ${right ? "text-right" : "text-left"} ${strong ? "font-semibold" : ""}`}>{children}</td>;
}

/* ------------------------------------------------------------------ */
/* Display refresh line                                                */
/* ------------------------------------------------------------------ */

function RefreshLine({ refreshMs, onUse }: { refreshMs: number | null; onUse: (fps: number) => void }) {
  if (refreshMs === null) {
    return <Note>Measuring your display refresh rate with a few seconds of animation frames…</Note>;
  }
  const hz = msToFps(refreshMs);
  const named = nearestStandardHz(hz);
  const shown = named ?? Math.round(hz);
  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 text-sm leading-relaxed">
          Your display is refreshing at about <strong className="font-mono tabular">{fmtFps(hz)} Hz</strong>
          {named ? <> (a {named} Hz mode)</> : null}, so one refresh is{" "}
          <strong className="font-mono tabular">{fmtMs(refreshMs)} ms</strong>. To show a new frame on every refresh, the CPU and GPU together must
          finish each frame inside that budget. This is measured in this browser on this screen; another monitor or a browser cap can read differently.
        </p>
        <Button variant="secondary" onClick={() => onUse(shown)}>Use {shown} FPS below</Button>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Frame time and FPS converter + budget table                      */
/* ------------------------------------------------------------------ */

function Converter({ fpsText, setFpsText }: { fpsText: string; setFpsText: (v: string) => void }) {
  const id = useId();
  const [msText, setMsText] = useState("16.67");
  const [gpuText, setGpuText] = useState("");
  const [cpuText, setCpuText] = useState("");

  const fps = parseNumber(fpsText);
  const ms = parseNumber(msText);
  const gpu = parseNumber(gpuText);
  const cpu = parseNumber(cpuText);
  const haveGpu = Number.isFinite(gpu) && gpu >= 0;
  const haveCpu = Number.isFinite(cpu) && cpu >= 0;
  const cap = slowestSideFps(haveGpu ? gpu : NaN, haveCpu ? cpu : NaN);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="FPS to frame time">
          <NumberInput id={`${id}-fps`} label="Frames per second" value={fpsText} onChange={setFpsText} placeholder="144" />
          <div className="mt-3">
            <Stat label="Time per frame" value={Number.isFinite(fpsToMs(fps)) ? `${fmtMs(fpsToMs(fps))} ms` : "Enter a number above 0"} sub="1000 ÷ FPS" />
          </div>
        </Panel>
        <Panel title="Frame time to FPS">
          <NumberInput id={`${id}-ms`} label="Milliseconds per frame" value={msText} onChange={setMsText} placeholder="16.67" />
          <div className="mt-3">
            <Stat label="Frames per second" value={Number.isFinite(msToFps(ms)) ? `${fmtFps(msToFps(ms))} FPS` : "Enter a number above 0"} sub="1000 ÷ ms" />
          </div>
        </Panel>
      </div>

      <Panel title="Frame budget table">
        <p className="mb-3 text-sm text-muted">
          Each target FPS gives a fixed time per frame. Enter how long your GPU and CPU take per frame (from a profiler or an in-game overlay) to see
          what share of each budget they use. Leave a box empty to skip it.
        </p>
        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          <NumberInput id={`${id}-gpu`} label="GPU time per frame (ms), optional" value={gpuText} onChange={setGpuText} placeholder="e.g. 5.2" />
          <NumberInput id={`${id}-cpu`} label="CPU time per frame (ms), optional" value={cpuText} onChange={setCpuText} placeholder="e.g. 3.8" />
        </div>
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[30rem] text-sm">
            <thead className="bg-surface-2">
              <tr>
                <Th>Target</Th>
                <Th right>Budget per frame</Th>
                <Th right>GPU share</Th>
                <Th right>CPU share</Th>
                <Th right>Fits?</Th>
              </tr>
            </thead>
            <tbody>
              {FRAME_TARGETS.map((t) => {
                const g = haveGpu ? budgetShare(gpu, t) : NaN;
                const c = haveCpu ? budgetShare(cpu, t) : NaN;
                const shares = [g, c].filter((x) => Number.isFinite(x));
                const over = shares.some((x) => x > 1);
                return (
                  <tr key={t} className="border-t border-line">
                    <Td strong>{t} FPS</Td>
                    <Td right>{fmtMs(fpsToMs(t))} ms</Td>
                    <Td right>{fmtPct(g)}</Td>
                    <Td right>{fmtPct(c)}</Td>
                    <td className="px-3 py-2 text-right">
                      {shares.length ? <Badge tone={over ? "bad" : "ok"}>{over ? "Over budget" : "Within budget"}</Badge> : <span className="text-muted">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {Number.isFinite(cap) && (
          <div className="mt-4 max-w-sm">
            <Stat
              label="Slower side sets the pace"
              value={`about ${fmtFps(cap)} FPS`}
              sub="If CPU and GPU work overlap, the frame rate can't exceed 1000 ÷ the slower time. Real engines add other waits, so treat this as a ceiling."
            />
          </div>
        )}
      </Panel>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Settings predictor                                               */
/* ------------------------------------------------------------------ */

function Predictor() {
  const id = useId();
  const [fpsText, setFpsText] = useState("");
  const [a, setA] = useState<ResState>({ preset: "1080p", w: "", h: "" });
  const [b, setB] = useState<ResState>({ preset: "1440p", w: "", h: "" });
  const [assume, setAssume] = useState(BOUND_ASSUMPTIONS[0].id);

  const fps = parseNumber(fpsText);
  const ra = resolveRes(a);
  const rb = resolveRes(b);
  const bound = BOUND_ASSUMPTIONS.find((x) => x.id === assume) ?? BOUND_ASSUMPTIONS[0];
  const ok = Number.isFinite(fps) && fps > 0 && ra && rb;
  const ratio = ra && rb ? pixelRatio(ra, rb) : NaN;
  const range = ok ? predictFpsRange(fps, ratio, bound.low, bound.high) : null;
  const same = ra && rb && ra.w === rb.w && ra.h === rb.h;

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
      <Panel title="Your measurement">
        <div className="space-y-4">
          <NumberInput id={`${id}-fps`} label="FPS you measured in your game" value={fpsText} onChange={setFpsText} placeholder="e.g. 90" hint="Use an average from the in-game benchmark or an overlay, with the same settings you want to compare." />
          <ResolutionPicker label="Measured at" value={a} onChange={setA} />
          <ResolutionPicker label="Estimate for" value={b} onChange={setB} />
          <Field label="How GPU-bound is that scene?" htmlFor={`${id}-assume`} hint="Your assumption, not something this page can know. If unsure, leave the widest range.">
            <select id={`${id}-assume`} value={assume} onChange={(e) => setAssume(e.target.value)} className={INPUT}>
              {BOUND_ASSUMPTIONS.map((x) => (
                <option key={x.id} value={x.id}>{x.label}</option>
              ))}
            </select>
          </Field>
        </div>
      </Panel>

      <div className="space-y-4">
        <Panel
          title="Estimated range"
          actions={<Badge tone="warn">Estimate, not a measurement</Badge>}
        >
          {range && ra && rb ? (
            <div className="space-y-4">
              <div>
                <p className="font-mono text-3xl font-semibold tabular">
                  {same ? fmtFps(fps) : `${fmtFps(range.low)} to ${fmtFps(range.high)}`}
                  <span className="ml-2 text-base font-medium text-muted">FPS</span>
                </p>
                <p className="mt-1 text-sm text-muted">
                  {same
                    ? "Same resolution on both sides, so nothing changes."
                    : `That is ${fmtMs(fpsToMs(range.high))} to ${fmtMs(fpsToMs(range.low))} ms per frame at ${rb.w} × ${rb.h}.`}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <Stat label="Pixels at start" value={`${(pixelCount(ra) / 1e6).toFixed(2)} MP`} sub={`${ra.w} × ${ra.h}`} />
                <Stat label="Pixels at target" value={`${(pixelCount(rb) / 1e6).toFixed(2)} MP`} sub={`${rb.w} × ${rb.h}`} />
                <Stat label="Pixel-count ratio" value={`${ratio.toFixed(2)}×`} sub={ratio > 1 ? "more pixels to draw" : ratio < 1 ? "fewer pixels to draw" : "no change"} />
              </div>
              {!same && (
                <p className="text-sm text-muted">
                  The pixel-count rule alone, if every part of the frame scaled with resolution, would give{" "}
                  <span className="font-mono tabular text-ink">{fmtFps(range.pixelRule)} FPS</span>. Real games sit between that and no change at all, which is what the range shows.
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted">
              {ra && rb ? "Enter the FPS you measured to see a range." : "Check the custom resolution: width and height must be between 64 and 32768 pixels."}
            </p>
          )}
        </Panel>
        <Note tone="warn">
          <strong>Why this is only a rule of thumb.</strong>{" "}It assumes the frame time that depends on resolution grows with the number of pixels. That breaks down when
          the game is CPU-bound (resolution changes nothing), when an upscaler such as DLSS, FSR or XeSS is on (see the upscaler tab), when the card runs out of VRAM at a higher resolution
          (FPS can fall far below the range), or when the engine caps the frame rate or syncs to the display. Treat the range as a starting point, then measure in the game.
        </Note>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Upscaler render resolution                                       */
/* ------------------------------------------------------------------ */

function Upscalers() {
  const id = useId();
  const [out, setOut] = useState<ResState>({ preset: "4k", w: "", h: "" });
  const [xessNew, setXessNew] = useState(true);
  const output = resolveRes(out);
  const xess = xessNew ? XESS_NEW : XESS_OLD;

  return (
    <div className="space-y-4">
      <Panel title="Output resolution">
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <ResolutionPicker label="Resolution you display at" value={out} onChange={setOut} />
          <Field label="Intel XeSS version" htmlFor={`${id}-xess`} hint="Intel changed the XeSS factors in SDK 1.3. Check the game for which one it ships.">
            <select id={`${id}-xess`} value={xessNew ? "new" : "old"} onChange={(e) => setXessNew(e.target.value === "new")} className={INPUT}>
              <option value="new">XeSS SDK 1.3 and later</option>
              <option value="old">XeSS SDK 1.2 and older</option>
            </select>
          </Field>
        </div>
      </Panel>

      {output ? (
        <div className="space-y-4">
          <UpscalerTable family={DLSS} output={output} />
          <UpscalerTable family={FSR} output={output} />
          <UpscalerTable family={xess} output={output} />
        </div>
      ) : (
        <Note tone="warn">Check the custom resolution: width and height must be between 64 and 32768 pixels.</Note>
      )}

      <Note>
        These are the vendors&apos; preset ratios for the internal render size. Individual games can round the size or ship their own ratios, and some leave out modes (Ultra Performance is optional in FSR).{" "}
        <strong>The page makes no FPS-gain claim:</strong>{" "}how much a smaller render resolution helps depends on whether the game is GPU-bound, and the upscaler itself costs GPU time.
        DLAA, FSR Native AA and XeSS Native AA render at 100% and are not listed.
      </Note>

      <Panel title="Sources for the scale factors">
        <ul className="space-y-2 text-sm">
          {UPSCALER_SOURCES.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline underline-offset-2 hover:decoration-2">
                {s.label}
              </a>
              <span className="block text-muted">{s.note}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

function UpscalerTable({ family, output }: { family: UpscalerFamily; output: Resolution }) {
  return (
    <Panel title={family.label} actions={<span className="text-xs text-muted">{family.version}</span>}>
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[32rem] text-sm">
          <caption className="sr-only">{family.label} modes at {output.w} by {output.h}</caption>
          <thead className="bg-surface-2">
            <tr>
              <Th>Mode</Th>
              <Th right>Per-axis scale</Th>
              <Th right>Renders at</Th>
              <Th right>Pixels rendered</Th>
              <Th right>Pixels saved</Th>
            </tr>
          </thead>
          <tbody>
            {family.modes.map((m) => {
              const r = renderResolution(output, m.factor);
              return (
                <tr key={m.name} className="border-t border-line">
                  <td className="px-3 py-2 font-medium">{m.name}</td>
                  <Td right>{m.factor}× ({fmtPct(1 / m.factor, 1)})</Td>
                  <Td right strong>{r.w} × {r.h}</Td>
                  <Td right>{fmtPct(renderedPixelShare(m.factor), 1)}</Td>
                  <Td right>{fmtPct(pixelSaving(m.factor), 1)}</Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Frame-time analyzer                                              */
/* ------------------------------------------------------------------ */

const MAX_FILE_BYTES = 40 * 1024 * 1024;

function Analyzer() {
  const id = useId();
  const [pasted, setPasted] = useState("");
  const [file, setFile] = useState<{ name: string; text: string } | null>(null);
  const [fileKey, setFileKey] = useState(0);
  const [fileError, setFileError] = useState<string | null>(null);
  const [unit, setUnit] = useState<SampleUnit>("ms");

  const source = file ? file.text : pasted;
  const parsed = useMemo(() => parseFrameData(source, unit), [source, unit]);
  const analysis = useMemo(() => analyzeFrames(parsed.ms), [parsed]);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > MAX_FILE_BYTES) {
      setFileError("That file is larger than 40 MB. Paste or upload just the frame-time column.");
      return;
    }
    try {
      setFile({ name: f.name, text: await f.text() });
      setFileError(null);
    } catch {
      setFileError("Couldn't read that file as text.");
    }
  }

  function clear() {
    setPasted("");
    setFile(null);
    setFileError(null);
    setFileKey((k) => k + 1);
  }

  return (
    <div className="space-y-4">
      <Panel title="Paste frame times or FPS samples">
        <div className="space-y-3">
          <p className="text-sm text-muted">
            One value per line, a comma-separated list, or a CSV export with a header (CapFrameX, PresentMon and similar). Nothing is uploaded; the numbers are read in your browser.
          </p>
          <textarea
            id={`${id}-text`}
            aria-label="Frame times or FPS samples"
            value={file ? "" : pasted}
            disabled={!!file}
            onChange={(e) => setPasted(e.target.value)}
            rows={8}
            spellCheck={false}
            placeholder={file ? `Using ${file.name}. Clear to paste instead.` : "16.7\n16.6\n16.9\n33.4\n16.7"}
            className={`${INPUT} font-mono text-[0.82rem] leading-relaxed`}
          />
          <div className="flex flex-wrap items-end gap-3">
            <Field label="Numbers are" htmlFor={`${id}-unit`}>
              <select id={`${id}-unit`} value={unit} onChange={(e) => setUnit(e.target.value as SampleUnit)} className={`${INPUT} sm:w-60`}>
                <option value="ms">Frame times in milliseconds</option>
                <option value="fps">FPS samples</option>
              </select>
            </Field>
            <Field label="Or load a CSV or text file" htmlFor={`${id}-file`}>
              <input
                key={fileKey}
                id={`${id}-file`}
                type="file"
                accept=".csv,.txt,.log,text/plain,text/csv"
                onChange={onFile}
                className="block text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border file:border-line file:bg-surface file:px-3 file:py-2 file:text-sm file:font-medium hover:file:bg-surface-2"
              />
            </Field>
            <Button variant="secondary" onClick={clear} disabled={!source && !file}>Clear</Button>
          </div>
          {fileError && <Note tone="bad">{fileError}</Note>}
        </div>
      </Panel>

      {source.trim() && <ParseSummary parsed={parsed} />}

      {analysis ? (
        <AnalysisView analysis={analysis} ms={parsed.ms} />
      ) : (
        source.trim() && <Note tone="warn">No usable numbers found. Values must be positive. For a CSV, include the header row so the frame-time column can be found.</Note>
      )}

      <Note>
        <strong>Definitions used here.</strong>{" "}Average FPS is frames divided by total time. 1% low is the average of the slowest 1% of frames, shown as FPS (at least one frame);
        0.1% low is the same for the slowest 0.1%. This matches the site&apos;s GPU benchmark. Other tools may instead report the 99th-percentile frame time, which is why numbers differ between tools, so that figure is shown too.
        A stutter frame is any frame longer than {STUTTER_FACTOR}× the median frame time. FPS samples are turned into 1000 ÷ FPS milliseconds and counted as one frame each, which is rough for logs that average over a second.
      </Note>
    </div>
  );
}

function ParseSummary({ parsed }: { parsed: ReturnType<typeof parseFrameData> }) {
  const bits: string[] = [];
  bits.push(`Read ${parsed.ms.length.toLocaleString("en-US")} values as ${parsed.unit === "ms" ? "frame times in ms" : "FPS samples"}`);
  if (parsed.column) bits.push(`from the "${parsed.column}" column${parsed.unitFromHeader ? " (unit taken from the header)" : ""}`);
  if (parsed.skipped) bits.push(`${parsed.skipped.toLocaleString("en-US")} skipped (zero, negative or not a number)`);
  if (parsed.truncated) bits.push("list cut at 1,000,000 values");
  return <p className="text-sm text-muted">{bits.join(", ")}.</p>;
}

function AnalysisView({ analysis: a, ms }: { analysis: FrameAnalysis; ms: number[] }) {
  const notes: string[] = [];
  if (a.low1Count === 1) notes.push("With fewer than 101 frames, the 1% low is just the single slowest frame.");
  if (a.low01Count === 1 && a.frames < 1000) notes.push("The 0.1% low needs about 1,000 frames or more to mean anything; with fewer it is the single slowest frame.");
  if (a.frames < 100) notes.push("Capture a longer run (a few thousand frames or more) for lows you can rely on.");
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Average FPS" value={fmtFps(a.avgFps)} sub={`${fmtMs(a.avgMs)} ms mean frame time`} />
        <Stat label="1% low" value={`${fmtFps(a.low1Fps)} FPS`} sub={`average of slowest ${a.low1Count.toLocaleString("en-US")} frame${a.low1Count === 1 ? "" : "s"}`} />
        <Stat label="0.1% low" value={`${fmtFps(a.low01Fps)} FPS`} sub={`average of slowest ${a.low01Count.toLocaleString("en-US")} frame${a.low01Count === 1 ? "" : "s"}`} />
        <Stat label="Worst frame" value={`${fmtMs(a.worstMs)} ms`} sub={`${fmtFps(1000 / a.worstMs)} FPS equivalent`} />
        <Stat label="Median frame time" value={`${fmtMs(a.medianMs)} ms`} sub={`${fmtFps(1000 / a.medianMs)} FPS equivalent`} />
        <Stat label="99th percentile" value={`${fmtMs(a.p99Ms)} ms`} sub={`${fmtFps(1000 / a.p99Ms)} FPS, the percentile style of 1% low`} />
        <Stat
          label={`Stutter frames (over ${fmtMs(a.stutterThresholdMs)} ms)`}
          value={`${a.stutterCount.toLocaleString("en-US")} (${fmtPct(a.stutterCount / a.frames, a.stutterCount / a.frames < 0.1 ? 2 : 1)})`}
          sub={`longer than ${STUTTER_FACTOR}× the median`}
        />
        <Stat label="Frames" value={a.frames.toLocaleString("en-US")} sub={`${a.durationSec.toFixed(1)} s of frame time`} />
      </div>
      {notes.length > 0 && <Note tone="warn">{notes.join(" ")}</Note>}
      <Panel title="Frame-time graph">
        <FrameGraph ms={ms} analysis={a} />
      </Panel>
    </div>
  );
}

function FrameGraph({ ms, analysis: a }: { ms: number[]; analysis: FrameAnalysis }) {
  const W = 720;
  const H = 200;
  const PADL = 44;
  const PADR = 8;
  const PADT = 10;
  const PADB = 22;
  const pts = downsampleMax(ms, 600);
  // Cap the axis so one huge hitch doesn't flatten everything else; clipped points sit on the top edge.
  const yMax = Math.max(Math.min(a.worstMs, a.medianMs * 8), a.stutterThresholdMs * 1.25);
  const clipped = a.worstMs > yMax;
  const plotW = W - PADL - PADR;
  const plotH = H - PADT - PADB;
  const x = (i: number) => PADL + (pts.length > 1 ? (i / (pts.length - 1)) * plotW : plotW / 2);
  const y = (v: number) => PADT + plotH - (Math.min(v, yMax) / yMax) * plotH;
  const line = pts.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const ticks = [0, 0.5, 1].map((t) => t * yMax);
  return (
    <div className="bench-grid rounded-lg border border-line bg-bg/60 p-2">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={`Frame times across ${a.frames} frames. Median ${fmtMs(a.medianMs)} milliseconds, worst ${fmtMs(a.worstMs)} milliseconds.`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PADL} x2={W - PADR} y1={y(t)} y2={y(t)} stroke="var(--line)" strokeWidth={1} />
            <text x={PADL - 6} y={y(t) + 3.5} textAnchor="end" fontSize={10} fill="var(--muted)">{fmtMs(t)}</text>
          </g>
        ))}
        <line x1={PADL} x2={W - PADR} y1={y(a.stutterThresholdMs)} y2={y(a.stutterThresholdMs)} stroke="var(--warn)" strokeWidth={1} strokeDasharray="4 4" />
        <text x={W - PADR - 2} y={y(a.stutterThresholdMs) - 4} textAnchor="end" fontSize={10} fill="var(--warn)">{STUTTER_FACTOR}× median</text>
        <path d={line} fill="none" stroke="var(--accent)" strokeWidth={1.4} strokeLinejoin="round" />
        {pts.map((v, i) => (v > a.stutterThresholdMs ? <circle key={i} cx={x(i)} cy={y(v)} r={2.4} fill="var(--bad)" /> : null))}
        <text x={PADL} y={H - 6} fontSize={10} fill="var(--muted)">frame 1</text>
        <text x={W - PADR} y={H - 6} textAnchor="end" fontSize={10} fill="var(--muted)">frame {a.frames.toLocaleString("en-US")}</text>
        <text x={4} y={PADT + 4} fontSize={10} fill="var(--muted)">ms</text>
      </svg>
      <p className="px-1 pt-1 text-xs text-muted">
        Milliseconds per frame, lower is better. Red dots are stutter frames.
        {pts.length < a.frames ? ` Long runs are shown with the slowest frame of each group kept, so no hitch is hidden.` : ""}
        {clipped ? ` The axis stops at ${fmtMs(yMax)} ms; the worst frame (${fmtMs(a.worstMs)} ms) is drawn at the top edge.` : ""}
      </p>
    </div>
  );
}
