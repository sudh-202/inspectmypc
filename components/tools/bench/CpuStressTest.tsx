"use client";

import { useState } from "react";
import { Badge, Button, Note, Panel, Stat } from "@/components/ui";
import { useDevice } from "@/lib/useDevice";
import { CpuStressStore, analyseThrottle } from "@/lib/bench/cpuStress";
import { useBenchStore } from "@/lib/bench/store";
import { fmt, fmtDuration } from "@/lib/bench/util";
import { LineChart, SelectField, WakeBadge } from "./Shared";

const DURATIONS = [
  { value: "60", label: "1 minute" },
  { value: "300", label: "5 minutes" },
  { value: "600", label: "10 minutes" },
  { value: "1800", label: "30 minutes" },
  { value: "0", label: "Until I stop it" },
];

export default function CpuStressTest() {
  const d = useDevice();
  const [store, s] = useBenchStore(() => new CpuStressStore());
  const [threadChoice, setThreadChoice] = useState("all");
  const [duration, setDuration] = useState("300");

  const cores = Math.max(1, Math.min(64, d?.cores ?? 4));
  const threads = threadChoice === "all" ? cores : Math.min(cores, Number(threadChoice) || cores);
  const active = s.phase === "running" || s.phase === "starting";
  const rep = analyseThrottle(s.total);
  const elapsed = s.total.length;
  const now = s.total.length ? s.total[s.total.length - 1] : null;
  const maxThread = Math.max(1e-9, ...s.perThread);
  const threadOptions = [
    { value: "all", label: d?.cores ? `All ${cores} logical processors` : "All logical processors" },
    ...Array.from({ length: Math.max(0, cores - 1) }, (_, i) => ({ value: String(i + 1), label: `${i + 1} thread${i ? "s" : ""}` })),
  ];

  const verdict =
    rep.verdict === "likely" ? { tone: "bad" as const, text: "Likely throttling" }
    : rep.verdict === "possible" ? { tone: "warn" as const, text: "Possible throttling" }
    : rep.verdict === "steady" ? { tone: "ok" as const, text: "Holding steady" }
    : { tone: "neutral" as const, text: active ? "Measuring baseline" : "Not enough data" };

  return (
    <div className="space-y-4">
      {!active && (
        <Note tone="warn">
          This test runs your processor at full load on purpose. Fans will spin up, the case will get warm and a laptop
          on battery will drain quickly. Put laptops on a hard, flat surface and plug them in. Stop the test if the
          machine becomes uncomfortably hot, and don&apos;t leave it running unattended.
        </Note>
      )}

      <Panel title="CPU stress test">
        <div className="grid gap-3 sm:grid-cols-2">
          <SelectField label="Threads to load" value={threadChoice} onChange={setThreadChoice} options={threadOptions} disabled={active || !d} />
          <SelectField label="Duration" value={duration} onChange={setDuration} options={DURATIONS} disabled={active} />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {active ? (
            <Button variant="danger" onClick={() => store.stop()}>Stop</Button>
          ) : (
            <Button onClick={() => store.start(threads, Number(duration) > 0 ? Number(duration) : null)} disabled={!d}>
              {s.total.length ? "Start again" : "Start stress test"}
            </Button>
          )}
          {active && <WakeBadge wake={s.wake} />}
          {(active || s.phase === "done") && <Badge tone={verdict.tone}>{verdict.text}</Badge>}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat
            label="Elapsed"
            value={fmtDuration(elapsed)}
            sub={s.durationSec != null && active ? `${fmtDuration(Math.max(0, s.durationSec - elapsed))} left` : s.threads ? `${s.threads} thread${s.threads === 1 ? "" : "s"}${active ? "" : ", finished"}` : "not started"}
          />
          <Stat label="Throughput now" value={now != null ? fmt(now) : "—"} sub="work units per second" />
          <Stat label="First 10 s" value={rep.baseline != null ? fmt(rep.baseline) : "—"} sub="baseline, units per second" />
          <Stat
            label="Now vs first 10 s"
            value={rep.dropPct != null ? `${rep.dropPct > 0 ? "−" : "+"}${Math.abs(rep.dropPct).toFixed(1)}%` : "—"}
            sub={rep.worstDropPct != null ? `worst 10 s window: ${rep.worstDropPct > 0 ? "−" : "+"}${Math.abs(rep.worstDropPct).toFixed(1)}%` : "needs 20 s of data"}
          />
        </div>

        <div className="mt-5">
          <p className="mb-2 text-xs text-muted">Total throughput over time (all threads, one point per second)</p>
          <LineChart
            series={[{ values: s.total }]}
            label="Total work units per second over the run"
            refLine={rep.baseline != null ? { value: rep.baseline, label: "first 10 s" } : null}
          />
        </div>

        {s.perThread.length > 0 && (
          <div className="mt-5">
            <p className="mb-2 text-xs text-muted">Per-thread throughput, latest second</p>
            <div className="flex h-24 items-end gap-1" role="img" aria-label={`Throughput of each of ${s.perThread.length} threads`}>
              {s.perThread.map((v, i) => (
                <div key={i} className="flex h-full min-w-0 flex-1 items-end rounded-sm bg-surface-2" title={`Thread ${i + 1}: ${fmt(v)} units/s`}>
                  <div className="w-full rounded-sm bg-accent" style={{ height: `${Math.max(2, (v / maxThread) * 100)}%` }} />
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted">
              Uneven bars are normal on processors that mix fast and efficient cores, or when two threads share one
              physical core.
            </p>
          </div>
        )}
      </Panel>

      {s.phase === "error" && <Note tone="bad">The stress test stopped with an error: {s.error}</Note>}
      {s.errors > 0 && (
        <Note tone="bad">
          {fmt(s.errors)} work unit{s.errors === 1 ? "" : "s"} returned a wrong result. Every unit has one correct
          answer, so this means the processor or memory produced a calculation error under load. That is a sign of
          instability: check overclock, undervolt and memory (XMP/EXPO) settings, and cooling.
        </Note>
      )}
      {!s.consistent && <Note tone="bad">Threads disagreed about the reference result at start-up, which points to a calculation error. Treat this machine as unstable under load.</Note>}

      {s.phase === "done" && (
        <Panel title="Summary">
          <p className="text-sm leading-relaxed">
            Ran {s.threads} thread{s.threads === 1 ? "" : "s"} for {fmtDuration(elapsed)}
            {s.endedBy === "user" ? " (stopped by you)" : ""}. Average throughput was {fmt(rep.avg)} units per second.{" "}
            {rep.dropPct == null
              ? "The run was too short to compare against the first 10 seconds; run at least a minute for a throttling check."
              : rep.verdict === "likely"
                ? `Throughput ended ${rep.dropPct.toFixed(1)}% below the first 10 seconds. A sustained drop that large is likely thermal or power-limit throttling. The browser can't read temperatures or clock speed, so confirm it with a hardware monitor.`
                : rep.verdict === "possible"
                  ? `Throughput ended ${rep.dropPct.toFixed(1)}% below the first 10 seconds. That may be mild throttling, or a short turbo boost running out, which is normal.`
                  : `Throughput at the end was within ${Math.abs(rep.dropPct).toFixed(1)}% of the first 10 seconds, so there is no sign of sustained throttling.`}{" "}
            {s.errors === 0 && s.consistent ? "No calculation errors were detected." : ""}
          </p>
        </Panel>
      )}

      <Note>
        A work unit is one fixed batch of integer, floating-point, hashing, sorting, matrix and compression work. The
        amount of work never changes, so a falling line means the CPU got slower. Keep this tab visible: browsers and
        operating systems may give background tabs less processor time, which looks like throttling but isn&apos;t.
      </Note>
    </div>
  );
}
