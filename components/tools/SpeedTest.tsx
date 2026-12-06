"use client";

import { useRef, useState } from "react";
import { Panel, Stat, Button, Note, Meter, Badge } from "@/components/ui";
import { getNetwork } from "@/lib/detect";

// Cloudflare's public speed-test endpoints (the same ones speed.cloudflare.com uses).
const BASE = "https://speed.cloudflare.com";

type Phase = "idle" | "latency" | "download" | "upload" | "done" | "error";

function median(a: number[]) {
  const s = [...a].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
function pct(a: number[], p: number) {
  const s = [...a].sort((x, y) => x - y);
  return s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))];
}

async function timedDownload(bytes: number, signal: AbortSignal) {
  const t0 = performance.now();
  const res = await fetch(`${BASE}/__down?bytes=${bytes}&r=${Math.random()}`, { cache: "no-store", signal });
  const t1 = performance.now();
  const reader = res.body!.getReader();
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    got += value.byteLength;
  }
  const t2 = performance.now();
  return { ttfb: t1 - t0, transfer: t2 - t1, total: t2 - t0, bytes: got };
}

async function timedUpload(bytes: number, signal: AbortSignal) {
  const body = new Uint8Array(bytes);
  const t0 = performance.now();
  await fetch(`${BASE}/__up?r=${Math.random()}`, { method: "POST", body, cache: "no-store", signal });
  return { total: performance.now() - t0, bytes };
}

export default function SpeedTest() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [latency, setLatency] = useState<number | null>(null);
  const [jitter, setJitter] = useState<number | null>(null);
  const [down, setDown] = useState<number | null>(null);
  const [up, setUp] = useState<number | null>(null);
  const [live, setLive] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const est = typeof navigator !== "undefined" ? getNetwork() : null;

  async function run() {
    const ac = new AbortController();
    abortRef.current = ac;
    setError(null);
    setLatency(null);
    setJitter(null);
    setDown(null);
    setUp(null);
    setLive(null);
    setProgress(0);
    try {
      setPhase("latency");
      const pings: number[] = [];
      for (let i = 0; i < 20; i++) {
        const r = await timedDownload(0, ac.signal);
        if (i > 0) pings.push(r.ttfb); // first request includes connection setup
        setProgress((i + 1) / 20);
      }
      setLatency(median(pings));
      const diffs = pings.slice(1).map((v, i) => Math.abs(v - pings[i]));
      setJitter(diffs.reduce((a, b) => a + b, 0) / diffs.length);

      setPhase("download");
      setProgress(0);
      const dlPlan = [1e5, 1e5, 1e5, 1e6, 1e6, 1e6, 1e6, 1e7, 1e7, 1e7, 2.5e7, 2.5e7, 1e8];
      const dl: number[] = [];
      for (let i = 0; i < dlPlan.length; i++) {
        const r = await timedDownload(dlPlan[i], ac.signal);
        const mbps = (r.bytes * 8) / (r.transfer / 1000) / 1e6;
        if (r.transfer > 10) dl.push(mbps);
        setLive(mbps);
        setProgress((i + 1) / dlPlan.length);
        if (r.total > 6000) break; // slow line: enough samples
      }
      const dlBig = dl.slice(-Math.max(3, Math.ceil(dl.length / 2)));
      setDown(pct(dlBig, 90));

      setPhase("upload");
      setProgress(0);
      setLive(null);
      const ulPlan = [1e5, 1e5, 1e6, 1e6, 1e6, 1e7, 1e7, 2.5e7];
      const ul: number[] = [];
      for (let i = 0; i < ulPlan.length; i++) {
        const r = await timedUpload(ulPlan[i], ac.signal);
        const mbps = (r.bytes * 8) / (r.total / 1000) / 1e6;
        ul.push(mbps);
        setLive(mbps);
        setProgress((i + 1) / ulPlan.length);
        if (r.total > 6000) break;
      }
      const ulBig = ul.slice(-Math.max(3, Math.ceil(ul.length / 2)));
      setUp(pct(ulBig, 90));
      setLive(null);
      setPhase("done");
    } catch (e) {
      if ((e as Error).name === "AbortError") {
        setPhase("idle");
      } else {
        setError("The test couldn't reach the speed-test server. A firewall, VPN or ad blocker may be blocking speed.cloudflare.com.");
        setPhase("error");
      }
    }
  }

  const running = phase === "latency" || phase === "download" || phase === "upload";
  const fmt = (v: number | null) => (v == null ? "—" : v >= 100 ? Math.round(v).toString() : v.toFixed(1));
  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <Panel title="Speed test">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Download" value={fmt(down)} sub="Mbps" />
          <Stat label="Upload" value={fmt(up)} sub="Mbps" />
          <Stat label="Latency" value={latency == null ? "—" : Math.round(latency)} sub="ms (idle)" />
          <Stat label="Jitter" value={jitter == null ? "—" : jitter.toFixed(1)} sub="ms" />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {running ? (
            <Button variant="secondary" onClick={() => abortRef.current?.abort()}>Stop</Button>
          ) : (
            <Button onClick={run}>{phase === "done" ? "Run again" : "Start test"}</Button>
          )}
          {running && (
            <span className="text-sm text-muted">
              Measuring {phase}… {live != null && <span className="font-mono text-ink">{fmt(live)} Mbps</span>}
            </span>
          )}
          {phase === "done" && <Badge tone="ok">Complete</Badge>}
        </div>
        {running && <div className="mt-3"><Meter value={progress * 100} /></div>}
        {error && <div className="mt-4"><Note tone="bad">{error}</Note></div>}
        <p className="mt-4 text-xs text-muted">
          Pressing Start downloads and uploads test data (up to about 250 MB on fast connections, much less on slow ones) to Cloudflare&apos;s
          public speed-test servers. On metered mobile data, keep that in mind.
        </p>
      </Panel>
      <Panel title="Browser's own estimate">
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-muted">Status</dt><dd className="font-mono">{est ? (est.online ? "Online" : "Offline") : "—"}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Connection class</dt><dd className="font-mono">{est?.effectiveType ?? "not reported"}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Downlink estimate</dt><dd className="font-mono">{est?.downlink != null ? `${est.downlink} Mbps` : "not reported"}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">RTT estimate</dt><dd className="font-mono">{est?.rtt != null ? `${est.rtt} ms` : "not reported"}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Data saver</dt><dd className="font-mono">{est?.saveData == null ? "not reported" : est.saveData ? "On" : "Off"}</dd></div>
        </dl>
        <p className="mt-3 text-xs text-muted">Chromium browsers report these without any test. Downlink is capped at 10 Mbps and rounded, so it only tells you the rough class of connection.</p>
      </Panel>
    </div>
  );
}
