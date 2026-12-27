"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "@/components/Link";
import { Panel, Stat, Button, Note, Meter } from "@/components/ui";
import { fmt, mean, percentile } from "./stats";

const DURATIONS = [1, 5, 10, 30, 60];
const DOUBLE_CLICK_MS = 30;

type Phase = "idle" | "running" | "done";
type InputMode = "pointer" | "space" | "both";

interface Results {
  duration: number;
  clicks: number;
  cps: number;
  peak: number;
  intervals: number[];
  fastest: number;
  meanInterval: number;
  fast: number;
}

function summarise(times: number[], duration: number): Results {
  const intervals: number[] = [];
  for (let i = 1; i < times.length; i++) intervals.push(times[i] - times[i - 1]);
  // Most clicks inside any rolling one-second window.
  let peak = 0;
  let lo = 0;
  for (let hi = 0; hi < times.length; hi++) {
    while (times[hi] - times[lo] > 1000) lo++;
    peak = Math.max(peak, hi - lo + 1);
  }
  return {
    duration,
    clicks: times.length,
    cps: times.length / duration,
    peak,
    intervals,
    fastest: intervals.length ? Math.min(...intervals) : NaN,
    meanInterval: mean(intervals),
    fast: intervals.filter((v) => v < DOUBLE_CLICK_MS).length,
  };
}

function isInteractive(t: EventTarget | null) {
  return t instanceof Element && !!t.closest("button, a, input, select, textarea, summary");
}

export default function CpsTest() {
  const [duration, setDuration] = useState(10);
  const [input, setInput] = useState<InputMode>("pointer");
  const [phase, setPhase] = useState<Phase>("idle");
  const [live, setLive] = useState({ count: 0, elapsed: 0 });
  const [results, setResults] = useState<Results | null>(null);
  const [lastType, setLastType] = useState<string | null>(null);

  const phaseRef = useRef<Phase>("idle");
  const timesRef = useRef<number[]>([]);
  const startRef = useRef(0);
  const durationRef = useRef(duration);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const inputRef = useRef<InputMode>(input);

  useEffect(() => {
    durationRef.current = duration;
    inputRef.current = input;
  }, [duration, input]);

  const go = useCallback((p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  }, []);

  const finish = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    if (phaseRef.current !== "running") return;
    const end = startRef.current + durationRef.current * 1000;
    const times = timesRef.current.filter((t) => t <= end);
    setResults(summarise(times, durationRef.current));
    setLive({ count: times.length, elapsed: durationRef.current * 1000 });
    go("done");
  }, [go]);

  const register = useCallback(
    (ts: number) => {
      if (phaseRef.current === "done") return;
      if (phaseRef.current === "idle") {
        startRef.current = ts;
        timesRef.current = [ts];
        go("running");
        setLive({ count: 1, elapsed: 0 });
        timerRef.current = setInterval(() => {
          const elapsed = performance.now() - startRef.current;
          if (elapsed >= durationRef.current * 1000) finish();
          else setLive({ count: timesRef.current.length, elapsed });
        }, 50);
        return;
      }
      if (ts - startRef.current > durationRef.current * 1000) return;
      timesRef.current.push(ts);
      setLive({ count: timesRef.current.length, elapsed: ts - startRef.current });
    },
    [finish, go],
  );

  // Space bar input (window-level so the box doesn't need focus).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (inputRef.current === "pointer" || e.code !== "Space" || isInteractive(e.target)) return;
      e.preventDefault();
      if (e.repeat) return;
      setLastType("keyboard");
      register(e.timeStamp);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [register]);

  useEffect(
    () => () => {
      if (timerRef.current) clearInterval(timerRef.current);
    },
    [],
  );

  function reset() {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    timesRef.current = [];
    setResults(null);
    setLive({ count: 0, elapsed: 0 });
    setLastType(null);
    go("idle");
    (document.activeElement as HTMLElement | null)?.blur?.();
  }

  function onPointerDown(e: React.PointerEvent) {
    if (inputRef.current === "space") return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    setLastType(e.pointerType);
    register(e.nativeEvent.timeStamp);
  }

  const running = phase === "running";
  const liveCps = live.elapsed >= 250 ? live.count / (live.elapsed / 1000) : null;
  const shownCps = results ? results.cps : liveCps;
  const remaining = Math.max(0, duration - live.elapsed / 1000);

  const prompt =
    input === "space" ? "space bar" : input === "both" ? "here or press the space bar" : "here";

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Panel>
          <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-3">
            <fieldset className="flex flex-wrap items-center gap-2" disabled={running}>
              <legend className="sr-only">Test length</legend>
              <span className="text-sm text-muted">Length</span>
              {DURATIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => { setDuration(d); if (phase === "done") reset(); }}
                  aria-pressed={duration === d}
                  className={`rounded-full border px-3 py-1 text-sm font-medium transition-colors disabled:opacity-50 ${
                    duration === d ? "border-accent bg-accent-soft text-accent" : "border-line bg-surface hover:bg-surface-2"
                  }`}
                >
                  {d} s
                </button>
              ))}
            </fieldset>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-muted">Count</span>
              <select
                className="rounded-lg border border-line bg-surface px-2 py-1.5 text-sm disabled:opacity-50"
                value={input}
                disabled={running}
                onChange={(e) => setInput(e.target.value as InputMode)}
              >
                <option value="pointer">Mouse and touch clicks</option>
                <option value="space">Space bar</option>
                <option value="both">Either</option>
              </select>
            </label>
          </div>

          <div
            onPointerDown={onPointerDown}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            role="button"
            tabIndex={-1}
            aria-label="Click speed test area"
            className={`flex h-56 touch-none select-none flex-col items-center justify-center rounded-xl border-2 border-dashed text-center transition-colors sm:h-64 ${
              phase === "done" ? "border-line bg-surface-2" : running ? "border-accent bg-accent-soft" : "border-line bg-bg/60 hover:bg-surface-2"
            } ${input === "space" ? "cursor-default" : "cursor-pointer"}`}
            style={{ WebkitTouchCallout: "none" }}
          >
            {phase === "done" ? (
              <>
                <p className="font-mono text-5xl font-semibold tabular">{fmt(results?.cps, 2)}</p>
                <p className="mt-1 text-sm text-muted">clicks per second</p>
              </>
            ) : running ? (
              <>
                <p className="font-mono text-6xl font-semibold tabular">{live.count}</p>
                <p className="mt-1 text-sm text-muted">keep going: {remaining.toFixed(1)} s left</p>
              </>
            ) : (
              <>
                <p className="text-lg font-medium">Click {prompt} to start</p>
                <p className="mt-1 max-w-xs px-4 text-sm text-muted">
                  The timer starts on your first click and runs for {duration} s. Right-click menus and text selection are off inside this box.
                </p>
              </>
            )}
          </div>

          <div className="mt-3">
            <Meter value={phase === "done" ? 100 : (live.elapsed / (duration * 1000)) * 100} />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button variant="secondary" onClick={reset} disabled={phase === "idle"}>
              {phase === "done" ? "Try again" : "Reset"}
            </Button>
            {lastType && <p className="text-xs text-muted">Last input: {lastType === "mouse" ? "mouse" : lastType === "touch" ? "touch" : lastType === "pen" ? "pen" : lastType}</p>}
          </div>
        </Panel>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label={results ? "Final CPS" : "Live CPS"} value={fmt(shownCps, 2)} sub={results ? `${results.clicks} clicks in ${results.duration} s` : "clicks per second so far"} />
            <Stat label="Clicks" value={live.count} />
            <Stat label="Peak in any 1 s" value={results ? results.peak : "—"} sub="best one-second window" />
            <Stat label="Average gap" value={results ? `${fmt(results.meanInterval, 0)} ms` : "—"} sub="between clicks" />
            <Stat label="Shortest gap" value={results ? `${fmt(results.fastest, 0)} ms` : "—"} />
            <Stat label={`Gaps under ${DOUBLE_CLICK_MS} ms`} value={results ? results.fast : "—"} />
          </div>
          {results && results.fast > 0 && (
            <Note tone="warn">
              {results.fast} gap{results.fast > 1 ? "s were" : " was"} shorter than {DOUBLE_CLICK_MS} ms. That can be a switch that double-registers, or very fast
              multi-finger clicking. Check it with the{" "}<Link href="/mouse-test/" className="underline underline-offset-2">mouse test</Link>, which looks for a second press right after release.
            </Note>
          )}
        </div>
      </div>

      <Panel title="Click intervals">
        {results && results.intervals.length > 0 ? (
          <IntervalGraph intervals={results.intervals} />
        ) : (
          <p className="text-sm text-muted">Finish a run to see the time between each pair of clicks. Even gaps mean steady clicking; red bars are gaps under {DOUBLE_CLICK_MS} ms.</p>
        )}
      </Panel>

      <Note>
        This counts click events the browser delivers to this page. Trackpad tap-to-click, accessibility click settings and mouse software can limit how fast clicks are
        reported, so a low score on a trackpad says little about how fast you can click. Results aren&apos;t sent anywhere and there are no rankings.
      </Note>
    </div>
  );
}

function IntervalGraph({ intervals }: { intervals: number[] }) {
  const W = 600;
  const H = 150;
  const PAD = 6;
  const top = Math.max(120, percentile(intervals, 95) * 1.5);
  const bw = (W - PAD * 2) / intervals.length;
  const yOf = (v: number) => H - PAD - (Math.min(v, top) / top) * (H - PAD * 2 - 10);
  const avg = mean(intervals);
  let normal = "";
  let flagged = "";
  intervals.forEach((v, i) => {
    const x = PAD + i * bw;
    const w = Math.max(0.6, bw - (bw > 3 ? 1 : 0.2));
    const y = yOf(v);
    const rect = `M${x.toFixed(2)} ${H - PAD}V${y.toFixed(2)}h${w.toFixed(2)}V${H - PAD}Z`;
    if (v < DOUBLE_CLICK_MS) flagged += rect;
    else normal += rect;
  });
  return (
    <div className="bench-grid rounded-lg border border-line bg-bg/60 p-2">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Time between consecutive clicks in milliseconds">
        <path d={normal} fill="var(--accent)" />
        <path d={flagged} fill="var(--bad)" />
        <line x1={PAD} x2={W - PAD} y1={yOf(DOUBLE_CLICK_MS)} y2={yOf(DOUBLE_CLICK_MS)} stroke="var(--bad)" strokeDasharray="3 3" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1={PAD} x2={W - PAD} y1={yOf(avg)} y2={yOf(avg)} stroke="var(--ink)" strokeDasharray="5 4" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <text x={W - PAD} y={12} textAnchor="end" fontSize="10" fill="var(--muted)" className="font-mono">scale 0 to {Math.round(top)} ms</text>
        <text x={W - PAD} y={yOf(avg) - 3} textAnchor="end" fontSize="10" fill="var(--ink)" className="font-mono">average {Math.round(avg)} ms</text>
      </svg>
      <p className="mt-1 text-xs text-muted">One bar per click, left to right. Taller bars are longer pauses; bars above the scale are clipped. Dashed red line: {DOUBLE_CLICK_MS} ms.</p>
    </div>
  );
}
