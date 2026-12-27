"use client";

import { useState } from "react";
import { Badge, Button, Note, Panel, Stat } from "@/components/ui";
import { useDevice } from "@/lib/useDevice";
import { RAM_HISTORY_KEY, RamBenchStore, autoAllocCapMB, autoBufferMB, ramSummary, type RamResult } from "@/lib/bench/ramBench";
import { useBenchStore, useHistory } from "@/lib/bench/store";
import { fmt } from "@/lib/bench/util";
import { CopyButton, HistoryPanel, RunStatus, ScoreBars, SelectField } from "./Shared";
import { memoryCap } from "@/lib/detect";

const BUFFERS = ["auto", "64", "128", "256", "512"] as const;
const CAPS = ["auto", "1024", "2048", "4096"] as const;

function gb(mb: number) {
  return mb >= 1024 ? `${(mb / 1024).toFixed(mb % 1024 ? 2 : 0)} GB` : `${fmt(mb)} MB`;
}

export default function RamBenchmark() {
  const d = useDevice();
  const [store, s] = useBenchStore(() => new RamBenchStore());
  const history = useHistory<RamResult>(RAM_HISTORY_KEY);
  const [buffer, setBuffer] = useState<(typeof BUFFERS)[number]>("auto");
  const [cap, setCap] = useState<(typeof CAPS)[number]>("auto");
  const running = s.phase === "running";
  const allocating = s.alloc.phase === "running";
  const r = running ? null : s.result;
  const v = running ? s.live : (s.result ?? {});
  const autoMB = d ? autoBufferMB() : null;
  const autoCap = d ? autoAllocCapMB() : null;
  const num = (x: number | undefined, digits = 1) => (x != null ? fmt(x, digits) : "—");

  return (
    <div className="space-y-4">
      <Panel title="RAM speed test">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <Stat label="Sequential write" value={num(v.writeGbs)} sub="GB/s, native fill" />
          <Stat label="Sequential read" value={num(v.readGbs)} sub="GB/s, JavaScript loop" />
          <Stat label="Copy" value={num(v.copyGbs)} sub="GB/s, native copy" />
          <Stat label="Random access" value={v.randomNs != null ? `${fmt(v.randomNs, 1)} ns` : "—"} sub={v.randomTableMB ? `per read across ${fmt(v.randomTableMB)} MB` : "per read, outside the cache"} />
          <Stat label="Same loop in cache" value={v.cacheNs != null ? `${fmt(v.cacheNs, 2)} ns` : "—"} sub="per read in a 16 KB table" />
          <Stat label="Multi-thread copy" value={num(v.mtCopyGbs)} sub={v.mtThreads ? `GB/s total on ${v.mtThreads} threads` : "GB/s, all threads together"} />
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-[minmax(0,16rem)_1fr] sm:items-end">
          <SelectField
            label="Size of each test buffer"
            value={buffer}
            onChange={setBuffer}
            disabled={running || allocating}
            options={BUFFERS.map((b) => ({ value: b, label: b === "auto" ? (autoMB ? `Auto (${autoMB} MB for this device)` : "Auto") : `${b} MB` }))}
          />
          <div className="flex flex-wrap items-center gap-3">
            {running ? (
              <Button variant="danger" onClick={() => store.stop()}>Stop</Button>
            ) : (
              <Button onClick={() => void store.start(buffer === "auto" ? null : Number(buffer))} disabled={!d || allocating}>{s.result ? "Run again" : "Start RAM test (about 10 s)"}</Button>
            )}
            {r && <CopyButton getText={() => ramSummary(r)}>Copy result summary</CopyButton>}
            {r && <Badge tone={r.readVerified ? "ok" : "warn"}>{r.readVerified ? "Read-back verified" : "Read-back mismatch"}</Badge>}
          </div>
        </div>
        {running && <RunStatus step={s.step} progress={s.progress} />}
        <p className="mt-4 text-xs text-muted">
          The test uses two buffers of the chosen size, so 256 MB needs about 512 MB of free memory. If the browser
          can&apos;t allocate them it halves the size and tries again. 1 GB/s here is 1,000,000,000 bytes per second.
        </p>
      </Panel>

      {s.phase === "error" && <Note tone="bad">The RAM test couldn&apos;t finish: {s.error}</Note>}
      {r && r.bufferMB < 64 && <Note tone="warn">Only {fmt(r.bufferMB)} MB buffers could be allocated. That may fit inside a large CPU cache, so these figures can be higher than real memory speed.</Note>}
      {r && !r.readVerified && <Note tone="warn">The read test summed the buffer and got the wrong total. Treat this run as unreliable; if it repeats, test the memory with MemTest86.</Note>}

      {r && (
        <Panel title="Throughput in this run">
          <ScoreBars
            unit=" GB/s"
            digits={1}
            items={[
              { key: "w", label: "Sequential write", value: r.writeGbs, highlight: true },
              { key: "c", label: "Copy", value: r.copyGbs, highlight: true },
              { key: "m", label: `Copy, ${r.mtThreads} threads`, value: r.mtCopyGbs, highlight: true },
              { key: "r", label: "Read (JavaScript loop)", value: r.readGbs },
            ]}
          />
          <p className="mt-3 text-xs text-muted">
            A random read took {fmt(r.randomNs, 1)} ns across {fmt(r.randomTableMB)} MB and {fmt(r.cacheNs, 2)} ns inside the
            cache: about {fmt(r.randomNs / Math.max(0.01, r.cacheNs))} times slower once the data has to come from RAM.
          </p>
        </Panel>
      )}

      <Panel title="Allocation test">
        <p className="text-sm leading-relaxed text-muted">
          Asks the browser for memory in 128 MB steps, touching every page so it is really committed, until it reaches
          the limit you pick or the browser refuses. Everything is freed as soon as the test ends. This shows how much a
          single tab can take, not how much RAM is installed.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,16rem)_1fr] sm:items-end">
          <SelectField
            label="Stop at"
            value={cap}
            onChange={setCap}
            disabled={allocating || running}
            options={CAPS.map((c) => ({ value: c, label: c === "auto" ? (autoCap ? `Auto (${gb(autoCap)} for this device)` : "Auto") : gb(Number(c)) }))}
          />
          <div className="flex flex-wrap items-center gap-3">
            {allocating ? (
              <Button variant="danger" onClick={() => store.stopAlloc()}>Stop and free memory</Button>
            ) : (
              <Button variant="secondary" onClick={() => void store.startAlloc(cap === "auto" ? autoAllocCapMB() : Number(cap))} disabled={!d || running}>Run allocation test</Button>
            )}
            {(allocating || s.alloc.result) && <span className="font-mono text-sm tabular" role="status" aria-live="polite">{gb(s.alloc.mb)} of {gb(s.alloc.capMB)}</span>}
          </div>
        </div>
        {(allocating || s.alloc.result) && (
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${Math.min(100, (s.alloc.mb / Math.max(1, s.alloc.capMB)) * 100)}%` }} />
          </div>
        )}
        {s.alloc.result && (
          <p className="mt-3 text-sm">
            {s.alloc.result.hitCap
              ? `Allocated and touched ${gb(s.alloc.result.allocatedMB)}, the limit for this test, without a refusal. The memory has been freed.`
              : `The browser refused more memory after ${gb(s.alloc.result.allocatedMB)}${s.alloc.result.message ? ` (${s.alloc.result.message})` : ""}. The memory has been freed.`}
          </p>
        )}
        {s.alloc.phase === "error" && <p className="mt-3 text-sm text-bad">The allocation test failed: {s.alloc.error}</p>}
        <p className="mt-3 text-xs text-muted">
          On phones and PCs that are already short of memory, the browser may reload this tab instead of reporting a
          failure, and the system may slow down briefly while it runs. Save work in other tabs first.
        </p>
      </Panel>

      <Note>
        This measures memory bandwidth as JavaScript sees it. It can&apos;t detect faulty RAM: for that, run MemTest86
        or Windows Memory Diagnostic, which test every address outside the operating system. It also can&apos;t read
        how much RAM is installed{d?.memory ? ` (your browser only reports a rounded "${d.memory + (d.memory >= memoryCap() ? " GB or more" : " GB")}")` : ""}.
      </Note>

      <HistoryPanel
        storageKey={RAM_HISTORY_KEY}
        rows={history}
        columns={[
          { head: "Write GB/s", cell: (h) => fmt(h.writeGbs, 1) },
          { head: "Read GB/s", cell: (h) => fmt(h.readGbs, 1) },
          { head: "Copy GB/s", cell: (h) => fmt(h.copyGbs, 1) },
          { head: "Random ns", cell: (h) => fmt(h.randomNs, 1) },
          { head: "MT copy GB/s", cell: (h) => `${fmt(h.mtCopyGbs, 1)} (${h.mtThreads}T)` },
          { head: "Buffer", cell: (h) => `${h.bufferMB} MB` },
        ]}
      />
    </div>
  );
}
