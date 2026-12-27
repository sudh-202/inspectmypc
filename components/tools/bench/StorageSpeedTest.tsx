"use client";

import { useEffect, useState } from "react";
import { Badge, Button, Note, Panel, Stat } from "@/components/ui";
import { DISK_HISTORY_KEY, DISK_SIZES_MB, DiskBenchStore, diskSummary, type DiskResult } from "@/lib/bench/diskBench";
import { useBenchStore, useHistory } from "@/lib/bench/store";
import { fmt } from "@/lib/bench/util";
import { CopyButton, HistoryPanel, RunStatus, SelectField } from "./Shared";

const mbs = (iops: number) => (iops * 4096) / 1e6;

const UNSUPPORTED: Record<string, string> = {
  "no-worker": "This browser can't run background workers, which the disk test needs.",
  "no-opfs": "This browser doesn't offer the Origin Private File System, so a page can't create a test file. Current versions of Chrome, Edge, Firefox and Safari do.",
  "no-sync": "This browser has a private file system but not synchronous access handles (createSyncAccessHandle), which are needed to time reads and writes accurately. Update the browser, or try Chrome, Edge, Firefox 111+ or Safari 15.2+.",
  blocked: "The browser refused access to its private file system. That is usual in private or incognito windows and when site storage is blocked. Open this page in a normal window and allow site data.",
};

export default function StorageSpeedTest() {
  const [store, s] = useBenchStore(() => new DiskBenchStore());
  const history = useHistory<DiskResult>(DISK_HISTORY_KEY);
  const [size, setSize] = useState<string>("128");
  useEffect(() => {
    void store.init();
  }, [store]);

  const busy = s.phase === "running" || s.phase === "stopping";
  const r = busy ? null : s.result;
  const v = busy ? s.live : (s.result ?? {});
  const supported = s.support.state === "ok";
  const fits = (mb: number) => s.freeMB == null || s.freeMB >= mb * 1.1 + 16;
  const sizeMB = Number(size);
  const canRun = supported && fits(sizeMB);
  const iops = (x: number | undefined) => (x != null ? fmt(x) : "—");

  return (
    <div className="space-y-4">
      {s.support.state === "unsupported" && <Note tone="warn">{UNSUPPORTED[s.support.reason]} Nothing was written to your drive.</Note>}

      <Panel title="Disk speed test">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <Stat label="Sequential write" value={v.seqWriteMBs != null ? fmt(v.seqWriteMBs, 1) : "—"} sub="MB/s, 1 MB blocks, flushed" />
          <Stat label="Sequential read" value={v.seqReadMBs != null ? fmt(v.seqReadMBs, 1) : "—"} sub="MB/s, 1 MB blocks" />
          <Stat label="4K random read" value={iops(v.randReadIops)} sub={v.randReadIops != null ? `IOPS (${fmt(mbs(v.randReadIops), 1)} MB/s)` : "IOPS"} />
          <Stat label="4K random write" value={iops(v.randWriteIops)} sub={v.randWriteIops != null ? `IOPS (${fmt(mbs(v.randWriteIops), 1)} MB/s), one flush at the end` : "IOPS, one flush at the end"} />
          <Stat label="4K write with flush" value={v.syncWriteIops != null ? fmt(v.syncWriteIops, v.syncWriteIops < 100 ? 1 : 0) : "—"} sub={r ? `IOPS, ${fmt(r.syncWriteMs, 2)} ms per write` : "IOPS, flushed after every write"} />
          <Stat label="Browser storage free" value={s.freeMB != null ? (s.freeMB >= 1024 ? `${fmt(s.freeMB / 1024, 1)} GB` : `${fmt(s.freeMB)} MB`) : "—"} sub="quota for this site" />
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-[minmax(0,16rem)_1fr] sm:items-end">
          <SelectField
            label="Test file size"
            value={size}
            onChange={setSize}
            disabled={busy || !supported}
            options={DISK_SIZES_MB.map((mb) => ({
              value: String(mb),
              label: `${mb >= 1024 ? "1 GB" : mb + " MB"}${mb === 128 ? " (quick)" : mb === 512 ? " (more accurate)" : " (most accurate, slowest)"}${fits(mb) ? "" : ": not enough quota"}`,
              disabled: !fits(mb),
            }))}
          />
          <div className="flex flex-wrap items-center gap-3">
            {busy ? (
              <Button variant="danger" onClick={() => void store.stop()} disabled={s.phase === "stopping"}>{s.phase === "stopping" ? "Stopping" : "Stop and delete test file"}</Button>
            ) : (
              <Button onClick={() => void store.start(sizeMB)} disabled={!canRun}>
                {s.support.state === "checking" ? "Checking browser support" : s.result ? "Run again" : "Start disk test"}
              </Button>
            )}
            {r && <CopyButton getText={() => diskSummary(r)}>Copy result summary</CopyButton>}
            {r && <Badge tone={r.verified ? "ok" : "warn"}>{r.verified ? "Data verified on read-back" : "Read-back mismatch"}</Badge>}
          </div>
        </div>
        {busy && <RunStatus step={s.step} progress={s.progress} />}
        {supported && !fits(sizeMB) && <p className="mt-3 text-sm text-warn">The browser&apos;s storage quota for this site is too small for a {size} MB file. Pick a smaller size or free up disk space.</p>}
        <p className="mt-4 text-xs text-muted">
          The test writes one temporary file of pseudo-random (incompressible) data into the browser&apos;s private
          storage for this site, reads it back, then deletes it. The file is also deleted if you stop the test, if it
          fails, or when you leave the page. 1 MB/s is 1,000,000 bytes per second.
        </p>
      </Panel>

      {s.phase === "error" && <Note tone="bad">The disk test couldn&apos;t finish: {s.error} The test file has been removed.</Note>}
      {r && !r.verified && <Note tone="warn">The data read back didn&apos;t match what was written. Run the test again; if it repeats, check the drive&apos;s health with its manufacturer&apos;s tool or a SMART utility.</Note>}

      <Note>
        <strong className="font-semibold">Read these numbers with care.</strong>{" "}Everything goes through the browser&apos;s storage layer and the operating
        system&apos;s file cache, so write speeds are usually lower than, and never directly comparable with, CrystalDiskMark
        or other tools that talk to the drive directly. Reads straight after writes are often served from memory rather than the
        drive, which is why read figures can look impossibly fast. The test measures the drive that holds your browser
        profile, usually the system drive, not any other disk. The write with flush after every block is the figure
        that depends most on the drive itself.
      </Note>

      <HistoryPanel
        storageKey={DISK_HISTORY_KEY}
        rows={history}
        columns={[
          { head: "File", cell: (h) => `${h.sizeMB} MB` },
          { head: "Seq write MB/s", cell: (h) => fmt(h.seqWriteMBs, 1) },
          { head: "Seq read MB/s", cell: (h) => fmt(h.seqReadMBs, 1) },
          { head: "4K read IOPS", cell: (h) => fmt(h.randReadIops) },
          { head: "4K write IOPS", cell: (h) => fmt(h.randWriteIops) },
          { head: "4K flush IOPS", cell: (h) => fmt(h.syncWriteIops) },
        ]}
      />
    </div>
  );
}
