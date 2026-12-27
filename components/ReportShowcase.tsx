"use client";

import { useState, type ReactNode } from "react";
import Link from "@/components/Link";
import { useDevice, computeScores, scoreLabel, type DeviceInfo } from "@/lib/useDevice";
import { formatBytes } from "@/lib/detect";
import { osLabel, ramLabel, gpuLabel, archLabel } from "@/components/tools/DeviceReport";
import { ReportActions } from "@/components/tools/ShareReport";
import { IconValue } from "@/components/DeviceIcon";
import { osIcon, browserIcon, chipIcon, archIcon, gpuIcon, flagFor } from "@/lib/deviceIcons";
import Icon from "@/components/Icon";

const TABS = [
  { id: "System", icon: "monitor" },
  { id: "Display", icon: "maximize" },
  { id: "Hardware", icon: "cpu" },
  { id: "Network", icon: "wifi" },
  { id: "Battery", icon: "battery" },
  { id: "Storage", icon: "hard-drive" },
] as const;
type Tab = (typeof TABS)[number]["id"];

type Fact = [label: string, value: ReactNode, wide?: boolean];

function facts(tab: Tab, d: DeviceInfo): Fact[] {
  const v = (x: unknown) => (x == null || x === "" ? "Not reported" : String(x));
  switch (tab) {
    case "System":
      return [
        ["Device", v(d.ua.deviceType)], ["Operating system", <IconValue stack key="os" icons={[osIcon(d)]}>{osLabel(d)}</IconValue>],
        ["Architecture", <IconValue stack key="arch" icons={[chipIcon(d), archIcon(archLabel(d))]}>{v(archLabel(d))}</IconValue>],
        ["Browser", <IconValue stack key="br" icons={[browserIcon(d.ua.browser)]}>{`${d.ua.browser} ${d.ua.browserVersion?.split(".")[0] ?? ""}`}</IconValue>], ["Engine", v(d.ua.engine)], ["Language", v(d.languages[0])],
        ["Time zone", <IconValue stack key="tz" icons={[flagFor(d.timezone)]}>{v(d.timezone?.replace("/", "/\u200b"))}</IconValue>], ["Cookies", d.cookies ? "Enabled" : "Disabled"],
      ];
    case "Display":
      return [
        ["Resolution", `${d.screen.physicalWidth} × ${d.screen.physicalHeight}`], ["Scaling", `${d.screen.dpr}x`], ["Colour depth", `${d.screen.colorDepth}-bit`],
        ["Viewport", `${d.screen.viewportWidth} × ${d.screen.viewportHeight}`], ["Orientation", v(d.screen.orientation)], ["Touch points", v(d.screen.touchPoints)],
      ];
    case "Hardware":
      return [
        ["CPU threads", v(d.cores)], ["Memory", ramLabel(d.memory, d.ua)], ["Graphics", <IconValue stack key="gpu" icons={[gpuIcon(gpuLabel(d))]}>{gpuLabel(d)}</IconValue>, true],
        ["Backend", v(d.gpu.backend)], ["WebGL", `${d.gpu.webgl2 ? "WebGL 2" : d.gpu.webgl1 ? "WebGL 1" : "None"}`],
        ...(d.gpuMatch ? ([["Database",{" "}<Link key="g" className="text-accent underline" href={`/gpu/${d.gpuMatch.gpu.slug}/`}>{d.gpuMatch.gpu.name} specs</Link>, true]] as Fact[]) : []),
      ];
    case "Network":
      return [
        ["Status", d.net.online ? "Online" : "Offline"], ["Connection", v(d.net.effectiveType)],
        ["Downlink", d.net.downlink != null ? `${d.net.downlink} Mbps` : "Not reported"], ["Round trip", d.net.rtt != null ? `${d.net.rtt} ms` : "Not reported"],
      ];
    case "Battery":
      return d.battery.supported && d.battery.level != null
        ? [["Charge", `${Math.round(d.battery.level * 100)}%`], ["Charging", d.battery.charging ? "Yes" : "No"]]
        : [["Battery", "This browser does not expose it. Chromium does; Firefox and Safari don't.", true]];
    case "Storage":
      return [
        ["Quota for this site", formatBytes(d.storage.quota)], ["Used by this site", formatBytes(d.storage.usage)],
        ["Persistent", d.storage.persisted == null ? "Not reported" : d.storage.persisted ? "Granted" : "Not granted"],
      ];
  }
}

function Ring({ value }: { value: number | null }) {
  const r = 52, c = 2 * Math.PI * r, pct = Math.max(0, Math.min(100, value ?? 0)) / 100;
  return (
    <svg viewBox="0 0 128 128" className="size-40 -rotate-90" role="img" aria-label={`Overall score ${value ?? "unknown"} out of 100`}>
      <circle cx="64" cy="64" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="12" />
      <circle cx="64" cy="64" r={r} fill="none" stroke="var(--signal)" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${c * pct} ${c}`} />
    </svg>
  );
}

function Bar({ name, value, weights }: { name: string; value: number | null; weights: string }) {
  return (
    <div className="rounded-2xl bg-surface-2 p-4">
      <div className="flex items-baseline justify-between">
        <span className="font-semibold">{name}</span>
        <span className="font-display text-xl font-extrabold">{value ?? "—"}</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-bg">
        <div className="h-full rounded-full bg-signal" style={{ width: `${value ?? 0}%` }} />
      </div>
      <p className="mt-2 text-xs text-muted">{weights}</p>
    </div>
  );
}

/** Home-page version of the device report and score card: one board, fact tiles instead of table rows. */
export default function ReportShowcase() {
  const d = useDevice();
  const [tab, setTab] = useState<Tab>("System");
  if (!d) {
    return <div className="h-[34rem] animate-pulse rounded-3xl border border-line bg-surface" aria-hidden="true" />;
  }
  const s = computeScores(d);
  const list = facts(tab, d);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      {/* Report */}
      <section className="rounded-3xl border border-line bg-surface p-5 sm:p-7">
        <h3 className="font-display text-xl font-bold">Device report</h3>
        <div role="tablist" aria-label="Report sections" className="mt-4 grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`flex min-w-0 items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-sm font-semibold transition sm:justify-start sm:gap-2 sm:px-3.5 ${tab === t.id ? "bg-signal text-signal-ink" : "bg-surface-2 text-muted hover:text-ink"}`}
            >
              <Icon name={t.icon} className="size-4" />{t.id}
            </button>
          ))}
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">
          {list.map(([label, value, wide]) => (
            <div key={label} className={`min-w-0 rounded-2xl bg-surface-2 p-3.5 sm:p-4 ${wide ? "col-span-2" : ""}`}>
              <dt className="text-xs font-medium text-muted">{label}</dt>
              <dd className="mt-1 break-words font-semibold leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 border-t border-line pt-5"><ReportActions d={d} /></div>
      </section>

      {/* Scores */}
      <section className="rounded-3xl border border-line bg-surface p-5 sm:p-7">
        <h3 className="font-display text-xl font-bold">Device scores</h3>
        <div className="mt-4 flex flex-col items-center gap-2 rounded-2xl bg-surface-2 p-5">
          <div className="relative grid place-items-center">
            <Ring value={s.overall} />
            <div className="absolute text-center">
              <p className="font-display text-5xl font-extrabold leading-none">{s.overall ?? "—"}</p>
              <p className="mt-1 text-sm font-semibold text-muted">{scoreLabel(s.overall)}</p>
            </div>
          </div>
          <p className="text-sm text-muted">Overall, out of 100</p>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Bar name="Performance" value={s.performance} weights="CPU 40 · RAM 35 · GPU 25" />
          <Bar name="Gaming" value={s.gaming} weights="GPU 55 · RAM 25 · CPU 20" />
          <Bar name="Developer" value={s.developer} weights="CPU 45 · RAM 45 · GPU 10" />
          <Bar name="Productivity" value={s.productivity} weights="RAM 45 · CPU 45 · GPU 10" />
        </div>
        <ul className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[["CPU", s.cpu], ["RAM", s.ram], ["GPU", s.gpu]].map(([k, val]) => (
            <li key={String(k)} className="rounded-xl border border-line px-2 py-3">
              <p className="font-display text-xl font-extrabold">{val ?? "—"}</p>
              <p className="text-xs text-muted">{k} input</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          A rough guide from what your browser reports, not a benchmark. For measured numbers, run the{" "}
          <Link className="text-accent underline" href="/check-my-pc-performance/">performance test</Link>.
        </p>
      </section>
    </div>
  );
}

/** Spec-sheet version: every section as its own tile card, for the specs page. */
export function SpecBoard() {
  const d = useDevice();
  if (!d) return <div className="h-[34rem] animate-pulse rounded-3xl border border-line bg-surface" aria-hidden="true" />;
  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-line bg-surface p-5 sm:p-6"><ReportActions d={d} /></div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2">
        {TABS.map((t) => (
          <section key={t.id} className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
            <h3 className="flex items-center gap-2.5 font-display text-lg font-bold">
              <span className="grid size-9 place-items-center rounded-xl bg-signal text-signal-ink"><Icon name={t.icon} className="size-4" /></span>
              {t.id}
            </h3>
            <dl className="mt-4 grid grid-cols-2 gap-2.5">
              {facts(t.id, d).map(([label, value, wide]) => (
                <div key={label} className={`min-w-0 rounded-2xl bg-surface-2 p-3.5 ${wide ? "col-span-2" : ""}`}>
                  <dt className="text-xs font-medium text-muted">{label}</dt>
                  <dd className="mt-1 break-words font-semibold leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
