"use client";

import { useRef } from "react";
import { Panel, Button, Note } from "@/components/ui";
import { BLEED_OPTIONS, BLEED_PATTERNS } from "./patterns";
import { OptionControl, PatternList, PatternRunner, useOptions, type RunnerHandle } from "./PatternRunner";

export function BacklightBleedTest() {
  const runner = useRef<RunnerHandle>(null);
  const [values, setOption] = useOptions(BLEED_OPTIONS);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Panel title="Full-screen black and dark fields" actions={<Button onClick={() => runner.current?.start(0)}>Start black screen</Button>}>
          <p className="mb-4 text-sm leading-relaxed">
            The screen goes fully black, then steps through very dark greys. The on-screen hint and the cursor disappear after
            two seconds so the only light left is whatever the panel leaks. Arrow keys or space change field, Esc exits.
          </p>
          <div className="mb-5 space-y-2.5">
            {BLEED_OPTIONS.map((o) => (
              <OptionControl key={o.id} option={o} value={values[o.id]} onChange={(v) => setOption(o.id, v)} />
            ))}
            <p className="text-xs leading-relaxed text-muted">
              Corner markers draw dim brackets at the exact corners and edge midpoints, which helps you find the panel edge in the
              dark and gives a photo something to focus on. Press M in full screen to switch them.
            </p>
          </div>
          <PatternList patterns={BLEED_PATTERNS} onPick={(i) => runner.current?.start(i)} />
        </Panel>
        <Panel title="Set up the room first">
          <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed">
            <li><strong>Darken the room</strong> and give your eyes a minute to adjust. Bleed is invisible in daylight.</li>
            <li><strong>Let the screen warm up</strong> for ten minutes or so; bleed can change as the panel reaches temperature.</li>
            <li><strong>Check at about 50% brightness first.</strong> That&apos;s close to normal use. Then repeat at 100% to see the worst case.</li>
            <li><strong>Look straight on</strong> from your normal sitting distance.</li>
            <li><strong>Then move your head</strong> side to side and up and down. Light that shifts or fades as you move is IPS glow; light that stays put is bleed.</li>
            <li><strong>Turn off local dimming and dynamic contrast</strong> if the screen has them, or use the near-black field. Both can switch the backlight off on pure black.</li>
          </ol>
        </Panel>
      </div>
      <Note>
        <strong>Photos exaggerate bleed.</strong>{" "}A phone camera in a dark room raises its exposure and makes faint glow look
        dramatic. Judge with your eyes; if you photograph it for a return, lock the exposure so the picture matches what you see.
      </Note>
      <PatternRunner ref={runner} patterns={BLEED_PATTERNS} options={BLEED_OPTIONS} values={values} onOption={setOption} label="Backlight bleed test fields" />
    </div>
  );
}
