"use client";

import { useRef, useState } from "react";
import { Panel, Button, Note } from "@/components/ui";
import { BANDING_OPTIONS, BANDING_PATTERNS } from "./patterns";
import { OptionControl, PatternCanvas, PatternList, PatternRunner, useOptions, type RunnerHandle } from "./PatternRunner";

const STEPS = BANDING_OPTIONS[0];

export function BandingTest() {
  const runner = useRef<RunnerHandle>(null);
  const [values, setOption] = useOptions(BANDING_OPTIONS);
  const [sel, setSel] = useState(0);
  const pattern = BANDING_PATTERNS[sel];
  return (
    <div className="space-y-4">
      <Panel title="Gradient preview" actions={<Button onClick={() => runner.current?.start(sel)}>Open full screen</Button>}>
        <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Gradient">
          {BANDING_PATTERNS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={i === sel}
              onClick={() => setSel(i)}
              className={`rounded-full px-3 py-1 text-sm transition-colors ${i === sel ? "bg-accent text-on-accent" : "border border-line bg-surface hover:bg-surface-2"}`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div className="relative h-44 overflow-hidden rounded-lg border border-line bg-black sm:h-56">
          <PatternCanvas pattern={pattern} opts={values} className="absolute inset-0 h-full w-full" />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">{pattern.reveals}</p>
        <div className="mt-4 space-y-2.5">
          <OptionControl option={STEPS} value={values.steps} onChange={(v) => setOption("steps", v)} />
          <p className="text-xs leading-relaxed text-muted">
            At 256 steps every band is exactly one 8-bit level, drawn on a canvas so the browser adds no dithering of its own. The
            64 and 32 settings show what coarser steps look like, for comparison. On the dark 0 to 32 gradients the three settings
            use every level, every 4th and every 8th. In full screen, press S to switch.
          </p>
        </div>
      </Panel>
      <Panel title="All gradients">
        <PatternList patterns={BANDING_PATTERNS} onPick={(i) => { setSel(i); runner.current?.start(i); }} />
      </Panel>
      <Note>
        <strong>How to compare.</strong>{" "}View the 256-step gradient full screen. If it looks as stepped as the 64-step version,
        something between this page and the panel is throwing away levels. If you can only see steps when you switch to 64 or
        32, your display chain is showing all 8 bits. Wide, evenly spaced steps in the dark 0 to 32 gradient are normal: they
        really are single levels stretched across the screen.
      </Note>
      <Note>
        <strong>This page is 8-bit.</strong>{" "}A web canvas is 8-bit sRGB, so it has 256 levels per channel and no more. It can
        show whether your screen handles 8-bit cleanly; it can&apos;t prove a display is 10-bit.
      </Note>
      <PatternRunner ref={runner} patterns={BANDING_PATTERNS} options={BANDING_OPTIONS} values={values} onOption={setOption} label="Color banding test gradients" />
    </div>
  );
}
