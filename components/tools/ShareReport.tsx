"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "@/components/Link";
import { computeScores, type DeviceInfo } from "@/lib/useDevice";
import { Panel, Row, Button, Note, Stat } from "@/components/ui";
import { osLabel, ramLabel, gpuLabel, reportText } from "./DeviceReport";

/**
 * A shared report is a small JSON object packed into the URL fragment (#r=...).
 * Fragments are never sent to a server, so sharing a link uploads nothing.
 */
interface Shared {
  v: 1;
  t: string; // date
  os: string;
  br: string;
  th: number | null;
  ram: string;
  gpu: string;
  rend: string | null;
  scr: string;
  dpr: number;
  cd: number;
  net: string;
  sc: (number | null)[]; // overall, performance, gaming, developer, productivity
}

function pack(d: DeviceInfo): Shared {
  const s = computeScores(d);
  return {
    v: 1,
    t: new Date().toISOString().slice(0, 10),
    os: osLabel(d),
    br: `${d.ua.browser} ${d.ua.browserVersion?.split(".")[0] ?? ""}`.trim(),
    th: d.cores,
    ram: ramLabel(d.memory, d.ua),
    gpu: gpuLabel(d),
    rend: d.gpu.renderer?.slice(0, 160) ?? null,
    scr: `${d.screen.physicalWidth}×${d.screen.physicalHeight}`,
    dpr: d.screen.dpr,
    cd: d.screen.colorDepth,
    net: d.net.effectiveType ? `${d.net.effectiveType}, ~${d.net.downlink ?? "?"} Mbps` : "not reported",
    sc: [s.overall, s.performance, s.gaming, s.developer, s.productivity],
  };
}

function encode(o: Shared) {
  const bytes = new TextEncoder().encode(JSON.stringify(o));
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decode(s: string): Shared | null {
  try {
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    if (o?.v !== 1 || typeof o.os !== "string" || !Array.isArray(o.sc)) return null;
    return o as Shared;
  } catch {
    return null;
  }
}

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.slice(0, max) : "");

function rows(o: Shared): [string, string][] {
  return [
    ["Operating system", str(o.os)],
    ["Browser", str(o.br)],
    ["CPU threads", o.th != null ? String(Number(o.th)) : "not reported"],
    ["RAM (browser-reported)", str(o.ram)],
    ["Graphics", str(o.gpu)],
    ["Screen", `${str(o.scr)} at ${Number(o.dpr) || 1}x, ${Number(o.cd) || 24}-bit`],
    ["Network estimate", str(o.net)],
  ];
}

const SCORE_NAMES = ["Overall", "Performance", "Gaming", "Developer", "Productivity"];

/** Draws the report as a 1200px-wide PNG and downloads it. Everything happens locally. */
async function downloadPng(o: Shared) {
  const r = rows(o);
  const W = 1200, pad = 64, rowH = 58, H = 300 + r.length * rowH + 190;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d")!;
  const css = getComputedStyle(document.documentElement);
  const v = (n: string) => css.getPropertyValue(n).trim();
  const sans = getComputedStyle(document.body).fontFamily;
  await document.fonts.ready;
  x.fillStyle = v("--bg"); x.fillRect(0, 0, W, H);
  x.fillStyle = v("--surface"); x.strokeStyle = v("--line"); x.lineWidth = 2;
  x.beginPath(); x.roundRect(pad / 2, pad / 2, W - pad, H - pad, 20); x.fill(); x.stroke();
  x.fillStyle = v("--ink"); x.font = `600 44px ${sans}`; x.fillText("Device report", pad, 130);
  x.fillStyle = v("--muted"); x.font = `400 24px ${sans}`; x.fillText(`Read in the browser on ${o.t} with inspectmypc.com`, pad, 172);
  let y = 250;
  r.forEach(([k, val]) => {
    x.strokeStyle = v("--line"); x.lineWidth = 1; x.beginPath(); x.moveTo(pad, y - 38); x.lineTo(W - pad, y - 38); x.stroke();
    x.fillStyle = v("--muted"); x.font = `400 24px ${sans}`; x.textAlign = "left"; x.fillText(k, pad, y);
    x.fillStyle = v("--ink"); x.font = `500 24px ${sans}`; x.textAlign = "right";
    let t = val; while (x.measureText(t).width > 700 && t.length > 8) t = t.slice(0, -2);
    x.fillText(t === val ? val : t + "…", W - pad, y);
    y += rowH;
  });
  x.textAlign = "left";
  const bw = (W - pad * 2 - 4 * 16) / 5;
  o.sc.slice(0, 5).forEach((s, i) => {
    const bx = pad + i * (bw + 16), by = y + 6;
    x.fillStyle = v("--surface-2"); x.beginPath(); x.roundRect(bx, by, bw, 112, 12); x.fill();
    x.fillStyle = v("--muted"); x.font = `400 20px ${sans}`; x.fillText(SCORE_NAMES[i], bx + 16, by + 36);
    x.fillStyle = v("--ink"); x.font = `600 44px ${sans}`; x.fillText(s == null ? "n/a" : String(Math.round(Number(s))), bx + 16, by + 88);
  });
  c.toBlob((b) => {
    if (!b) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = `inspectmypc-report-${o.t}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }, "image/png");
}

/** Copy / share / export buttons for the live report. */
export function ReportActions({ d }: { d: DeviceInfo }) {
  const [msg, setMsg] = useState<string | null>(null);
  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(null), 2200); };
  const link = () => `${location.origin}/report/#r=${encode(pack(d))}`;
  return (
    <div className="flex flex-wrap items-center gap-2 print:hidden">
      <Button variant="secondary" onClick={async () => { try { await navigator.clipboard.writeText(reportText(d)); flash("Report copied"); } catch { flash("Clipboard blocked"); } }}>Copy text</Button>
      <Button
        variant="secondary"
        onClick={async () => {
          const url = link();
          try {
            if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) await navigator.share({ title: "My device report", url });
            else { await navigator.clipboard.writeText(url); flash("Share link copied"); }
          } catch { /* cancelled or blocked */ }
        }}
      >
        Copy share link
      </Button>
      <Button variant="secondary" onClick={() => downloadPng(pack(d))}>Download PNG</Button>
      <Button variant="secondary" onClick={() => window.print()}>Print or save PDF</Button>
      {msg && <span role="status" className="text-sm text-ok">{msg}</span>}
    </div>
  );
}

const subscribeHash = (cb: () => void) => { window.addEventListener("hashchange", cb); return () => window.removeEventListener("hashchange", cb); };

/** /report/ viewer: renders a report that was packed into the link. */
export function SharedReportView() {
  const hash = useSyncExternalStore(subscribeHash, () => location.hash, () => null);
  if (hash === null) return <div className="h-64 animate-pulse rounded-xl bg-surface-2" />;
  const o = hash.startsWith("#r=") ? decode(hash.slice(3)) : null;
  if (!o)
    return (
      <Note tone="warn">
        This link doesn&apos;t contain a readable report. Ask the sender to press Copy share link again, or{" "}
        <Link className="underline" href="/check-my-pc/">run the check on this device</Link>.
      </Note>
    );
  return (
    <div className="space-y-4">
      <Panel title={`Shared device report, read on ${str(o.t, 10)}`} actions={<span className="print:hidden"><Button variant="secondary" onClick={() => window.print()}>Print or save PDF</Button></span>}>
        <dl>{rows(o).map(([k, v]) => <Row key={k} label={k} value={v} mono={false} />)}</dl>
        {o.rend && <p className="mt-3 break-words font-mono text-xs text-muted">Renderer string: {str(o.rend)}</p>}
      </Panel>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {o.sc.slice(0, 5).map((s, i) => <Stat key={i} label={SCORE_NAMES[i]} value={s == null ? "n/a" : Math.round(Number(s))} sub="out of 100" />)}
      </div>
      <Note>
        These readings were taken by the sender&apos;s browser and travel inside the link itself, after the # sign. That part of a
        link is never sent to our server, so we never see or store the report. Scores are estimates from thread count,
        browser-reported RAM and GPU class.{" "}<Link className="underline" href="/check-my-pc/">Check your own device</Link>.
      </Note>
    </div>
  );
}
