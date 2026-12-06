"use client";

import { useRef, useState } from "react";
import { Badge, Button, Note, Panel, Stat } from "@/components/ui";
import { useDevice } from "@/lib/useDevice";
import { gpuLabel } from "@/components/tools/DeviceReport";
import { API_LABEL, SCENES, type ApiChoice, type SceneId } from "@/lib/bench/gpu";
import { GpuStressStore, LOAD_LEVELS, analyseGpu, type LoadLevel } from "@/lib/bench/gpuStress";
import { useBenchStore } from "@/lib/bench/store";
import { fmt, fmtDuration } from "@/lib/bench/util";
import { LineChart, RenderStage, SelectField, WakeBadge, useHasWebGPU } from "./Shared";

const DURATIONS = [
  { value: "60", label: "1 minute" },
  { value: "300", label: "5 minutes" },
  { value: "600", label: "10 minutes" },
  { value: "1800", label: "30 minutes" },
  { value: "0", label: "Until I stop it" },
];

export default function GpuStressTest() {
  const d = useDevice();
  const hasWebGPU = useHasWebGPU();
  const [store, s] = useBenchStore(() => new GpuStressStore());
  const [api, setApi] = useState<ApiChoice>("auto");
  const [scene, setScene] = useState<SceneId>("raymarch");
  const [load, setLoad] = useState<LoadLevel>("heavy");
  const [duration, setDuration] = useState("300");
  const mountRef = useRef<HTMLDivElement>(null);

  const active = s.phase === "running" || s.phase === "starting";
  const st = analyseGpu(s.fps, s.workMs, s.refreshHz);
  const elapsed = s.fps.length;
  const fpsNow = s.fps.length ? s.fps[s.fps.length - 1] : null;
  const workNow = s.workMs.length ? s.workMs[s.workMs.length - 1] : null;
  const hasData = s.fps.length > 0;

  const start = () => {
    const mount = mountRef.current;
    if (!mount) return;
    void store.start({ api: api === "webgpu" && !hasWebGPU ? "auto" : api, scene, load, durationSec: Number(duration) > 0 ? Number(duration) : null }, mount);
  };

  const verdict =
    st.verdict === "likely" ? { tone: "bad" as const, text: "Likely throttling" }
    : st.verdict === "possible" ? { tone: "warn" as const, text: "Possible throttling" }
    : st.verdict === "steady" ? { tone: "ok" as const, text: "Frame rate holding" }
    : { tone: "neutral" as const, text: active ? "Measuring first 30 s" : "Not enough data" };

  return (
    <div className="space-y-4">
      {!active && (
        <Note tone="warn">
          This test keeps your graphics hardware under sustained load. Expect fan noise, heat and fast battery drain on
          laptops. Plug in, keep vents clear, and stop if the machine gets uncomfortably hot. If the screen flickers,
          shows artifacts or the driver crashes, stop: that is the instability the test is looking for.
        </Note>
      )}

      <Panel title="GPU stress test">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <RenderStage mountRef={mountRef} idleText="The load scene renders here at 1920 × 1080, scaled to fit." />
          <div className="space-y-3">
            <SelectField label="Load" value={load} onChange={setLoad} disabled={active} options={LOAD_LEVELS.map((l) => ({ value: l.id, label: l.name }))} />
            <SelectField label="Scene" value={scene} onChange={setScene} disabled={active} options={SCENES.map((x) => ({ value: x.id, label: x.name }))} />
            <div className="grid grid-cols-2 gap-3">
              <SelectField label="Duration" value={duration} onChange={setDuration} disabled={active} options={DURATIONS} />
              <SelectField
                label="Graphics API"
                value={api}
                onChange={setApi}
                disabled={active}
                options={[
                  { value: "auto", label: "Auto" },
                  { value: "webgpu", label: "WebGPU", disabled: !hasWebGPU },
                  { value: "webgl2", label: "WebGL 2" },
                ]}
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {active ? (
                <Button variant="danger" onClick={() => store.stop()}>Stop</Button>
              ) : (
                <Button onClick={start} disabled={!d}>{hasData ? "Start again" : "Start stress test"}</Button>
              )}
              {active && <WakeBadge wake={s.wake} />}
              {(active || s.phase === "done") && <Badge tone={verdict.tone}>{verdict.text}</Badge>}
            </div>
            <p className="text-xs text-muted" role="status" aria-live="polite">
              {s.phase === "starting" ? "Measuring the display refresh rate and compiling shaders" : `Detected GPU: ${d ? gpuLabel(d) : "checking"}${s.api ? `. ${active ? "Running" : "Last run"} on ${API_LABEL[s.api]}` : ""}${s.renderer ? ` (${s.renderer})` : ""}.`}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="Elapsed" value={fmtDuration(elapsed)} sub={s.durationSec != null && active ? `${fmtDuration(Math.max(0, s.durationSec - elapsed))} left` : s.refreshHz ? `display at ${fmt(s.refreshHz)} Hz` : hasData ? "run finished" : "not started"} />
          <Stat label="FPS now" value={fpsNow != null ? fmt(fpsNow, 1) : "—"} sub={s.stats ? `average ${fmt(s.stats.avgFps, 1)}` : "frames delivered per second"} />
          <Stat label="1% low / minimum" value={s.stats && s.stats.frames > 1 ? `${fmt(s.stats.low1Fps, 1)} / ${fmt(s.stats.minFps, 1)}` : "—"} sub="FPS, whole run" />
          <Stat label="GPU work per frame" value={workNow != null ? `${fmt(workNow, 1)} ms` : "—"} sub={st.loadPct != null ? `about ${fmt(st.loadPct)}% of each refresh` : "refresh rate not measured"} />
          <Stat label="First 30 s" value={st.baselineFps != null ? fmt(st.baselineFps, 1) : "—"} sub="baseline FPS" />
          <Stat label="Last 30 s" value={st.currentFps != null ? fmt(st.currentFps, 1) : "—"} sub="FPS" />
          <Stat label="Drop vs first 30 s" value={st.dropPct != null ? `${st.dropPct > 0 ? "−" : "+"}${Math.abs(st.dropPct).toFixed(1)}%` : "—"} sub="needs 60 s of data" />
          <Stat label="Context-lost events" value={hasData || active ? s.contextLost : "—"} sub="driver or GPU resets" />
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-2 text-xs text-muted">Frames per second (one point per second)</p>
            <LineChart series={[{ values: s.fps }]} label="Frames per second over the run" formatY={(v) => fmt(v)} refLine={st.baselineFps != null ? { value: st.baselineFps, label: "first 30 s" } : null} />
          </div>
          <div>
            <p className="mb-2 text-xs text-muted">GPU work time per frame, ms (one point per second)</p>
            <LineChart series={[{ values: s.workMs, color: "warn" }]} label="GPU work time per frame over the run" formatY={(v) => `${fmt(v, 1)} ms`} refLine={s.refreshHz ? { value: 1000 / s.refreshHz, label: "one refresh" } : null} />
          </div>
        </div>
      </Panel>

      {s.phase === "error" && <Note tone="bad">The stress test couldn&apos;t run. {s.error}</Note>}
      {s.note && hasData && <Note tone="warn">{s.note}</Note>}
      {s.software && (active || hasData) && <Note tone="warn">The browser is rendering in software on the CPU ({s.renderer}), so this is loading the processor, not the graphics card. Turn on hardware acceleration in the browser settings.</Note>}
      {active && s.phase === "running" && s.refreshHz == null && (
        <Note tone="warn">
          Before the load started the browser was delivering fewer than 20 animation frames per second, which usually
          means this window is covered, minimised or in a power-saving mode. The frame rates below will reflect that
          limit, not your GPU. Bring the window to the front and start again.
        </Note>
      )}
      {s.endedBy === "hidden" && <Note tone="warn">The test stopped because the tab was hidden. Browsers stop drawing hidden tabs, so the load and the measurements would no longer be real. Keep the tab in front and start again.</Note>}
      {s.endedBy === "lost" && <Note tone="bad">The graphics context was lost and the browser didn&apos;t restore it within 10 seconds, so the test stopped. A context that dies under load is a sign of driver or hardware instability.</Note>}
      {s.contextLost > 0 && s.endedBy !== "lost" && (
        <Note tone="bad">
          The graphics context was lost {s.contextLost} time{s.contextLost === 1 ? "" : "s"} during this run and had to be rebuilt.
          That means the driver reset or the GPU stopped responding under load: update the graphics driver, check temperatures, and remove any overclock or undervolt.
        </Note>
      )}
      {active && hasData && s.fps.length >= 10 && st.loadPct != null && !st.saturated && (
        <Note>
          Your GPU finishes each frame in about {fmt(st.loadPct)}% of a screen refresh at this load, so it has headroom and
          isn&apos;t fully stressed. A steady frame rate here doesn&apos;t prove much. Stop and pick a heavier load for a real stress test.
        </Note>
      )}

      {s.phase === "done" && s.stats && (
        <Panel title="Stability summary">
          <p className="text-sm leading-relaxed">
            Ran for {fmtDuration(elapsed)}{s.endedBy === "user" ? " (stopped by you)" : ""} on {s.api ? API_LABEL[s.api] : "the GPU"}.
            Average {fmt(s.stats.avgFps, 1)} FPS, 1% low {fmt(s.stats.low1Fps, 1)} FPS, slowest frame {fmt(s.stats.maxMs, 1)} ms.{" "}
            {st.dropPct == null
              ? "The run was shorter than a minute, so there is no comparison against the first 30 seconds."
              : st.verdict === "likely"
                ? `The frame rate ended ${st.dropPct.toFixed(1)}% below the first 30 seconds. A sustained drop that large is likely thermal or power throttling; the browser can't read GPU temperature, so confirm with a hardware monitor.`
                : st.verdict === "possible"
                  ? `The frame rate ended ${st.dropPct.toFixed(1)}% below the first 30 seconds, which may be mild throttling.`
                  : `The frame rate at the end was within ${Math.abs(st.dropPct).toFixed(1)}% of the first 30 seconds.`}{" "}
            {st.loadPct != null && !st.saturated ? "The GPU was not saturated at this load, so repeat with a heavier one before drawing conclusions. " : ""}
            {s.contextLost === 0 ? "No context-lost events." : ""}
          </p>
        </Panel>
      )}

      <Note>
        The scene is drawn once per screen refresh, and after each frame the page waits for the GPU to confirm it has
        finished. That gives the delivered frame rate and the GPU work time per frame. When the work time is longer
        than one refresh the GPU is saturated, and a falling frame rate then means the GPU itself slowed down.
      </Note>
    </div>
  );
}
