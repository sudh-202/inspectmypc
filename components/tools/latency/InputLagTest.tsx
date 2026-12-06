"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Panel, Stat, Button, Note, Badge } from "@/components/ui";
import { fmt, median, percentile } from "./stats";
import { useRefreshInterval } from "./useRefreshInterval";

type Mode = "pointer" | "key";

interface Bucket {
  /** Event timestamp to the next requestAnimationFrame callback, in ms. */
  frame: number[];
  /** Event Timing API duration (event to next paint, 8 ms granularity), only for events of 16 ms or more. */
  paint: number[];
  /** Events whose frame callback time was earlier than the event time and were discarded. */
  discarded: number;
}

const EMPTY: Record<Mode, Bucket> = {
  pointer: { frame: [], paint: [], discarded: 0 },
  key: { frame: [], paint: [], discarded: 0 },
};

const GOAL = 20;
const MAX_KEEP = 500;

const noopSubscribe = () => () => {};
function eventTimingSupported() {
  return typeof PerformanceObserver !== "undefined" && !!PerformanceObserver.supportedEntryTypes?.includes("event");
}

export default function InputLagTest() {
  const [mode, setMode] = useState<Mode>("pointer");
  const [data, setData] = useState<Record<Mode, Bucket>>(EMPTY);
  const refresh = useRefreshInterval();
  const supported = useSyncExternalStore(noopSubscribe, eventTimingSupported, () => false);
  const areaRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<Mode>("pointer");
  // Timestamps of events we measured, so Event Timing entries can be matched to them.
  const recent = useRef<Record<Mode, number[]>>({ pointer: [], key: [] });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const measure = useCallback((m: Mode, t0: number) => {
    recent.current[m] = [...recent.current[m].slice(-49), t0];
    // Visible change so the browser has something to paint for this event.
    const el = areaRef.current;
    if (el) el.dataset.flip = el.dataset.flip === "on" ? "off" : "on";
    requestAnimationFrame((frameTime) => {
      const dt = frameTime - t0;
      setData((d) => {
        const b = d[m];
        if (dt < 0) return { ...d, [m]: { ...b, discarded: b.discarded + 1 } };
        return { ...d, [m]: { ...b, frame: [...b.frame, dt].slice(-MAX_KEEP) } };
      });
    });
  }, []);

  // Event Timing API: the browser's own event-to-next-paint figure (coarse, and only for events of 16 ms or more).
  useEffect(() => {
    if (!eventTimingSupported()) return;
    const po = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const m: Mode | null = entry.name === "pointerdown" ? "pointer" : entry.name === "keydown" ? "key" : null;
        if (!m) continue;
        if (!recent.current[m].some((t) => Math.abs(t - entry.startTime) < 1)) continue;
        const dur = entry.duration;
        setData((d) => ({ ...d, [m]: { ...d[m], paint: [...d[m].paint, dur].slice(-MAX_KEEP) } }));
      }
    });
    try {
      po.observe({ type: "event", durationThreshold: 16, buffered: false } as PerformanceObserverInit);
    } catch {
      return;
    }
    return () => po.disconnect();
  }, []);

  // Key presses are listened for on the window so the box doesn't need focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (modeRef.current !== "key" || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest("button, a, input, select, textarea, summary")) return;
      if (e.key.length !== 1 && e.key !== "Enter") return;
      e.preventDefault();
      measure("key", e.timeStamp);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [measure]);

  function onPointerDown(e: React.PointerEvent) {
    if (modeRef.current !== "pointer") return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    measure("pointer", e.nativeEvent.timeStamp);
  }

  function reset() {
    recent.current = { pointer: [], key: [] };
    setData(EMPTY);
  }

  const b = data[mode];
  const n = b.frame.length;
  const med = median(b.frame);
  const p95 = percentile(b.frame, 95);
  const min = n ? Math.min(...b.frame) : NaN;
  const max = n ? Math.max(...b.frame) : NaN;
  const frames = (v: number) => (refresh && Number.isFinite(v) ? v / refresh : NaN);
  const hz = refresh ? 1000 / refresh : null;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Panel>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {(["pointer", "key"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  mode === m ? "border-accent bg-accent-soft text-accent" : "border-line bg-surface hover:bg-surface-2"
                }`}
              >
                {m === "pointer" ? "Mouse click or tap" : "Key press"}
              </button>
            ))}
            <span className="ml-auto text-sm text-muted">
              Display: <span className="font-mono tabular text-ink">{hz ? `${hz.toFixed(1)} Hz` : "measuring…"}</span>
              {refresh ? <span className="font-mono tabular"> ({refresh.toFixed(2)} ms per frame)</span> : null}
            </span>
          </div>

          <div
            ref={areaRef}
            onPointerDown={onPointerDown}
            onContextMenu={(e) => e.preventDefault()}
            role="button"
            tabIndex={-1}
            aria-label="Input lag test area"
            className="flex h-52 touch-none select-none flex-col items-center justify-center rounded-xl border-2 border-dashed border-line bg-bg/60 text-center transition-none data-[flip=on]:bg-accent-soft"
            style={{ WebkitTouchCallout: "none" }}
          >
            <p className="font-mono text-5xl font-semibold tabular">{n ? fmt(b.frame[n - 1], 1) : "—"}</p>
            <p className="mt-1 text-sm text-muted">ms for the last {mode === "pointer" ? "click" : "key press"}</p>
            <p className="mt-3 px-4 text-sm text-muted">
              {mode === "pointer" ? "Click or tap here once per second or so." : "Press letter keys, one tap at a time, with this page in front."}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button variant="secondary" onClick={reset} disabled={!data.pointer.frame.length && !data.key.frame.length}>Clear samples</Button>
            <p className="font-mono text-sm tabular text-muted">{Math.min(n, GOAL)} / {GOAL} samples{n >= GOAL ? " (enough)" : ""}</p>
          </div>
          {b.discarded > 0 && <p className="mt-2 text-xs text-muted">{b.discarded} sample{b.discarded > 1 ? "s" : ""} discarded because the frame callback ran before the event time.</p>}
        </Panel>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Median" value={`${fmt(med)} ms`} sub={Number.isFinite(frames(med)) ? `${frames(med).toFixed(2)} frames` : "event to next frame"} />
            <Stat label="95th percentile" value={`${fmt(p95)} ms`} sub={Number.isFinite(frames(p95)) ? `${frames(p95).toFixed(2)} frames` : undefined} />
            <Stat label="Minimum" value={`${fmt(min)} ms`} />
            <Stat label="Maximum" value={`${fmt(max)} ms`} />
          </div>
          <Panel title="Event Timing API (to paint)">
            {!supported ? (
              <p className="text-sm text-muted">This browser doesn&apos;t report the Event Timing API, so only the frame callback measurement above is available.</p>
            ) : b.paint.length === 0 ? (
              <p className="text-sm text-muted">
                No events reported yet. The browser only reports events that took 16 ms or longer to reach a paint, so on a fast, idle page this stays empty. That is a good sign, not an error.
              </p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <Stat label="Reported events" value={`${b.paint.length} of ${n}`} sub="took 16 ms or longer" />
                  <Stat label="Median of those" value={`${fmt(median(b.paint), 0)} ms`} sub="8 ms steps" />
                </div>
                <p className="mt-2 text-xs text-muted">Rounded to 8 ms by the browser. Events faster than 16 ms are not included, so this list is biased towards slow ones.</p>
              </>
            )}
          </Panel>
        </div>
      </div>

      <Panel title="Distribution" actions={n >= GOAL ? <Badge tone="neutral">{n} samples</Badge> : <Badge tone="warn">need {GOAL - n} more</Badge>}>
        {n === 0 ? (
          <p className="text-sm text-muted">Take at least {GOAL} samples to see the spread. One frame is {refresh ? `${refresh.toFixed(1)} ms` : "the time between display refreshes"}.</p>
        ) : (
          <Histogram values={b.frame} frame={refresh} />
        )}
      </Panel>

      <Note>
        This measures the time inside the browser, on this page only, from the moment the browser stamps your {mode === "pointer" ? "click" : "key press"} to the next
        animation frame. It leaves out the delay in your mouse or keyboard hardware, the time your monitor takes to light the pixels, and any delay after the browser hands
        off a frame. It can&apos;t replace a high-speed camera or a hardware tool such as NVIDIA LDAT.
      </Note>
    </div>
  );
}

function Histogram({ values, frame }: { values: number[]; frame: number | null }) {
  const W = 600;
  const H = 160;
  const PADL = 8;
  const PADB = 22;
  const bins = 24;
  const range = Math.max(8, (frame ?? 16.7) * 3);
  const step = range / bins;
  const counts = new Array<number>(bins + 1).fill(0); // last bin = overflow
  for (const v of values) counts[Math.min(bins, Math.floor(v / step))]++;
  const maxCount = Math.max(...counts, 1);
  const bw = (W - PADL * 2) / (bins + 1);
  const xOf = (ms: number) => PADL + (ms / step) * bw;
  const marks = frame ? [0, frame, frame * 2, frame * 3] : [0, range / 2, range];
  return (
    <div className="bench-grid rounded-lg border border-line bg-bg/60 p-2">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Histogram of event-to-frame times in milliseconds">
        {counts.map((c, i) => {
          const h = (c / maxCount) * (H - PADB - 14);
          return <rect key={i} x={PADL + i * bw + 1} y={H - PADB - h} width={Math.max(1, bw - 2)} height={h} fill={i === bins ? "var(--warn)" : "var(--accent)"} />;
        })}
        <line x1={PADL} x2={W - PADL} y1={H - PADB} y2={H - PADB} stroke="var(--line)" />
        {marks.map((m, i) => (
          <g key={i}>
            <line x1={xOf(m)} x2={xOf(m)} y1={10} y2={H - PADB + 4} stroke="var(--muted)" strokeDasharray={i === 0 ? undefined : "3 3"} strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <text x={xOf(m) + 3} y={H - 7} fontSize="10" fill="var(--muted)" className="font-mono">
              {frame ? (i === 0 ? "0" : `${i} frame${i > 1 ? "s" : ""} (${m.toFixed(0)} ms)`) : `${m.toFixed(0)} ms`}
            </text>
          </g>
        ))}
        <text x={W - PADL} y={12} textAnchor="end" fontSize="10" fill="var(--muted)" className="font-mono">tallest bar: {maxCount}</text>
      </svg>
      <p className="mt-1 text-xs text-muted">Each bar counts samples in a {step.toFixed(1)} ms slice. The last, amber bar holds anything slower than {range.toFixed(0)} ms.</p>
    </div>
  );
}
