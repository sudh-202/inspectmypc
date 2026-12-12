"use client";

import type { ReactNode } from "react";
import { useDevice } from "@/lib/useDevice";
import { osLabel, ramLabel, gpuLabel } from "@/components/tools/DeviceReport";
import LiveTrace from "@/components/LiveTrace";
import { IconValue } from "@/components/DeviceIcon";
import { osIcon, browserIcon, gpuIcon } from "@/lib/deviceIcons";
import Icon from "@/components/Icon";

function Tile({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`min-w-0 rounded-3xl border border-line bg-surface/70 p-4 backdrop-blur-xl sm:p-5 ${className}`}>{children}</div>;
}

function Label({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-medium text-muted">
      <span className="grid size-7 place-items-center rounded-lg bg-surface-2 text-accent"><Icon name={icon} className="size-3.5" /></span>
      {children}
    </p>
  );
}

/** Live readout of this device as a glassy bento grid, with the site's numbers underneath. */
export default function LiveBento({ stats }: { stats?: [ReactNode, string][] }) {
  const d = useDevice();
  const dash = "…";
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[2.5rem]" aria-hidden="true">
        <div className="absolute -left-10 top-0 size-72 rounded-full bg-signal/20 blur-3xl" />
        <div className="absolute -right-10 bottom-0 size-72 rounded-full bg-warn/15 blur-3xl" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
        <Tile className="col-span-2 flex flex-col lg:col-span-3 lg:row-span-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-lg font-bold leading-tight">This device, read just now</p>
              <p className="mt-0.5 text-sm text-muted">It never leaves this tab.</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ok-soft px-3 py-1 text-xs font-semibold text-ok"><span className="size-1.5 animate-pulse rounded-full bg-ok" />live</span>
          </div>
          <div className="mt-5 flex-1">
            <Label icon="monitor">Operating system</Label>
            <p className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{d ? <IconValue size="lg" icons={[osIcon(d)]}>{osLabel(d)}</IconValue> : dash}</p>
            <p className="mt-1 text-sm text-muted">{d ? <IconValue icons={[browserIcon(d.ua.browser)]}>{`${d.ua.browser} ${d.ua.browserVersion?.split(".")[0] ?? ""}, ${d.ua.engine} engine`}</IconValue> : dash}</p>
          </div>
          <LiveTrace className="mt-5" />
        </Tile>
        <Tile className="col-span-2 lg:col-span-3">
          <Label icon="box">Graphics</Label>
          <p className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">{d ? <IconValue size="lg" icons={[gpuIcon(gpuLabel(d))]}>{gpuLabel(d)}</IconValue> : dash}</p>
          <p className="mt-1 text-sm text-muted">{d?.gpu.webgl2 ? "WebGL 2 ready" : d ? "WebGL 2 not available" : dash}</p>
        </Tile>
        <Tile>
          <Label icon="cpu">CPU threads</Label>
          <p className="mt-2 font-display text-3xl font-extrabold">{d?.cores ?? dash}</p>
        </Tile>
        <Tile>
          <Label icon="memory-stick">Memory</Label>
          <p className="mt-2 font-display text-xl font-extrabold leading-tight sm:text-2xl">{d ? ramLabel(d.memory, d.ua) : dash}</p>
        </Tile>
        <Tile className="col-span-2 lg:col-span-1">
          <Label icon="maximize">Screen</Label>
          <p className="mt-2 font-display text-xl font-extrabold leading-tight sm:text-2xl">{d ? `${d.screen.physicalWidth}×${d.screen.physicalHeight}` : dash}</p>
          <p className="text-xs text-muted">{d ? `${d.screen.dpr}x scaling` : ""}</p>
        </Tile>
        {stats && <Tile className="col-span-2 lg:col-span-6">
          <ul className="grid grid-cols-3 gap-y-4 sm:grid-cols-6">
            {stats.map(([n, l]) => (
              <li key={l} className="px-2 text-center">
                <p className="font-display text-2xl font-extrabold sm:text-3xl">{n}</p>
                <p className="text-xs text-muted sm:text-sm">{l}</p>
              </li>
            ))}
          </ul>
        </Tile>}
      </div>
    </div>
  );
}
