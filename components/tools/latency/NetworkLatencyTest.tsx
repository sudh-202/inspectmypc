"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "@/components/Link";
import { Panel, Stat, Row, Button, Note, Badge } from "@/components/ui";
import { fmt, mean, median, meanAbsSuccessiveDiff, percentile } from "./stats";

// Same Cloudflare speed-test endpoint the Internet Speed Test uses: an empty body, CORS open,
// Timing-Allow-Origin open (so PerformanceResourceTiming has real numbers).
const ENDPOINT = "https://speed.cloudflare.com/__down?bytes=0";
const TIMEOUT_MS = 2000;
const INTERVAL_MS = 100;

interface Sample {
  ok: boolean;
  /** responseStart - requestStart (ms), or wall-clock time when Resource Timing wasn't available. */
  ms: number | null;
  /** Processing time Cloudflare reports in Server-Timing (cfSpeedWorker), if exposed. */
  server: number | null;
  /** True when ms is a wall-clock fallback rather than Resource Timing. */
  fallback: boolean;
}

function sleep(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    const id = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => { clearTimeout(id); resolve(); }, { once: true });
  });
}

function findEntry(url: string) {
  return performance.getEntriesByName(url, "resource")[0] as PerformanceResourceTiming | undefined;
}

async function probe(n: number, parent: AbortSignal): Promise<{ sample: Sample; colo: string | null }> {
  const url = `${ENDPOINT}&r=${n}-${Math.random().toString(36).slice(2)}`;
  const ac = new AbortController();
  const onParentAbort = () => ac.abort();
  parent.addEventListener("abort", onParentAbort, { once: true });
  const timer = setTimeout(() => ac.abort(), TIMEOUT_MS);
  const t0 = performance.now();
  try {
    const res = await fetch(url, { cache: "no-store", mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", signal: ac.signal });
    await res.arrayBuffer();
    const wall = performance.now() - t0;
    const colo = res.headers.get("cf-meta-colo");
    let entry = findEntry(url);
    for (let i = 0; !entry && i < 3; i++) {
      await sleep(5, parent);
      entry = findEntry(url);
    }
    const timing = entry && entry.requestStart > 0 && entry.responseStart >= entry.requestStart ? entry.responseStart - entry.requestStart : null;
    const serverEntry = entry?.serverTiming?.find((s) => s.name === "cfSpeedWorker");
    return {
      sample: { ok: true, ms: timing ?? wall, server: serverEntry ? serverEntry.duration : null, fallback: timing === null },
      colo,
    };
  } catch (e) {
    if (parent.aborted) throw e;
    return { sample: { ok: false, ms: null, server: null, fallback: false }, colo: null };
  } finally {
    clearTimeout(timer);
    parent.removeEventListener("abort", onParentAbort);
  }
}

type Phase = "idle" | "running" | "done";

export default function NetworkLatencyTest() {
  const [count, setCount] = useState(50);
  const [phase, setPhase] = useState<Phase>("idle");
  const [samples, setSamples] = useState<Sample[]>([]);
  const [colo, setColo] = useState<string | null>(null);
  const [subtractServer, setSubtractServer] = useState(false);
  const runRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      runRef.current?.abort();
    };
  }, []);

  async function start() {
    runRef.current?.abort();
    const ac = new AbortController();
    runRef.current = ac;
    setSamples([]);
    setPhase("running");
    try {
      // Warm-up request: opens the connection so it isn't mixed into the samples.
      const warm = await probe(0, ac.signal);
      if (warm.colo) setColo(warm.colo);
      for (let i = 1; i <= count; i++) {
        const t = performance.now();
        const r = await probe(i, ac.signal);
        if (ac.signal.aborted) return;
        if (r.colo) setColo(r.colo);
        setSamples((s) => [...s, r.sample]);
        await sleep(Math.max(0, INTERVAL_MS - (performance.now() - t)), ac.signal);
        if (ac.signal.aborted) return;
      }
      setPhase("done");
    } catch {
      if (!ac.signal.aborted) setPhase("done");
    }
  }

  function stop() {
    runRef.current?.abort();
    setPhase("done");
  }

  const stats = useMemo(() => {
    const ok = samples.filter((s) => s.ok && s.ms !== null);
    const vals = ok.map((s) => (subtractServer && s.server !== null ? Math.max(0, (s.ms as number) - s.server) : (s.ms as number)));
    const servers = ok.map((s) => s.server).filter((v): v is number => v !== null);
    return {
      total: samples.length,
      okCount: ok.length,
      failed: samples.length - ok.length,
      vals,
      min: vals.length ? Math.min(...vals) : NaN,
      max: vals.length ? Math.max(...vals) : NaN,
      avg: mean(vals),
      med: median(vals),
      p95: percentile(vals, 95),
      jitter: meanAbsSuccessiveDiff(vals),
      serverMed: servers.length ? median(servers) : NaN,
      fallbackCount: ok.filter((s) => s.fallback).length,
    };
  }, [samples, subtractServer]);

  const lossPct = stats.total ? (stats.failed / stats.total) * 100 : 0;
  const enough = stats.okCount >= 20;
  const allFailed = stats.total >= 5 && stats.okCount === 0;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Panel
          title="Latency to Cloudflare"
          actions={colo ? <Badge tone="accent">Cloudflare data centre {colo}</Badge> : undefined}
        >
          <div className="flex flex-wrap items-center gap-3">
            {phase === "running" ? (
              <Button variant="secondary" onClick={stop}>Stop test</Button>
            ) : (
              <Button onClick={start}>{phase === "done" ? "Run again" : "Start test"}</Button>
            )}
            <label className="flex items-center gap-2 text-sm">
              Samples
              <select
                className="rounded-lg border border-line bg-surface px-2 py-1.5 text-sm"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                disabled={phase === "running"}
              >
                <option value={50}>50 (about 10 s)</option>
                <option value={100}>100 (about 20 s)</option>
              </select>
            </label>
            <p className="font-mono text-sm tabular text-muted">
              {stats.total} / {count}
              {phase === "running" ? " running" : ""}
            </p>
          </div>

          <div className="bench-grid mt-4 rounded-lg border border-line bg-bg/60 p-2">
            <LatencyGraph samples={samples} subtract={subtractServer} total={count} />
          </div>
          <p className="mt-2 text-xs text-muted">
            Each point is one HTTPS request. Red ticks along the top are requests that failed or took longer than 2 seconds.
          </p>

          <label className="mt-3 flex items-start gap-2 text-sm">
            <input type="checkbox" className="mt-1" checked={subtractServer} onChange={(e) => setSubtractServer(e.target.checked)} />
            <span>
              Subtract the server processing time Cloudflare reports
              {Number.isFinite(stats.serverMed) ? ` (median ${fmt(stats.serverMed, 0)} ms)` : " (not exposed by this browser yet)"}
            </span>
          </label>
        </Panel>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Median" value={fmt(stats.med)} sub="ms" />
            <Stat label="Average" value={fmt(stats.avg)} sub="ms" />
            <Stat label="Minimum" value={fmt(stats.min)} sub="ms" />
            <Stat label="95th percentile" value={fmt(stats.p95)} sub="ms" />
            <Stat label="Maximum" value={fmt(stats.max)} sub="ms" />
            <Stat label="Jitter" value={fmt(stats.jitter)} sub="ms, mean change between requests" />
          </div>
          <Stat
            label="Failed requests"
            value={stats.total ? `${stats.failed} of ${stats.total} (${lossPct.toFixed(lossPct < 10 ? 1 : 0)}%)` : "—"}
            sub="No answer within 2 s. This is not ICMP packet loss."
          />
        </div>
      </div>

      {allFailed && (
        <Note tone="bad">
          Every request failed. You may be offline, or a firewall, VPN, DNS filter or browser extension is blocking speed.cloudflare.com. Try
          another browser profile with extensions off.
        </Note>
      )}
      {stats.fallbackCount > 0 && (
        <Note tone="warn">
          {stats.fallbackCount} sample{stats.fallbackCount > 1 ? "s" : ""} used the total request time because your browser didn&apos;t provide
          detailed timing for them. Those include a little extra overhead.
        </Note>
      )}

      <Panel title="What the numbers mean for different uses">
        {!enough ? (
          <p className="text-sm text-muted">Run the test to at least 20 successful samples to see how it compares.</p>
        ) : (
          <div className="space-y-5">
            <div>
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold">Video and voice calls</h3>
                <Badge tone={stats.med < 100 && stats.jitter < 30 && lossPct < 1 ? "ok" : "warn"}>
                  {stats.med < 100 && stats.jitter < 30 && lossPct < 1 ? "Within Microsoft's Teams targets" : "Outside at least one Microsoft Teams target"}
                </Badge>
              </div>
              <dl>
                <Row label="Median latency (target under 100 ms)" value={`${fmt(stats.med)} ms`} />
                <Row label="Jitter (target under 30 ms)" value={`${fmt(stats.jitter)} ms`} />
                <Row label="Failed requests (target under 1%)" value={`${lossPct.toFixed(1)}%`} />
              </dl>
              <p className="mt-2 text-xs text-muted">
                These cut-offs are what Microsoft&apos;s{" "}
                <a className="text-accent underline underline-offset-2" href="https://learn.microsoft.com/en-us/microsoft-365/enterprise/office-365-network-mac-perf-onboarding-tool?view=o365-worldwide" target="_blank" rel="noopener noreferrer">
                  Microsoft 365 network connectivity test
                </a>{" "}
                uses to pass Teams: UDP packet loss under 1%, latency under 100 ms and jitter under 30 ms to the Teams service. Our numbers come from HTTPS requests to a
                different server, so treat the comparison as a rough guide.
              </p>
            </div>
            <div>
              <h3 className="mb-1 text-sm font-semibold">Online games</h3>
              <p className="text-sm text-muted">
                We don&apos;t apply a pass mark here because we haven&apos;t found a vendor-neutral standard to cite. What tends to matter most is spikes: look at the 95th
                percentile and maximum, and at jitter, not just the median. Run the test on Wi-Fi and again on a cable to see how much of any spike is your wireless link.
              </p>
            </div>
            <div>
              <h3 className="mb-1 text-sm font-semibold">Streaming video</h3>
              <p className="text-sm text-muted">
                Video from services like Netflix or YouTube is buffered ahead of time, so latency mostly affects how quickly playback starts. Sustained download speed matters more;
                check it with the{" "}<Link href="/internet-speed-analysis/" className="text-accent underline underline-offset-2">Internet Speed Test</Link>.
              </p>
            </div>
          </div>
        )}
      </Panel>

      <Note>
        This measures HTTPS request time to the Cloudflare server nearest to you, not a ping to a game server, and not ICMP. Your game or call may reach a different data
        centre with a different route. See the notes below the tool for how the number is measured and why it can differ from the{" "}<code>ping</code>{" "}command.
      </Note>
    </div>
  );
}

function LatencyGraph({ samples, subtract, total }: { samples: Sample[]; subtract: boolean; total: number }) {
  const W = 600;
  const H = 150;
  const PAD = 4;
  const vals = samples.map((s) => (s.ok && s.ms !== null ? (subtract && s.server !== null ? Math.max(0, s.ms - s.server) : s.ms) : null));
  const finite = vals.filter((v): v is number => v !== null);
  const top = Math.max(20, finite.length ? Math.max(...finite) * 1.1 : 20);
  const x = (i: number) => PAD + (total > 1 ? (i / (total - 1)) * (W - PAD * 2) : 0);
  const y = (v: number) => H - PAD - (v / top) * (H - PAD * 2 - 8);

  let d = "";
  let pen = false;
  vals.forEach((v, i) => {
    if (v === null) {
      pen = false;
      return;
    }
    d += `${pen ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)} `;
    pen = true;
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Latency of each request in milliseconds">
      <text x={PAD + 2} y={12} fontSize="10" fill="var(--muted)" className="font-mono">{Math.round(top)} ms</text>
      <text x={PAD + 2} y={H - 8} fontSize="10" fill="var(--muted)" className="font-mono">0</text>
      {d && <path d={d} fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />}
      {vals.map((v, i) =>
        v === null ? (
          <line key={i} x1={x(i)} x2={x(i)} y1={2} y2={14} stroke="var(--bad)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        ) : (
          <circle key={i} cx={x(i)} cy={y(v)} r={samples.length > 60 ? 1.4 : 2} fill="var(--accent)" />
        ),
      )}
    </svg>
  );
}
