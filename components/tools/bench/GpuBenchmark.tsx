"use client";

import { useRef, useState } from "react";
import { Badge, Button, Note, Panel, Stat } from "@/components/ui";
import { useDevice } from "@/lib/useDevice";
import { gpuLabel } from "@/components/tools/DeviceReport";
import { API_LABEL, RENDER_H, RENDER_W, SCENES, type ApiChoice } from "@/lib/bench/gpu";
import { GPU_HISTORY_KEY, GPU_REFERENCE_FPS, GpuBenchStore, gpuSummary, type GpuResult } from "@/lib/bench/gpuBench";
import { useBenchStore, useHistory } from "@/lib/bench/store";
import { fmt } from "@/lib/bench/util";
import { CopyButton, HistoryPanel, LineChart, RenderStage, RunStatus, ScoreBars, SelectField, useHasWebGPU, type RefScore } from "./Shared";

function shortDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

/**
 * GPU benchmark tool. `reference` is an optional list of `{ label, score }`
 * on this page's own scale, from a real, credited source; without it the
 * comparison shows the visitor's earlier runs.
 */
export default function GpuBenchmark({ reference }: { reference?: RefScore[] }) {
  const d = useDevice();
  const hasWebGPU = useHasWebGPU();
  const [store, s] = useBenchStore(() => new GpuBenchStore());
  const history = useHistory<GpuResult>(GPU_HISTORY_KEY);
  const [api, setApi] = useState<ApiChoice>("auto");
  const mountRef = useRef<HTMLDivElement>(null);
  const active = s.phase === "running" || s.phase === "starting";
  const r = active ? null : s.result;

  const start = () => {
    const mount = mountRef.current;
    if (mount) void store.start(api === "webgpu" && !hasWebGPU ? "auto" : api, mount);
  };

  const bars = r
    ? [
        { key: "you", label: `This run (${API_LABEL[r.api]})`, value: r.score, highlight: true },
        ...(reference?.length
          ? reference.map((x, i) => ({ key: "ref" + i, label: x.label, value: x.score }))
          : history.filter((h) => h.date !== r.date).slice(0, 5).map((h) => ({ key: h.date, label: `${shortDate(h.date)} (${API_LABEL[h.api]})`, value: h.score }))),
      ].sort((a, b) => b.value - a.value)
    : [];

  return (
    <div className="space-y-4">
      <Panel title="GPU benchmark">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <RenderStage mountRef={mountRef} idleText={`The three scenes render here at ${RENDER_W} × ${RENDER_H}, scaled to fit.`} />
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Score" value={r ? fmt(r.score) : "—"} sub={`1000 = ${GPU_REFERENCE_FPS} FPS in every scene`} />
              <Stat label={active ? "Current FPS" : "API used"} value={active ? (s.liveFps != null ? fmt(s.liveFps, 1) : "—") : r ? API_LABEL[r.api] : "—"} sub={active ? "uncapped" : "this run"} mono={active} />
            </div>
            <Stat label="Detected GPU" value={d ? gpuLabel(d) : "—"} sub={s.renderer && (active || r) ? `Render context reports: ${s.renderer}` : "from your browser's WebGL renderer string"} mono={false} />
            <SelectField
              label="Graphics API"
              value={api}
              onChange={setApi}
              disabled={active}
              options={[
                { value: "auto", label: hasWebGPU ? "Auto (WebGPU, falls back to WebGL 2)" : "Auto (WebGL 2; WebGPU not available here)" },
                { value: "webgpu", label: "WebGPU", disabled: !hasWebGPU },
                { value: "webgl2", label: "WebGL 2" },
              ]}
            />
            <div className="flex flex-wrap items-center gap-3">
              {active ? (
                <Button variant="danger" onClick={() => store.stop()}>Stop</Button>
              ) : (
                <Button onClick={start} disabled={!d}>{s.result ? "Run again" : "Start benchmark (about 25 s)"}</Button>
              )}
              {r && <CopyButton getText={() => gpuSummary(r)}>Copy result summary</CopyButton>}
            </div>
          </div>
        </div>
        {active && <RunStatus step={s.step} progress={s.progress} />}
        <p className="mt-4 text-xs text-muted">
          Keep this tab in front and the laptop plugged in. The run is cancelled if the tab is hidden, because browsers
          slow down rendering in background tabs.
        </p>
      </Panel>

      {s.phase === "error" && <Note tone="bad">The benchmark couldn&apos;t finish. {s.error}</Note>}
      {s.note && (active || r) && <Note tone="warn">{s.note}</Note>}
      {s.software && (active || r) && (
        <Note tone="warn">
          This browser is rendering in software on the CPU ({s.renderer}), so the result says nothing about your
          graphics card. Turn on hardware acceleration in the browser settings and update the graphics driver.
        </Note>
      )}

      <Panel title="Scene results">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="text-left text-muted">
              <tr>
                <th className="py-1.5 pr-4 font-medium">Scene</th>
                <th className="pr-4 text-right font-medium">Average FPS</th>
                <th className="pr-4 text-right font-medium">1% low</th>
                <th className="pr-4 text-right font-medium">Slowest frame</th>
                <th className="pr-4 text-right font-medium">Frames</th>
                <th className="text-right font-medium">Score</th>
              </tr>
            </thead>
            <tbody>
              {SCENES.map((sc, i) => {
                const live = s.scenes.find((x) => x.id === sc.id);
                const saved = r?.scenes.find((x) => x.id === sc.id);
                const avg = live?.avgFps ?? saved?.avgFps;
                const low = live?.low1Fps ?? saved?.low1Fps;
                const score = live?.score ?? saved?.score;
                return (
                  <tr key={sc.id} className="border-t border-line align-top">
                    <td className="py-2 pr-4">
                      <span className="font-medium">{i + 1}. {sc.name}</span>
                      <span className="block text-xs text-muted">{sc.detail}</span>
                    </td>
                    <td className="pr-4 pt-2 text-right font-mono tabular">{avg != null ? fmt(avg, 1) : "—"}</td>
                    <td className="pr-4 pt-2 text-right font-mono tabular">{low != null ? fmt(low, 1) : "—"}</td>
                    <td className="pr-4 pt-2 text-right font-mono tabular">{live ? `${fmt(live.maxMs, 1)} ms` : "—"}</td>
                    <td className="pr-4 pt-2 text-right font-mono tabular">{live ? fmt(live.frames) : "—"}</td>
                    <td className="pt-2 text-right font-mono tabular">{score != null ? fmt(score) : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {s.scenes.length > 0 && (
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {s.scenes.map((sc) => (
              <div key={sc.id}>
                <p className="mb-2 text-xs text-muted">{SCENES.find((x) => x.id === sc.id)?.name}: frame time, ms</p>
                <LineChart series={[{ values: sc.times }]} label={`Frame times for ${sc.id}`} formatY={(v) => `${fmt(v, 1)} ms`} className="h-28" />
              </div>
            ))}
          </div>
        )}
        <p className="mt-4 text-xs text-muted">
          Scene score = 1000 × average FPS ÷ {GPU_REFERENCE_FPS}. The overall score is the geometric mean of the three
          scene scores. 1% low is the average frame rate across the slowest 1% of frames.
        </p>
      </Panel>

      {r && (
        <Panel title={reference?.length ? "How this run compares" : "This run against your earlier runs"}>
          <ScoreBars items={bars} />
          {!reference?.length && bars.length < 2 && <p className="mt-3 text-xs text-muted">Run it again later, or with the other graphics API, and both runs will be listed here.</p>}
        </Panel>
      )}

      <Note>
        How the frame rate is measured: a browser normally draws once per screen refresh, which would cap every fast GPU
        at 60, 120 or 144 FPS. This test draws frames back to back instead and, after each one, waits until the GPU
        confirms it has finished (a one-pixel read-back in WebGL 2,{" "}<code className="font-mono text-[0.85em]">onSubmittedWorkDone</code>{" "}in
        WebGPU). The frame time is the time from sending a frame to that confirmation, so it isn&apos;t limited by
        your monitor. It still includes browser overhead, so it is not comparable with 3DMark or in-game frame rates.
      </Note>

      <HistoryPanel
        storageKey={GPU_HISTORY_KEY}
        rows={history}
        columns={[
          { head: "Score", cell: (h) => fmt(h.score) },
          ...SCENES.map((sc, i) => ({ head: `Scene ${i + 1} FPS`, cell: (h: GpuResult) => fmt(h.scenes.find((x) => x.id === sc.id)?.avgFps, 1) })),
          { head: "API", cell: (h) => <Badge>{API_LABEL[h.api] ?? h.api}</Badge> },
        ]}
      />
    </div>
  );
}
