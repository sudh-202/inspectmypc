"use client";

import { useState } from "react";
import Link from "@/components/Link";
import { useDevice, computeScores, scoreTone, scoreLabel, type DeviceInfo } from "@/lib/useDevice";
import { formatBytes, formatDuration } from "@/lib/detect";
import { Panel, Stat, Row, Badge, Button, Meter, Note } from "@/components/ui";
import { ReportActions } from "./ShareReport";
import { IconValue } from "@/components/DeviceIcon";
import { osIcon, browserIcon, chipIcon, archIcon, gpuIcon, flagFor } from "@/lib/deviceIcons";
import { memoryCap } from "@/lib/detect";

export function osLabel(d: DeviceInfo) {
  return [d.ua.os, d.ua.osVersion].filter(Boolean).join(" ");
}

export function ramLabel(m: number | null, ua?: DeviceInfo["ua"]) {
  if (m == null) return ua && (ua.browser === "Firefox" || ua.engine === "WebKit") ? "Hidden by browser" : "Not reported";
  return m >= memoryCap() ? `${m} GB or more` : `${m} GB`;
}

export function gpuLabel(d: DeviceInfo) {
  if (d.gpuMatch) return d.gpuMatch.gpu.vendor + " " + d.gpuMatch.gpu.name + (d.gpuMatch.laptopVariant ? " (laptop)" : "");
  return d.gpu.cleanName ?? (d.gpu.webgl1 ? "Hidden by browser" : "WebGL unavailable");
}

export function archLabel(d: DeviceInfo) {
  const a = d.ua.architecture === "x86" ? "x86" : d.ua.architecture === "arm" ? "ARM" : d.ua.architecture;
  if (!a && !d.ua.bitness) return null;
  return [a, d.ua.bitness ? d.ua.bitness + "-bit" : null].filter(Boolean).join(", ");
}

export function reportText(d: DeviceInfo) {
  const s = computeScores(d);
  const lines = [
    "InspectMyPC device report",
    `Date: ${new Date().toISOString().slice(0, 10)}`,
    `OS: ${osLabel(d)}`,
    `Architecture: ${archLabel(d) ?? "unknown"}`,
    `Browser: ${d.ua.browser} ${d.ua.browserVersion ?? ""} (${d.ua.engine})`,
    `CPU threads: ${d.cores ?? "unknown"}`,
    `RAM (browser-reported): ${ramLabel(d.memory, d.ua)}`,
    `GPU: ${gpuLabel(d)}`,
    `GPU renderer string: ${d.gpu.renderer ?? "n/a"}`,
    `WebGL 2: ${d.gpu.webgl2 ? "yes" : "no"}`,
    `Screen: ${d.screen.width}×${d.screen.height} CSS px @ ${d.screen.dpr}x (${d.screen.physicalWidth}×${d.screen.physicalHeight} physical)`,
    `Color depth: ${d.screen.colorDepth}-bit`,
    `Network: ${d.net.effectiveType ?? "n/a"}, ~${d.net.downlink ?? "?"} Mbps, RTT ${d.net.rtt ?? "?"} ms`,
    `Battery: ${d.battery.supported && d.battery.level != null ? Math.round(d.battery.level * 100) + "%" + (d.battery.charging ? " (charging)" : "") : "not available"}`,
    `Storage quota for this site: ${formatBytes(d.storage.quota)}`,
    `Scores: overall ${s.overall ?? "n/a"}, performance ${s.performance ?? "n/a"}, gaming ${s.gaming ?? "n/a"}, developer ${s.developer ?? "n/a"}, productivity ${s.productivity ?? "n/a"}`,
    "Generated in-browser at https://inspectmypc.com/",
  ];
  return lines.join("\n");
}

export function CopyButton({ text, label = "Copy report" }: { text: () => string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <Button
      variant="secondary"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text());
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          /* clipboard blocked */
        }
      }}
    >
      {done ? "Copied" : label}
    </Button>
  );
}

function Loading() {
  return (
    <div className="grid animate-pulse grid-cols-2 gap-3 md:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-[74px] rounded-xl border border-line bg-surface-2" />
      ))}
    </div>
  );
}

export function QuickScan() {
  const d = useDevice();
  if (!d) return <Loading />;
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      <Stat label="Operating system" value={<IconValue stack icons={[osIcon(d)]}>{osLabel(d)}</IconValue>} />
      <Stat label="Browser" value={<IconValue stack icons={[browserIcon(d.ua.browser)]}>{`${d.ua.browser} ${d.ua.browserVersion?.split(".")[0] ?? ""}`}</IconValue>} sub={d.ua.engine + " engine"} />
      <Stat label="Graphics" value={<IconValue stack icons={[gpuIcon(gpuLabel(d))]}>{gpuLabel(d)}</IconValue>} />
      <Stat label="CPU threads" value={d.cores ?? "—"} sub="Logical processors" />
      <Stat label="Memory (RAM)" value={ramLabel(d.memory, d.ua)} sub="As reported by the browser" />
      <Stat label="Screen" value={`${d.screen.physicalWidth}×${d.screen.physicalHeight}`} sub={`${d.screen.dpr}x scaling`} />
    </div>
  );
}

const TABS = ["System", "Display", "Hardware", "Network", "Battery", "Storage"] as const;

function renderSection(tab: (typeof TABS)[number], d: DeviceInfo) {
  return (
    <>
        {tab === "System" && (
          <>
            <Row label="Device type" value={d.ua.deviceType} mono={false} />
            <Row label="Operating system" value={<IconValue icons={[osIcon(d)]}>{osLabel(d)}</IconValue>} mono={false} />
            <Row label="Architecture" value={<IconValue icons={[chipIcon(d), archIcon(archLabel(d))]}>{archLabel(d)}</IconValue>} />
            {d.ua.model && <Row label="Model" value={d.ua.model} />}
            <Row label="Browser" value={<IconValue icons={[browserIcon(d.ua.browser)]}>{`${d.ua.browser} ${d.ua.browserVersion ?? ""}`}</IconValue>} />
            <Row label="Engine" value={d.ua.engine} />
            <Row label="Language" value={d.languages.join(", ")} />
            <Row label="Time zone" value={<IconValue icons={[flagFor(d.timezone)]}>{d.timezone}</IconValue>} />
            <Row label="Cookies enabled" value={d.cookies ? "Yes" : "No"} />
            <Row label="User agent" value={<span className="text-xs">{navigator.userAgent}</span>} />
          </>
        )}
        {tab === "Display" && (
          <>
            <Row label="Screen (CSS pixels)" value={`${d.screen.width} × ${d.screen.height}`} />
            <Row label="Physical pixels (estimated)" value={`${d.screen.physicalWidth} × ${d.screen.physicalHeight}`} />
            <Row label="Device pixel ratio" value={d.screen.dpr} />
            <Row label="Browser viewport" value={`${d.screen.viewportWidth} × ${d.screen.viewportHeight}`} />
            <Row label="Available area" value={`${d.screen.availWidth} × ${d.screen.availHeight}`} />
            <Row label="Color depth" value={`${d.screen.colorDepth}-bit`} />
            <Row label="Orientation" value={d.screen.orientation} />
            <Row label="Touch points" value={d.screen.touchPoints} />
          </>
        )}
        {tab === "Hardware" && (
          <>
            <Row label="CPU logical processors" value={d.cores} />
            <Row label="RAM (browser-reported)" value={ramLabel(d.memory, d.ua)} />
            <Row label="GPU" value={<IconValue icons={[gpuIcon(gpuLabel(d))]}>{gpuLabel(d)}</IconValue>} />
            <Row label="GPU vendor string" value={d.gpu.vendor} />
            <Row label="GPU renderer string" value={<span className="text-xs">{d.gpu.renderer ?? "—"}</span>} />
            <Row label="Graphics backend" value={d.gpu.backend} />
            <Row label="WebGL 1 / WebGL 2" value={`${d.gpu.webgl1 ? "Yes" : "No"} / ${d.gpu.webgl2 ? "Yes" : "No"}`} />
            <Row label="Max texture size" value={d.gpu.maxTextureSize ? `${d.gpu.maxTextureSize} px` : null} />
            {d.gpuMatch && (
              <Row
                label="Database entry"
                value={<Link className="text-accent underline" href={`/gpu/${d.gpuMatch.gpu.slug}/`}>{d.gpuMatch.gpu.name} specs</Link>}
                mono={false}
              />
            )}
          </>
        )}
        {tab === "Network" && (
          <>
            <Row label="Status" value={d.net.online ? "Online" : "Offline"} />
            <Row label="Effective connection type" value={d.net.effectiveType} />
            <Row label="Estimated downlink" value={d.net.downlink != null ? `${d.net.downlink} Mbps` : null} />
            <Row label="Estimated round-trip time" value={d.net.rtt != null ? `${d.net.rtt} ms` : null} />
            <Row label="Data saver" value={d.net.saveData == null ? null : d.net.saveData ? "On" : "Off"} />
            <p className="pt-3 text-sm text-muted">
              These are the browser&apos;s rough estimates. For measured speeds, run the <Link className="text-accent underline" href="/internet-speed-analysis/">internet speed test</Link>.
            </p>
          </>
        )}
        {tab === "Battery" &&
          (d.battery.supported && d.battery.level != null ? (
            <>
              <Row label="Charge level" value={`${Math.round(d.battery.level * 100)}%`} />
              <Row label="Charging" value={d.battery.charging ? "Yes" : "No"} />
              <Row label="Time to full" value={d.battery.charging ? formatDuration(d.battery.chargingTime) : "—"} />
              <Row label="Time remaining" value={!d.battery.charging ? formatDuration(d.battery.dischargingTime) : "—"} />
            </>
          ) : (
            <Note>This browser does not expose battery information. Chrome, Edge and other Chromium browsers do; Firefox and Safari don&apos;t. Desktops without a battery report 100% and charging.</Note>
          ))}
        {tab === "Storage" && (
          <>
            <Row label="Storage quota for this site" value={formatBytes(d.storage.quota)} />
            <Row label="Used by this site" value={formatBytes(d.storage.usage)} />
            <Row label="Persistent storage" value={d.storage.persisted == null ? null : d.storage.persisted ? "Granted" : "Not granted"} />
            <p className="pt-3 text-sm text-muted">
              The quota is how much this browser would let one website store. It is derived from your free disk space but is not your disk size.
            </p>
          </>
        )}
    </>
  );
}

export function FullReport({ defaultTab = "System" }: { defaultTab?: (typeof TABS)[number] }) {
  const d = useDevice();
  const [tab, setTab] = useState<(typeof TABS)[number]>(defaultTab);
  if (!d) return <Loading />;
  return (
    <Panel title="Device report">
      <div role="tablist" className="mb-4 flex flex-wrap gap-1.5">
        {TABS.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-full px-3 py-1 text-sm ${tab === t ? "bg-ink text-bg" : "bg-surface-2 text-muted hover:text-ink"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <dl>{renderSection(tab, d)}</dl>
      <div className="mt-4 border-t border-line pt-4"><ReportActions d={d} /></div>
    </Panel>
  );
}

export function SpecSheet() {
  const d = useDevice();
  if (!d) return <Loading />;
  return (
    <div className="space-y-4">
      <ReportActions d={d} />
      <div className="grid gap-4 lg:grid-cols-2">
        {TABS.map((t) => (
          <Panel key={t} title={t}>
            <dl>{renderSection(t, d)}</dl>
          </Panel>
        ))}
      </div>
    </div>
  );
}

export function ScoreCard() {
  const d = useDevice();
  if (!d) return <Loading />;
  const s = computeScores(d);
  const items: [string, number | null, string][] = [
    ["Performance", s.performance, "CPU 40% · RAM 35% · GPU 25%"],
    ["Gaming", s.gaming, "GPU 55% · RAM 25% · CPU 20%"],
    ["Developer", s.developer, "CPU 45% · RAM 45% · GPU 10%"],
    ["Productivity", s.productivity, "RAM 45% · CPU 45% · GPU 10%"],
  ];
  return (
    <Panel title="Device scores">
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <div className="flex flex-col items-center justify-center rounded-xl border border-line bg-bg/60 p-5 text-center">
          <p className="text-sm text-muted">Overall</p>
          <p className="mt-1 font-mono text-5xl font-semibold">{s.overall ?? "—"}</p>
          <div className="mt-2"><Badge tone={scoreTone(s.overall)}>{scoreLabel(s.overall)}</Badge></div>
        </div>
        <div className="space-y-4">
          {items.map(([name, v, w]) => (
            <div key={name}>
              <div className="mb-1 flex items-baseline justify-between gap-3">
                <span className="font-medium">{name}</span>
                <span className="font-mono text-sm">{v ?? "—"}<span className="text-muted">/100</span></span>
              </div>
              <Meter value={v ?? 0} tone={scoreTone(v) === "neutral" ? "accent" : scoreTone(v)} />
              <p className="mt-1 text-xs text-muted">{w}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Stat label="CPU input" value={s.cpu ?? "—"} sub={d.cores ? `${d.cores} logical processors` : "Not reported"} />
        <Stat label="RAM input" value={s.ram ?? "—"} sub={ramLabel(d.memory, d.ua)} />
        <Stat label="GPU input" value={s.gpu ?? "—"} sub={s.gpuBasis} />
      </div>
      <p className="mt-4 text-sm text-muted">
        Scores are a rough guide built only from what your browser reports. They are not a benchmark. For measured
        numbers, run the{" "}<Link className="text-accent underline" href="/check-my-pc-performance/">performance test</Link>.
      </p>
    </Panel>
  );
}
