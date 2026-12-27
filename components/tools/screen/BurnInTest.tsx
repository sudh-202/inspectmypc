"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { Panel, Button, Note } from "@/components/ui";
import { BURN_PATTERNS, REFRESHER_NOISE, REFRESHER_SWEEP, SWEEP_SECONDS } from "./patterns";
import { PatternList, PatternRunner, type ExitReason, type RunnerHandle } from "./PatternRunner";

const MINUTES = [5, 10, 30, 60];
const MODES = [
  { id: "sweep", name: "Slow color sweep", detail: `One full-screen color every ${SWEEP_SECONDS} seconds. The gentler option.`, pattern: REFRESHER_SWEEP },
  { id: "noise", name: "Color noise", detail: "Random colored static that changes every frame. Flickers quickly.", pattern: REFRESHER_NOISE },
] as const;

const chip = (on: boolean) =>
  `rounded-full px-3 py-1 text-sm transition-colors ${on ? "bg-accent text-on-accent" : "border border-line bg-surface hover:bg-surface-2"}`;

export function BurnInTest() {
  const fields = useRef<RunnerHandle>(null);
  const refresher = useRef<RunnerHandle>(null);
  const [mode, setMode] = useState(0);
  const [minutes, setMinutes] = useState(10);
  const [agreed, setAgreed] = useState(false);
  const [outcome, setOutcome] = useState<ExitReason | null>(null);

  const refresherPatterns = useMemo(() => [MODES[mode].pattern], [mode]);
  const onRefresherExit = useCallback((reason: ExitReason) => setOutcome(reason), []);

  return (
    <div className="space-y-4">
      <Panel title="Retention check" actions={<Button onClick={() => fields.current?.start(0)}>Start with 50% grey</Button>}>
        <p className="mb-4 text-sm leading-relaxed">
          Flat full-screen fields make leftover images easy to see. Look for the ghost of anything that sits still on your
          screen for hours: the taskbar or dock, browser tabs, a channel logo, a game HUD, the clock. Arrow keys or space change
          field, Esc exits.
        </p>
        <PatternList patterns={BURN_PATTERNS} onPick={(i) => fields.current?.start(i)} />
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Found an outline? Leave the screen on something else, or off, for an hour and test again. If the outline has faded it
          was temporary retention. If it&apos;s identical the next day, it&apos;s burn-in.
        </p>
      </Panel>

      <Panel title="Pixel refresher (optional)">
        <Note tone="warn">
          <strong>Photosensitivity warning.</strong>{" "}This fills the whole screen with changing colors or rapidly flickering
          static. Don&apos;t run it if you or anyone who can see the screen has photosensitive epilepsy or is sensitive to
          flashing light. Stop straight away if you feel dizzy or unwell: press Esc, or look away and close the tab.
        </Note>
        <div className="mt-4 space-y-2 text-sm leading-relaxed">
          <p>
            <strong>What it can do:</strong>{" "}exercising every pixel for a while may help temporary image retention on an LCD clear
            sooner. Often just using the screen normally, or switching it off, works as well.
          </p>
          <p>
            <strong>What it can&apos;t do:</strong>{" "}it will not repair permanent OLED burn-in. Burn-in is worn subpixels, and
            driving them harder wears them more. For an OLED, use the panel refresh or pixel refresh built into the TV or monitor,
            which measures and compensates for wear in a way a web page can&apos;t.
          </p>
        </div>
        <div className="mt-5 space-y-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="text-sm text-muted">Pattern</span>
            <div role="group" aria-label="Refresher pattern" className="flex flex-wrap gap-1.5">
              {MODES.map((m, i) => (
                <button key={m.id} type="button" aria-pressed={i === mode} onClick={() => setMode(i)} className={chip(i === mode)}>{m.name}</button>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted">{MODES[mode].detail}</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="text-sm text-muted">Run for</span>
            <div role="group" aria-label="Duration" className="flex flex-wrap gap-1.5">
              {MINUTES.map((m) => (
                <button key={m} type="button" aria-pressed={m === minutes} onClick={() => setMinutes(m)} className={chip(m === minutes)}>{m} min</button>
              ))}
            </div>
          </div>
          <label className="flex items-start gap-2.5 text-sm leading-relaxed">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 size-4 accent-[var(--accent)]" />
            <span>I&apos;ve read the warning, and nobody sensitive to flashing light can see this screen.</span>
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <Button disabled={!agreed} onClick={() => { setOutcome(null); refresher.current?.start(0); }}>
              Start pixel refresher ({minutes} min)
            </Button>
            <span className="text-xs text-muted">It never starts on its own. Esc or a tap on Exit stops it at any time.</span>
          </div>
          {outcome === "time" && <Note tone="ok">The refresher ran for the full {minutes} minutes. Run the retention check again to see whether anything changed.</Note>}
          {outcome === "user" && <Note>Refresher stopped early.</Note>}
        </div>
      </Panel>

      <Note>
        <strong>What a browser can&apos;t tell you.</strong>{" "}This page can&apos;t detect burn-in or measure how worn a panel is.
        It shows flat fields; you do the looking.
      </Note>

      <PatternRunner ref={fields} patterns={BURN_PATTERNS} label="Burn-in test fields" />
      <PatternRunner ref={refresher} patterns={refresherPatterns} timeLimitMs={minutes * 60_000} onExit={onRefresherExit} label="Pixel refresher" />
    </div>
  );
}
