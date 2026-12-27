"use client";

import { useRef } from "react";
import Link from "@/components/Link";
import Icon from "@/components/Icon";
import StageHero from "@/components/StageHero";
import { tool } from "@/lib/site";
import { HUB_OPTIONS, HUB_PATTERNS } from "./patterns";
import { OptionControl, PatternCanvas, PatternRunner, useOptions, type RunnerHandle } from "./PatternRunner";
import FaultGallery from "./FaultGallery";

const ALSO = ["/refresh-rate-test/", "/hdr-check/", "/screen-resolution/"];
const STEPS: [string, string, string][] = [
  ["hand", "Wipe it", "A speck of dust looks like a dead pixel."],
  ["maximize", "Native size", "Full resolution, browser zoom at 100%."],
  ["moon", "Dim the room", "Bleed and glow only show in the dark."],
  ["keyboard", "Step through", "Arrow keys, space or a tap. Esc to leave."],
];

/** The whole top of the screen test page: banner, fault pictures and the wall of patterns, sharing one full-screen runner. */
export function ScreenTest() {
  const runner = useRef<RunnerHandle>(null);
  const [values, setOption] = useOptions(HUB_OPTIONS);
  return (
    <>
      <StageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Screen test" }]}
        title="Screen test"
        intro={<>Fill your monitor with {HUB_PATTERNS.length} test patterns and see every flaw it&apos;s hiding.</>}
        img="/images/home/monitor.webp"
        alt="A monitor showing colour bars that light up the desk around it"
      >
        <button type="button" onClick={() => runner.current?.start(0)} className="btn-signal rounded-xl px-6 py-3.5 text-base font-bold">Start full-screen test</button>
        <a href="#patterns" className="rounded-xl border border-line bg-bg/60 px-5 py-3.5 text-base font-semibold hover:border-ink">Pick one pattern</a>
      </StageHero>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ol className="relative z-10 -mt-14 grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-4">
          {STEPS.map(([icon, t, d], i) => (
            <li key={t} className={`flex flex-col gap-2 border-line p-4 sm:p-6 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <Icon name={icon} className="size-8 text-accent" />
              <span className="font-display text-lg font-bold leading-tight">{t}</span>
              <span className="text-sm leading-snug text-muted">{d}</span>
            </li>
          ))}
        </ol>

        <div className="pt-20"><FaultGallery /></div>

        <section id="patterns" className="scroll-mt-20 pt-20">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="text-3xl sm:text-4xl">All {HUB_PATTERNS.length} test patterns</h2>
              <p className="mt-3 text-muted">Tap one to fill the screen with it.</p>
            </div>
            {HUB_OPTIONS.map((o) => <OptionControl key={o.id} option={o} value={values[o.id]} onChange={(v) => setOption(o.id, v)} />)}
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-5 xl:grid-cols-6">
            {HUB_PATTERNS.map((p, i) => (
              <li key={p.id}>
                <button type="button" onClick={() => runner.current?.start(i)} className="group block w-full text-left">
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-md ring-1 ring-line group-hover:ring-2 group-hover:ring-signal">
                    <PatternCanvas pattern={p} opts={values} className="absolute inset-0 h-full w-full" />
                    <span className="absolute inset-0 hidden items-end bg-black/80 p-2.5 text-xs leading-snug text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:flex">{p.reveals}</span>
                  </span>
                  <span className="mt-2 block text-sm font-semibold leading-tight">{p.name}</span>
                  <span className="mt-0.5 block text-xs text-muted">{p.group}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
            Your eyes are the instrument: a web page can draw exact pixels, but can&apos;t measure brightness, colour accuracy or response time. Also useful:{" "}
            {ALSO.map((p, i) => <span key={p}>{i > 0 && ", "}<Link href={p} className="font-semibold text-accent underline underline-offset-4">{tool(p).name}</Link></span>)}.
          </p>
        </section>
      </div>
      <PatternRunner ref={runner} patterns={HUB_PATTERNS} options={HUB_OPTIONS} values={values} onOption={setOption} label="Screen test patterns" />
    </>
  );
}
