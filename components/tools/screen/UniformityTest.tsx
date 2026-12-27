"use client";

import { useRef } from "react";
import { Panel, Button, Note } from "@/components/ui";
import { UNIFORMITY_OPTIONS, UNIFORMITY_PATTERNS } from "./patterns";
import { OptionControl, PatternList, PatternRunner, useOptions, type RunnerHandle } from "./PatternRunner";

export function UniformityTest() {
  const runner = useRef<RunnerHandle>(null);
  const [values, setOption] = useOptions(UNIFORMITY_OPTIONS);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Panel title="Full-screen tint and uniformity fields" actions={<Button onClick={() => runner.current?.start(0)}>Start with pure white</Button>}>
          <p className="mb-4 text-sm leading-relaxed">
            Each field is one flat color across the whole screen, so any area that looks warmer, pinker, greener or darker than
            the rest is coming from the display, not the picture. Arrow keys or space change field, Esc exits.
          </p>
          <div className="mb-5 space-y-2.5">
            {UNIFORMITY_OPTIONS.map((o) => (
              <OptionControl key={o.id} option={o} value={values[o.id]} onChange={(v) => setOption(o.id, v)} />
            ))}
            <p className="text-xs leading-relaxed text-muted">
              Split view cuts the field into separate tiles with black dividers. Comparing two tiles is much easier than judging a
              slow fade across one big field. The location grid labels areas (A1, B2 and so on) so you can note where a patch sits.
              In full screen, press S and G to change them.
            </p>
          </div>
          <PatternList patterns={UNIFORMITY_PATTERNS} onPick={(i) => runner.current?.start(i)} />
        </Panel>
        <Panel title="Rule out software first">
          <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed">
            <li><strong>Turn off warm-light modes.</strong> Night Light on Windows, Night Shift and True Tone on Apple devices, Eye Comfort or Reading mode on Android, and f.lux all tint the whole screen yellow on purpose.</li>
            <li><strong>Check the monitor&apos;s own menu.</strong> A Warm color temperature, Low Blue Light or Reader preset does the same thing.</li>
            <li><strong>Reset the color profile</strong> to the display&apos;s default or sRGB in your OS color settings.</li>
            <li><strong>Take a screenshot.</strong> If the tint is visible in the screenshot on another device, it&apos;s software. If the screenshot is clean, it&apos;s the panel or its settings.</li>
            <li><strong>Peel or lift any screen protector</strong> or privacy filter at one corner; some add a visible cast.</li>
          </ol>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            A tint that covers the whole screen evenly is nearly always a setting. A patch, band or corner that differs from the
            rest is the panel.
          </p>
        </Panel>
      </div>
      <Note>
        <strong>This is a visual check, not a measurement.</strong>{" "}A website can&apos;t read the color your screen actually
        emits. That takes a colorimeter. What this page does is show perfectly flat fields, so anything uneven you see is real.
      </Note>
      <PatternRunner ref={runner} patterns={UNIFORMITY_PATTERNS} options={UNIFORMITY_OPTIONS} values={values} onOption={setOption} label="Screen uniformity test fields" />
    </div>
  );
}
