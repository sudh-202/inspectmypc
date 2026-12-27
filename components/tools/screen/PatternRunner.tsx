"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { flushSync } from "react-dom";
import type { DrawEnv, Pattern, RunnerOption } from "./patterns";

/* ---------------- fullscreen, with the webkit prefix for older Safari ---------------- */

type FsDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};
type FsElement = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };

function fsElement(): Element | null {
  const d = document as FsDocument;
  return d.fullscreenElement ?? d.webkitFullscreenElement ?? null;
}

function canFullscreen(el: HTMLElement): boolean {
  const e = el as FsElement;
  return typeof e.requestFullscreen === "function" || typeof e.webkitRequestFullscreen === "function";
}

/** Ask for fullscreen. Never throws: a refusal just leaves the overlay filling the window. */
function requestFs(el: HTMLElement) {
  const e = el as FsElement;
  try {
    const p = typeof e.requestFullscreen === "function" ? e.requestFullscreen({ navigationUI: "hide" }) : e.webkitRequestFullscreen?.();
    if (p && typeof p.catch === "function") p.catch(() => {});
  } catch {
    /* refused or unsupported */
  }
}

function exitFs() {
  const d = document as FsDocument;
  try {
    const p = typeof d.exitFullscreen === "function" ? d.exitFullscreen() : d.webkitExitFullscreen?.();
    if (p && typeof p.catch === "function") p.catch(() => {});
  } catch {
    /* already out */
  }
}

/* ---------------- canvas that is exactly one backing pixel per device pixel ---------------- */

export interface CanvasStats {
  /** Measured refresh rate in Hz, 0 until enough frames have been timed. */
  hz: number;
  /** Frames delivered late since the pattern was mounted. */
  late: number;
}

/**
 * Draws a pattern into a canvas sized in device pixels. Fills its positioned
 * parent via `className`. Animated patterns run on requestAnimationFrame and
 * report the measured refresh rate through `onStats` twice a second.
 */
export function PatternCanvas({ pattern, opts, onStats, className = "" }: {
  pattern: Pattern;
  opts: Record<string, string>;
  onStats?: (s: CanvasStats) => void;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const live = useRef({ opts, onStats });
  const repaint = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;

    const font = getComputedStyle(canvas).fontFamily || "ui-monospace, monospace";
    const state: Record<string, number> = {};
    let w = 0;
    let h = 0;
    let frame = 0;
    let time = 0;
    let hz = 0;
    let late = 0;

    const paint = () => {
      if (!w || !h) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = false;
      const env: DrawEnv = { dpr: window.devicePixelRatio || 1, opts: live.current.opts, frame, time, hz, late, state, font };
      pattern.draw(ctx, w, h, env);
    };
    const resize = (pw: number, ph: number) => {
      if (pw < 1 || ph < 1 || (pw === w && ph === h)) return;
      w = pw;
      h = ph;
      canvas.width = w;
      canvas.height = h;
      paint();
    };

    // Preferred: the browser tells us the element's exact size in device pixels.
    // Fallback (Safari): CSS size × devicePixelRatio, which is exact at 100% zoom.
    let exact = false;
    const measure = () => {
      if (exact) return;
      const r = canvas.getBoundingClientRect();
      const d = window.devicePixelRatio || 1;
      resize(Math.round(r.width * d), Math.round(r.height * d));
    };
    const ro = new ResizeObserver((entries) => {
      const dp = entries[entries.length - 1]?.devicePixelContentBoxSize?.[0];
      if (dp) {
        exact = true;
        resize(dp.inlineSize, dp.blockSize);
      } else measure();
    });
    try {
      ro.observe(canvas, { box: "device-pixel-content-box" });
    } catch {
      ro.observe(canvas);
    }
    measure();
    window.addEventListener("resize", measure);
    repaint.current = paint;

    let raf = 0;
    let last = 0;
    let start = 0;
    let median = 0;
    let lastReport = 0;
    const deltas: number[] = [];
    const tick = (t: number) => {
      if (!start) start = t;
      if (last) {
        const d = t - last;
        // Gaps over a quarter of a second mean the window was covered or suspended, not that frames were dropped.
        if (d > 0 && d < 250) {
          deltas.push(d);
          if (deltas.length > 120) deltas.shift();
          if (deltas.length >= 20 && frame % 10 === 0) {
            const sorted = [...deltas].sort((a, b) => a - b);
            median = sorted[Math.floor(sorted.length / 2)];
            hz = 1000 / median;
          }
          if (median && d > median * 1.5) late += Math.max(1, Math.round(d / median) - 1);
        }
      }
      last = t;
      time = t - start;
      frame++;
      paint();
      if (t - lastReport > 500) {
        lastReport = t;
        live.current.onStats?.({ hz, late });
      }
      raf = requestAnimationFrame(tick);
    };
    // A hidden tab stops delivering frames; don't count the gap as skipped frames.
    const onVisibility = () => {
      last = 0;
      deltas.length = 0;
    };
    if (pattern.animated) {
      raf = requestAnimationFrame(tick);
      document.addEventListener("visibilitychange", onVisibility);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", onVisibility);
      repaint.current = null;
      // Release the backing store; a 4K canvas holds tens of megabytes.
      canvas.width = 0;
      canvas.height = 0;
    };
  }, [pattern]);

  useEffect(() => {
    live.current = { opts, onStats };
    repaint.current?.();
  }, [opts, onStats]);

  return <canvas ref={ref} aria-hidden="true" className={`block font-mono ${className}`} style={{ imageRendering: "pixelated" }} />;
}

/* ---------------- option state and controls ---------------- */

export function useOptions(options: RunnerOption[]) {
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(options.map((o) => [o.id, o.initial ?? o.choices[0].value])),
  );
  const setOption = useCallback((id: string, value: string) => {
    setValues((v) => (v[id] === value ? v : { ...v, [id]: value }));
  }, []);
  return [values, setOption] as const;
}

export function OptionControl({ option, value, onChange }: { option: RunnerOption; value: string; onChange: (value: string) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <span className="text-sm text-muted">{option.label}</span>
      <div role="group" aria-label={option.label} className="flex flex-wrap gap-1.5">
        {option.choices.map((c) => {
          const on = c.value === value;
          return (
            <button
              key={c.value}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(c.value)}
              className={`rounded-full px-3 py-1 text-sm transition-colors ${on ? "bg-accent text-on-accent" : "border border-line bg-surface hover:bg-surface-2"}`}
            >
              {c.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** The picker shown before going full screen: every pattern with one line on what it reveals. */
export function PatternList({ patterns, onPick }: { patterns: Pattern[]; onPick: (index: number) => void }) {
  const groups: { name: string; items: { p: Pattern; index: number }[] }[] = [];
  patterns.forEach((p, index) => {
    const name = p.group ?? "";
    const lastGroup = groups[groups.length - 1];
    if (lastGroup && lastGroup.name === name) lastGroup.items.push({ p, index });
    else groups.push({ name, items: [{ p, index }] });
  });
  return (
    <div className="space-y-5">
      {groups.map((grp) => (
        <div key={grp.name + grp.items[0].index}>
          {grp.name && <h3 className="mb-2 text-sm font-medium text-muted">{grp.name}</h3>}
          <ul className="grid gap-2 md:grid-cols-2">
            {grp.items.map(({ p, index }) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => onPick(index)}
                  className="flex h-full w-full items-start gap-3 rounded-lg border border-line bg-bg/60 px-3 py-2.5 text-left transition-colors hover:bg-surface-2"
                >
                  {p.swatch ? (
                    <span className="mt-0.5 size-5 shrink-0 rounded border border-line" style={{ background: p.swatch }} />
                  ) : (
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border border-line font-mono text-[10px] text-muted tabular">{index + 1}</span>
                  )}
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{p.name}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted">{p.reveals}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ---------------- the full-screen runner ---------------- */

export interface RunnerHandle {
  /** Open the runner on a pattern. Call from a click or key handler so fullscreen is allowed. */
  start: (index?: number) => void;
  stop: () => void;
}

export type ExitReason = "user" | "time";

const HUD_MS = 2000;
const NO_OPTIONS: RunnerOption[] = [];
const NO_VALUES: Record<string, string> = {};

/** Button inside the hint. Swallows the click so it doesn't advance the pattern, and gives focus back to the runner. */
function HudButton({ onPress, children }: { onPress: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="rounded-md border border-white/25 bg-white/10 min-h-10 px-3 py-1.5 text-sm text-white hover:bg-white/20"
      onClick={(e) => {
        e.stopPropagation();
        e.currentTarget.blur();
        onPress();
      }}
    >
      {children}
    </button>
  );
}

function formatClock(ms: number) {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * Shared full-screen pattern runner.
 *
 * Arrow keys, space, Enter and Page Up/Down change pattern; a click or tap
 * goes to the next one; Esc exits. The hint and the mouse cursor hide after
 * two seconds without input. If the browser refuses fullscreen (or has no
 * Fullscreen API, as on iPhone) the overlay still covers the whole window.
 */
export function PatternRunner({
  ref, patterns, options = NO_OPTIONS, values = NO_VALUES, onOption, onExit, onStats, timeLimitMs, label = "Full-screen test pattern",
}: {
  ref?: Ref<RunnerHandle>;
  patterns: Pattern[];
  options?: RunnerOption[];
  values?: Record<string, string>;
  onOption?: (id: string, value: string) => void;
  onExit?: (reason: ExitReason) => void;
  onStats?: (s: CanvasStats) => void;
  /** Close the runner automatically after this long. */
  timeLimitMs?: number;
  label?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const [hud, setHud] = useState(true);
  const [isFs, setIsFs] = useState(false);
  const [fsOk, setFsOk] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);

  const hudTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const running = useRef(false);
  const wasFs = useRef(false);
  const wake = useRef<WakeLockSentinel | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const callbacks = useRef({ onExit, onOption });
  useEffect(() => {
    callbacks.current = { onExit, onOption };
  }, [onExit, onOption]);

  const count = patterns.length;
  const pattern: Pattern | undefined = patterns[Math.min(index, count - 1)];

  const poke = useCallback(() => {
    setHud(true);
    if (hudTimer.current) clearTimeout(hudTimer.current);
    hudTimer.current = setTimeout(() => setHud(false), HUD_MS);
  }, []);

  const stop = useCallback((reason: ExitReason = "user") => {
    if (!running.current) return;
    running.current = false;
    wasFs.current = false;
    if (hudTimer.current) clearTimeout(hudTimer.current);
    hudTimer.current = null;
    setActive(false);
    setIsFs(false);
    if (root.current && fsElement() === root.current) exitFs();
    wake.current?.release().catch(() => {});
    wake.current = null;
    returnFocus.current?.focus?.({ preventScroll: true });
    returnFocus.current = null;
    callbacks.current.onExit?.(reason);
  }, []);

  const start = useCallback((i = 0) => {
    const el = root.current;
    if (!el || count === 0) return;
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    // Show the overlay before asking for fullscreen, inside the same user gesture.
    flushSync(() => {
      setIndex(Math.max(0, Math.min(count - 1, i)));
      setRemaining(null);
      setFsOk(canFullscreen(el));
      setActive(true);
    });
    running.current = true;
    poke();
    // Move focus off the button that started the test, so space and Enter change pattern instead of pressing it again.
    el.focus({ preventScroll: true });
    if (canFullscreen(el)) requestFs(el);
    if ("wakeLock" in navigator) {
      navigator.wakeLock.request("screen").then((sentinel) => {
        if (running.current) wake.current = sentinel;
        else sentinel.release().catch(() => {});
      }).catch(() => {});
    }
  }, [count, poke]);

  useImperativeHandle(ref, () => ({ start, stop: () => stop("user") }), [start, stop]);

  const step = useCallback((d: number) => {
    setIndex((x) => (x + d + count) % count);
    poke();
  }, [count, poke]);

  const cycle = useCallback((o: RunnerOption, d: number) => {
    const at = o.choices.findIndex((c) => c.value === values[o.id]);
    const nextChoice = o.choices[(Math.max(0, at) + d + o.choices.length) % o.choices.length];
    callbacks.current.onOption?.(o.id, nextChoice.value);
    poke();
  }, [values, poke]);

  const shown = pattern ? options.filter((o) => pattern.options?.includes(o.id)) : NO_OPTIONS;

  const goFullscreen = useCallback(() => {
    if (root.current) requestFs(root.current);
  }, []);

  // Keyboard, fullscreen changes and page scroll lock while the runner is open.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      switch (e.key) {
        case "ArrowRight": case "ArrowDown": case " ": case "Enter": case "PageDown":
          e.preventDefault();
          step(1);
          return;
        case "ArrowLeft": case "ArrowUp": case "PageUp": case "Backspace":
          e.preventDefault();
          step(-1);
          return;
        case "Home":
          e.preventDefault();
          setIndex(0);
          poke();
          return;
        case "End":
          e.preventDefault();
          setIndex(count - 1);
          poke();
          return;
        case "Escape":
          e.preventDefault();
          stop("user");
          return;
      }
      const k = e.key.toLowerCase();
      const opt = options.find((o) => o.key === k && pattern?.options?.includes(o.id));
      if (opt) {
        e.preventDefault();
        cycle(opt, e.shiftKey ? -1 : 1);
      }
    };
    const onFs = () => {
      const on = fsElement() === root.current;
      setIsFs(on);
      if (on) wasFs.current = true;
      else if (wasFs.current) stop("user"); // left fullscreen with Esc or the browser's own control
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    document.addEventListener("webkitfullscreenchange", onFs);
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
      document.removeEventListener("webkitfullscreenchange", onFs);
      html.style.overflow = prevOverflow;
    };
  }, [active, count, options, pattern, step, cycle, poke, stop]);

  // Optional time limit.
  useEffect(() => {
    if (!active || !timeLimitMs) return;
    const end = performance.now() + timeLimitMs;
    const iv = setInterval(() => setRemaining(Math.max(0, end - performance.now())), 1000);
    const to = setTimeout(() => stop("time"), timeLimitMs);
    return () => {
      clearInterval(iv);
      clearTimeout(to);
    };
  }, [active, timeLimitMs, stop]);

  // Unmount: leave fullscreen, drop timers and the wake lock.
  useEffect(() => {
    const el = root.current;
    return () => {
      running.current = false;
      if (hudTimer.current) clearTimeout(hudTimer.current);
      if (el && fsElement() === el) exitFs();
      wake.current?.release().catch(() => {});
      wake.current = null;
    };
  }, []);

  return (
    <div
      ref={root}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={() => step(1)}
      onPointerMove={(e) => { if (e.pointerType === "mouse") poke(); }}
      className={active ? `fixed inset-0 z-[100] h-full w-full select-none overflow-hidden bg-black outline-none ${hud ? "" : "cursor-none"}` : "hidden"}
    >
      {active && pattern && (
        <>
          <PatternCanvas pattern={pattern} opts={values} onStats={onStats} className="absolute inset-0 h-full w-full" />
          <div className={`pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-3 transition-opacity duration-300 sm:p-5 ${hud ? "opacity-100" : "opacity-0"}`}>
            <div
              onClick={(e) => e.stopPropagation()}
              className={`max-w-2xl cursor-default rounded-xl bg-black/80 px-4 py-3 text-left text-sm text-white ${hud ? "pointer-events-auto" : ""}`}
            >
              <p aria-live="polite">
                <span className="mr-2 font-mono text-white/60 tabular">{index + 1}/{count}</span>
                <span className="font-medium">{pattern.name}</span>
                {timeLimitMs ? <span className="ml-2 font-mono text-white/60 tabular">{formatClock(remaining ?? timeLimitMs)} left</span> : null}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-white/80">{pattern.reveals}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {count > 1 && <HudButton onPress={() => step(-1)}>Previous</HudButton>}
                {count > 1 && <HudButton onPress={() => step(1)}>Next</HudButton>}
                {shown.map((o) => (
                  <HudButton key={o.id} onPress={() => cycle(o, 1)}>
                    {o.label}: {o.choices.find((c) => c.value === values[o.id])?.label ?? "—"} <span className="font-mono text-white/60">[{o.key.toUpperCase()}]</span>
                  </HudButton>
                ))}
                {fsOk && !isFs && (
                  <HudButton onPress={goFullscreen}>Go full screen</HudButton>
                )}
                <HudButton onPress={() => stop("user")}>Exit</HudButton>
              </div>
              <p className="mt-2 text-xs text-white/60">
                {count > 1 ? "Arrow keys or space to change pattern, click or tap for the next one. " : ""}Esc to exit.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
