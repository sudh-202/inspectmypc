"use client";

import Link from "@/components/Link";
import { useRef } from "react";
import { Panel, Button, Note } from "@/components/ui";
import Icon from "@/components/Icon";
import { tool } from "@/lib/site";
import { HUB_OPTIONS, HUB_PATTERNS } from "./patterns";
import { OptionControl, PatternList, PatternRunner, useOptions, type RunnerHandle } from "./PatternRunner";

const FOCUSED = ["/screen-uniformity-test/", "/backlight-bleed-test/", "/ghosting-test/", "/color-banding-test/", "/burn-in-test/"];
const ALSO = ["/dead-pixel-test/", "/refresh-rate-test/", "/hdr-check/", "/screen-resolution/"];

function ToolLinks({ paths }: { paths: string[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {paths.map((p) => {
        const t = tool(p);
        return (
          <li key={p}>
            <Link href={p} className="flex h-full items-start gap-3 rounded-lg border border-line bg-bg/60 px-3 py-2.5 transition-colors hover:bg-surface-2">
              <Icon name={t.icon} className="mt-0.5 size-4 shrink-0 text-accent" />
              <span className="min-w-0">
                <span className="block text-sm font-medium">{t.name}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted">{t.blurb}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function ScreenTest() {
  const runner = useRef<RunnerHandle>(null);
  const [values, setOption] = useOptions(HUB_OPTIONS);
  return (
    <div className="space-y-4">
      <Panel
        title={`All ${HUB_PATTERNS.length} test patterns`}
        actions={<Button onClick={() => runner.current?.start(0)}>Start full-screen test</Button>}
      >
        <p className="mb-4 text-sm leading-relaxed">
          Start from the top, or pick any pattern below to open it full screen. Use the arrow keys or space to move between
          patterns, click or tap for the next one, and Esc to exit. The hint and the cursor hide after two seconds so nothing
          sits on top of the pattern.
        </p>
        <div className="mb-5">
          {HUB_OPTIONS.map((o) => (
            <OptionControl key={o.id} option={o} value={values[o.id]} onChange={(v) => setOption(o.id, v)} />
          ))}
        </div>
        <PatternList patterns={HUB_PATTERNS} onPick={(i) => runner.current?.start(i)} />
        <div className="mt-5 space-y-3">
          <Note>
            <strong>Pixel-exact patterns need native resolution.</strong> Lines, checkerboards and the gamma check are drawn one
            device pixel at a time. They only mean something with browser zoom at 100% and the display running at its native
            resolution, with no scaling by the graphics card or the monitor. The gamma reading is approximate even then.
          </Note>
          <Note>
            This is a visual check. A web page can&apos;t measure brightness, color accuracy or response time; it can only put
            known patterns on the screen for you to judge.
          </Note>
        </div>
      </Panel>
      <Panel title="Focused tests">
        <p className="mb-3 text-sm text-muted">Each of these has its own page with extra modes and a guide to what you&apos;re seeing.</p>
        <ToolLinks paths={FOCUSED} />
      </Panel>
      <Panel title="More display checks">
        <ToolLinks paths={ALSO} />
      </Panel>
      <PatternRunner ref={runner} patterns={HUB_PATTERNS} options={HUB_OPTIONS} values={values} onOption={setOption} label="Screen test patterns" />
    </div>
  );
}
