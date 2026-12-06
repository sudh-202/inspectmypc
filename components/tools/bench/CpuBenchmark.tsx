"use client";

import { Badge, Button, Note, Panel, Stat } from "@/components/ui";
import { useDevice } from "@/lib/useDevice";
import { CPU_HISTORY_KEY, CpuBenchStore, cpuSummary, workloadScore, type CpuResult } from "@/lib/bench/cpuBench";
import { WORKLOADS } from "@/lib/bench/cpuWorker";
import { useBenchStore, useHistory } from "@/lib/bench/store";
import { fmt, fmtAuto, ratio } from "@/lib/bench/util";
import { CopyButton, HistoryPanel, RunStatus, ScoreBars, type RefScore } from "./Shared";

function shortDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

/**
 * CPU benchmark tool.
 *
 * `reference` / `referenceMulti` are optional lists of `{ label, score }` to
 * draw beside the visitor's score. They must be scores from this same test
 * (this page's points), from a real, credited source. With none passed, the
 * comparison shows the visitor's own earlier runs.
 */
export default function CpuBenchmark({ reference, referenceMulti }: { reference?: RefScore[]; referenceMulti?: RefScore[] }) {
  const d = useDevice();
  const [store, s] = useBenchStore(() => new CpuBenchStore());
  const history = useHistory<CpuResult>(CPU_HISTORY_KEY);
  const running = s.phase === "running";
  const r = s.result;
  const show = running ? null : r;

  const compare = (kind: "single" | "multi", refs: RefScore[] | undefined) => {
    if (!r) return [];
    const mine = { key: "you", label: "This run", value: r[kind], highlight: true };
    const others = refs?.length
      ? refs.map((x, i) => ({ key: "ref" + i, label: x.label, value: x.score }))
      : history.filter((h) => h.date !== r.date).slice(0, 5).map((h) => ({ key: h.date, label: shortDate(h.date), value: h[kind] }));
    return [mine, ...others].sort((a, b) => b.value - a.value);
  };
  const singleBars = compare("single", reference);
  const multiBars = compare("multi", referenceMulti);

  return (
    <div className="space-y-4">
      <Panel title="CPU benchmark">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="Single-thread score" value={show ? fmt(show.single) : "—"} sub="points, 1000 = reference run" />
          <Stat label="Multi-thread score" value={show ? fmt(show.multi) : "—"} sub={show ? `${show.threads} threads` : "all logical processors"} />
          <Stat label="Multi ÷ single" value={show ? `${show.scaling.toFixed(2)}×` : "—"} sub="scaling ratio" />
          <Stat label="Logical processors" value={d?.cores ?? "—"} sub="reported by the browser" />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {running ? (
            <Button variant="danger" onClick={() => store.stop()}>Stop</Button>
          ) : (
            <Button onClick={() => void store.start()} disabled={!d}>{r ? "Run again" : "Start benchmark (about 25 s)"}</Button>
          )}
          {r && !running && <CopyButton getText={() => cpuSummary(r)}>Copy result summary</CopyButton>}
          {r && !running && <Badge tone={r.verified ? "ok" : "warn"}>{r.verified ? "Checksums verified" : "Checksum mismatch"}</Badge>}
        </div>
        {running && <RunStatus step={s.step} progress={s.progress} />}
        <p className="mt-4 text-xs text-muted">
          Plug in a laptop, close heavy tabs and apps, and keep this tab in front. Every workload runs for 1.5 seconds
          after a short warm-up, first on one thread, then on every logical processor at once.
        </p>
      </Panel>

      {s.phase === "error" && <Note tone="bad">The benchmark couldn&apos;t finish: {s.error}</Note>}
      {r && !r.verified && !running && (
        <Note tone="warn">
          At least one workload returned a different answer from the expected one. These tests are deterministic, so
          that usually points to an unstable overclock or memory setting, or occasionally a browser bug. Treat this
          score as unreliable.
        </Note>
      )}

      <Panel title="Per-workload results">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead className="text-left text-muted">
              <tr>
                <th className="py-1.5 pr-4 font-medium">Workload</th>
                <th className="pr-4 text-right font-medium">Single ops/s</th>
                <th className="pr-4 text-right font-medium">Single score</th>
                <th className="pr-4 text-right font-medium">Multi ops/s</th>
                <th className="pr-4 text-right font-medium">Multi score</th>
                <th className="text-right font-medium">Scaling</th>
              </tr>
            </thead>
            <tbody>
              {WORKLOADS.map((w) => {
                const done = show?.workloads.find((x) => x.id === w.id);
                const single = running ? s.live[w.id]?.single : done?.single;
                const multi = running ? s.live[w.id]?.multi : done?.multi;
                return (
                  <tr key={w.id} className="border-t border-line align-top">
                    <td className="py-2 pr-4">
                      <span className="font-medium">{w.name}</span>
                      <span className="block text-xs text-muted">{w.detail}</span>
                    </td>
                    <td className="pr-4 pt-2 text-right font-mono tabular">{single != null ? fmtAuto(single) : "—"}</td>
                    <td className="pr-4 pt-2 text-right font-mono tabular">{single != null ? fmt(workloadScore(w.id, single)) : "—"}</td>
                    <td className="pr-4 pt-2 text-right font-mono tabular">{multi != null ? fmtAuto(multi) : "—"}</td>
                    <td className="pr-4 pt-2 text-right font-mono tabular">{multi != null ? fmt(workloadScore(w.id, multi)) : "—"}</td>
                    <td className="pt-2 text-right font-mono tabular">{single != null && multi != null ? `${ratio(multi, single).toFixed(2)}×` : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">
          One operation is one complete pass of that workload (for example one sieve of a million numbers). Workload
          score = 1000 × your operations per second ÷ the reference run&apos;s. The overall scores are the geometric
          mean of the six workload scores, so no single test dominates.
        </p>
      </Panel>

      {r && !running && (
        <Panel title={reference?.length || referenceMulti?.length ? "How this run compares" : "This run against your earlier runs"}>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="mb-2 text-xs text-muted">Single-thread score</p>
              <ScoreBars items={singleBars} />
            </div>
            <div>
              <p className="mb-2 text-xs text-muted">Multi-thread score</p>
              <ScoreBars items={multiBars} />
            </div>
          </div>
          {!reference?.length && !referenceMulti?.length && singleBars.length < 2 && (
            <p className="mt-3 text-xs text-muted">Run the test again later, or after changing a setting, and both runs will be listed here.</p>
          )}
        </Panel>
      )}

      <Note>
        These points only mean something on this page. They come from JavaScript running in your browser, so they are
        not comparable with Cinebench, Geekbench or PassMark numbers, and a different browser on the same PC will
        score differently. Use them to compare your own runs, or two machines in the same browser.
      </Note>

      <HistoryPanel
        storageKey={CPU_HISTORY_KEY}
        rows={history}
        columns={[
          { head: "Single", cell: (h) => fmt(h.single) },
          { head: "Multi", cell: (h) => fmt(h.multi) },
          { head: "Threads", cell: (h) => h.threads },
          { head: "Scaling", cell: (h) => `${Number(h.scaling).toFixed(2)}×` },
          { head: "Verified", cell: (h) => (h.verified ? "yes" : "no") },
        ]}
      />
    </div>
  );
}
