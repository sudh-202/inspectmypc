"use client";

import { useCallback, useRef, useState } from "react";
import { Panel, Stat, Button, Note } from "@/components/ui";
import { GHOST_OPTIONS, GHOST_PATTERNS, GHOST_SPEEDS } from "./patterns";
import { OptionControl, PatternCanvas, PatternRunner, useOptions, type CanvasStats, type RunnerHandle } from "./PatternRunner";

const COMMON_HZ = [24, 30, 48, 50, 60, 72, 75, 85, 90, 100, 120, 144, 160, 165, 170, 175, 180, 200, 240, 280, 300, 360, 480, 500, 540];

/** Snap to a common refresh rate when the measurement is within 1.5% of one. */
function snapHz(hz: number): number {
  const near = COMMON_HZ.reduce((a, b) => (Math.abs(b - hz) < Math.abs(a - hz) ? b : a));
  return Math.abs(near - hz) / near < 0.015 ? near : Math.round(hz * 10) / 10;
}

const SPEED = GHOST_OPTIONS[0];

export function GhostingTest() {
  const runner = useRef<RunnerHandle>(null);
  const [values, setOption] = useOptions(GHOST_OPTIONS);
  const [scene, setScene] = useState(0);
  const [full, setFull] = useState(false);
  const [stats, setStats] = useState<CanvasStats>({ hz: 0, late: 0 });

  const onStats = useCallback((s: CanvasStats) => {
    setStats((prev) => (Math.abs(prev.hz - s.hz) < 0.05 && prev.late === s.late ? prev : s));
  }, []);
  const onExit = useCallback(() => setFull(false), []);

  const speed = Number(values.speed) || 8;
  const paused = values.pause === "on";
  const hz = stats.hz ? snapHz(stats.hz) : null;

  return (
    <div className="space-y-4">
      <Panel
        title="Moving targets"
        actions={<Button onClick={() => { setFull(true); runner.current?.start(scene); }}>Open full screen</Button>}
      >
        <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Scene">
          {GHOST_PATTERNS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={i === scene}
              onClick={() => setScene(i)}
              className={`rounded-full px-3 py-1 text-sm transition-colors ${i === scene ? "bg-accent text-on-accent" : "border border-line bg-surface hover:bg-surface-2"}`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <p className="mb-3 text-sm leading-relaxed text-muted">{GHOST_PATTERNS[scene].reveals}</p>
        <div className="relative h-[22rem] overflow-hidden rounded-lg border border-line bg-black sm:h-[26rem]">
          {/* Only one canvas animates at a time: the inline one pauses while the full-screen runner is open. */}
          {!full && <PatternCanvas pattern={GHOST_PATTERNS[scene]} opts={values} onStats={onStats} className="absolute inset-0 h-full w-full" />}
        </div>
        <div className="mt-4 space-y-2.5">
          <OptionControl option={SPEED} value={values.speed} onChange={(v) => setOption("speed", v)} />
          {stats.hz > 0 && (
            <p className="font-mono text-xs text-muted tabular">
              At {hz} Hz: {GHOST_SPEEDS.map((s) => Math.round(s * stats.hz).toLocaleString()).join(" · ")} px/s
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" onClick={() => setOption("pause", paused ? "off" : "on")}>{paused ? "Resume motion" : "Pause motion"}</Button>
            <span className="text-xs text-muted">In full screen: S changes speed (Shift+S goes back), P pauses, arrow keys change scene.</span>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Measured refresh rate" value={hz ? `${hz} Hz` : "…"} sub={stats.hz ? `raw ${stats.hz.toFixed(2)} Hz` : "Timing frames"} />
          <Stat label="Speed per frame" value={`${speed} px`} sub="Device pixels" />
          <Stat label="Speed per second" value={stats.hz ? `${Math.round(speed * stats.hz).toLocaleString()} px/s` : "…"} sub="Speed × refresh rate" />
          <Stat label="Late frames" value={stats.late} sub="Since this scene started" />
        </div>
      </Panel>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="How to look">
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
            <li>Follow one block with your eyes as it crosses the screen, the way you&apos;d track an enemy in a game.</li>
            <li>The thin bar behind each block is a second, sharper edge. If it turns into a wide smear, pixels are slow on that transition.</li>
            <li>Change your monitor&apos;s overdrive setting (often called Response Time, Overdrive, Trace Free or AMA) and watch the same lane. Pick the highest setting that doesn&apos;t add a halo.</li>
            <li>Repeat at the refresh rate you actually use. Overdrive that looks clean at 144 Hz can overshoot at 60 Hz, and the other way round.</li>
          </ul>
        </Panel>
        <Panel title="The frame-skip strip">
          <p className="text-sm leading-relaxed">
            The strip along the bottom lights one cell per frame, in order. The late-frame counter adds up frames the browser
            delivered late, which shows as a hitch in the motion and is a computer problem, not a monitor one.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed">
            To check whether the monitor itself drops frames, for example after overclocking its refresh rate, photograph the
            strip with a slow shutter (around 1/10 s). The lit cells in the photo should form one unbroken run. A gap means the
            display skipped a frame the computer sent.
          </p>
        </Panel>
      </div>
      <Note>
        <strong>This doesn&apos;t measure response time.</strong>{" "}No web page can give you a figure in milliseconds; that needs a
        light sensor on the panel. What you get here is motion that moves an exact whole number of pixels every frame, so any
        trail, smear or halo you see comes from the display.
      </Note>
      <PatternRunner
        ref={runner}
        patterns={GHOST_PATTERNS}
        options={GHOST_OPTIONS}
        values={values}
        onOption={setOption}
        onStats={onStats}
        onExit={onExit}
        label="Ghosting and motion blur test"
      />
    </div>
  );
}
