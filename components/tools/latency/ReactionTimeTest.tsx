"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Panel, Stat, Button, Note } from "@/components/ui";
import { fmt, mean, median } from "./stats";
import { useRefreshInterval } from "./useRefreshInterval";

const ROUNDS = 5;
const MIN_WAIT = 1000;
const MAX_WAIT = 4000;
const KEY = "inspectmypc.reaction-times.v1";
const HISTORY_EVENT = "inspectmypc:reaction-history";
const KEEP = 20;

type Phase = "idle" | "waiting" | "go" | "early" | "result" | "done";

interface Run {
  at: number;
  times: number[];
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(HISTORY_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(HISTORY_EVENT, cb);
  };
}
function readRaw(): string {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
function parseRuns(raw: string): Run[] {
  if (!raw) return [];
  try {
    const v = JSON.parse(raw);
    if (!Array.isArray(v)) return [];
    return v
      .filter((r): r is Run => r && typeof r.at === "number" && Array.isArray(r.times) && r.times.every((t: unknown) => typeof t === "number"))
      .slice(0, KEEP);
  } catch {
    return [];
  }
}
function writeRuns(runs: Run[]) {
  try {
    if (runs.length) localStorage.setItem(KEY, JSON.stringify(runs));
    else localStorage.removeItem(KEY);
  } catch {
    /* storage unavailable (private mode or blocked): history just won't persist */
  }
  window.dispatchEvent(new Event(HISTORY_EVENT));
}

export default function ReactionTimeTest() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [times, setTimes] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const [falseStarts, setFalseStarts] = useState(0);
  const refresh = useRefreshInterval();
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const history = useMemo(() => parseRuns(raw), [raw]);

  const phaseRef = useRef<Phase>("idle");
  const timesRef = useRef<number[]>([]);
  const goAtRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef(0);
  const actionRef = useRef<(ts: number) => void>(() => {});

  function go(p: Phase) {
    phaseRef.current = p;
    setPhase(p);
  }

  function clearTimers() {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    cancelAnimationFrame(rafRef.current);
  }

  function beginRound() {
    go("waiting");
    const wait = MIN_WAIT + Math.random() * (MAX_WAIT - MIN_WAIT);
    timerRef.current = setTimeout(() => {
      rafRef.current = requestAnimationFrame(() => {
        if (phaseRef.current !== "waiting") return;
        // Commit the green screen right now, then stamp the time the change was made.
        flushSync(() => {
          phaseRef.current = "go";
          setPhase("go");
        });
        goAtRef.current = performance.now();
      });
    }, wait);
  }

  function falseStart() {
    clearTimers();
    setFalseStarts((n) => n + 1);
    go("early");
  }

  function onAction(ts: number) {
    switch (phaseRef.current) {
      case "idle":
        timesRef.current = [];
        setTimes([]);
        setLast(null);
        setFalseStarts(0);
        beginRound();
        break;
      case "waiting":
        falseStart();
        break;
      case "go": {
        const rt = ts - goAtRef.current;
        if (rt < 0) {
          falseStart(); // the press was stamped before the green frame was committed
          break;
        }
        timesRef.current = [...timesRef.current, rt];
        setTimes(timesRef.current);
        setLast(rt);
        if (timesRef.current.length >= ROUNDS) {
          writeRuns([{ at: Date.now(), times: timesRef.current }, ...parseRuns(readRaw())].slice(0, KEEP));
          go("done");
        } else go("result");
        break;
      }
      case "early":
      case "result":
        beginRound();
        break;
      case "done":
        break;
    }
  }

  useEffect(() => {
    actionRef.current = onAction;
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" || (e.target instanceof Element && e.target.closest("button, a, input, select, textarea, summary"))) return;
      e.preventDefault();
      if (e.repeat) return;
      actionRef.current(e.timeStamp);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimers();
    };
  }, []);

  function restart() {
    clearTimers();
    go("idle");
    timesRef.current = [];
    setTimes([]);
    setLast(null);
    setFalseStarts(0);
    (document.activeElement as HTMLElement | null)?.blur?.();
  }

  const avg = mean(times);
  const best = times.length ? Math.min(...times) : NaN;
  const med = median(times);
  const round = Math.min(times.length + (phase === "idle" || phase === "done" ? 0 : 1), ROUNDS);

  const padClass =
    phase === "go"
      ? "bg-ok text-on-accent border-ok"
      : phase === "early"
        ? "bg-bad-soft text-bad border-bad/30"
        : phase === "waiting"
          ? "bg-surface-2 text-muted border-line"
          : "bg-bg/60 border-line hover:bg-surface-2";

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Panel>
          <div
            role="button"
            tabIndex={0}
            aria-label="Reaction test area"
            onPointerDown={(e) => {
              if (e.pointerType === "mouse" && e.button !== 0) return;
              e.preventDefault();
              if (phaseRef.current !== "done") actionRef.current(e.nativeEvent.timeStamp);
            }}
            onContextMenu={(e) => e.preventDefault()}
            className={`flex h-64 touch-none select-none flex-col items-center justify-center rounded-xl border-2 px-4 text-center transition-none sm:h-72 ${padClass}`}
            style={{ WebkitTouchCallout: "none" }}
          >
            {phase === "idle" && (
              <>
                <p className="text-xl font-medium">Click here or press Space to start</p>
                <p className="mt-2 max-w-sm text-sm text-muted">{ROUNDS} rounds. Wait for the box to turn green, then click or press Space as fast as you can.</p>
              </>
            )}
            {phase === "waiting" && (
              <>
                <p className="text-xl font-medium">Wait for green…</p>
                <p className="mt-2 text-sm">Round {round} of {ROUNDS}. Clicking now counts as a false start.</p>
              </>
            )}
            {phase === "go" && <p className="text-4xl font-semibold">Now!</p>}
            {phase === "early" && (
              <>
                <p className="text-xl font-medium">Too soon</p>
                <p className="mt-2 text-sm">That round didn&apos;t count. Click or press Space to try it again.</p>
              </>
            )}
            {phase === "result" && (
              <>
                <p className="font-mono text-6xl font-semibold tabular">{fmt(last, 0)}<span className="ml-1 text-2xl text-muted">ms</span></p>
                <p className="mt-2 text-sm text-muted">Round {times.length} of {ROUNDS}. Click or press Space for the next round.</p>
              </>
            )}
            {phase === "done" && (
              <>
                <p className="font-mono text-6xl font-semibold tabular">{fmt(avg, 0)}<span className="ml-1 text-2xl text-muted">ms</span></p>
                <p className="mt-2 text-sm text-muted">Average of {ROUNDS} rounds. Saved on this device.</p>
              </>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {phase === "done" ? (
              <Button onClick={() => { restart(); }}>Run another {ROUNDS} rounds</Button>
            ) : (
              <Button variant="secondary" onClick={restart} disabled={phase === "idle"}>Reset</Button>
            )}
            <p className="font-mono text-sm tabular text-muted">False starts: {falseStarts}</p>
          </div>
        </Panel>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <Stat label="Average" value={times.length ? `${fmt(avg, 0)} ms` : "—"} />
            <Stat label="Best" value={times.length ? `${fmt(best, 0)} ms` : "—"} />
            <Stat label="Median" value={times.length ? `${fmt(med, 0)} ms` : "—"} />
          </div>
          <Panel title="This run">
            <ol className="space-y-1">
              {Array.from({ length: ROUNDS }, (_, i) => (
                <li key={i} className="flex justify-between border-b border-line py-1.5 text-sm last:border-0">
                  <span className="text-muted">Round {i + 1}</span>
                  <span className="font-mono tabular">{times[i] !== undefined ? `${times[i].toFixed(0)} ms` : "—"}</span>
                </li>
              ))}
            </ol>
          </Panel>
          {phase === "done" && refresh && (
            <Stat
              label="Average minus one refresh interval"
              value={`${fmt(avg - refresh, 0)} ms`}
              sub={`Your display refreshes every ${refresh.toFixed(1)} ms. This removes at most one frame of timing; the rest can't be removed.`}
            />
          )}
        </div>
      </div>

      <Panel
        title="Saved results on this device"
        actions={history.length ? <Button variant="secondary" onClick={() => writeRuns([])}>Clear saved results</Button> : undefined}
      >
        {history.length === 0 ? (
          <p className="text-sm text-muted">Finish a run and it&apos;s saved here (last {KEEP}). It stays in this browser and is never uploaded.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-muted">
                <tr>
                  <th className="pb-1 font-medium">When</th>
                  <th className="pb-1 font-medium">Average</th>
                  <th className="pb-1 font-medium">Best</th>
                  <th className="pb-1 font-medium">Rounds (ms)</th>
                </tr>
              </thead>
              <tbody className="font-mono tabular">
                {history.map((r) => (
                  <tr key={r.at} className="border-t border-line">
                    <td className="py-1.5 pr-3 font-sans">{new Date(r.at).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</td>
                    <td className="pr-3">{mean(r.times).toFixed(0)}</td>
                    <td className="pr-3">{Math.min(...r.times).toFixed(0)}</td>
                    <td className="text-muted">{r.times.map((t) => t.toFixed(0)).join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Note>
        The time shown is the gap between the green screen being drawn and your click or key press. It includes your reaction, the delay in your display, the delay in your
        mouse or keyboard, and when the browser can draw a frame. Only the frame timing can be estimated from here.
      </Note>
    </div>
  );
}
