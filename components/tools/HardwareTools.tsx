"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { useDevice } from "@/lib/useDevice";
import { classifyGpu, formatDuration } from "@/lib/detect";
import { Panel, Stat, Row, Badge, Note, Meter } from "@/components/ui";
import { CopyButton, gpuLabel, ramLabel } from "./DeviceReport";
import { IconValue } from "@/components/DeviceIcon";
import { osIcon, browserIcon, gpuIcon } from "@/lib/deviceIcons";
import { memoryCap } from "@/lib/detect";

function Skeleton({ h = 220 }: { h?: number }) {
  return <div className="animate-pulse rounded-xl border border-line bg-surface-2" style={{ height: h }} />;
}

/* ---------------- GPU ---------------- */

const CLASS_TEXT: Record<string, [string, "ok" | "warn" | "bad" | "neutral" | "accent"]> = {
  discrete: ["Dedicated graphics card", "ok"],
  apple: ["Apple silicon GPU", "accent"],
  integrated: ["Integrated graphics", "warn"],
  software: ["Software rendering (no GPU acceleration)", "bad"],
  unknown: ["Type not recognised", "neutral"],
};

export function GpuTool() {
  const d = useDevice();
  if (!d) return <Skeleton />;
  const g = d.gpu;
  const cls = classifyGpu(g.cleanName ?? g.renderer);
  const [clsText, clsTone] = CLASS_TEXT[cls];
  return (
    <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
      <Panel title="Your graphics" actions={<CopyButton label="Copy" text={() => `GPU: ${gpuLabel(d)}\nRenderer: ${g.renderer}\nVendor: ${g.vendor}\nWebGL2: ${g.webgl2}`} />}>
        <p className="font-mono text-2xl font-semibold leading-tight sm:text-3xl"><IconValue size="lg" icons={[gpuIcon(gpuLabel(d))]}>{gpuLabel(d)}</IconValue></p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge tone={clsTone}>{clsText}</Badge>
          {g.backend && <Badge>{g.backend}</Badge>}
          {g.masked && <Badge tone="warn">Name hidden by browser</Badge>}
        </div>
        {d.gpuMatch ? (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat label="Video memory" value={d.gpuMatch.gpu.memoryGB ? `${d.gpuMatch.gpu.memoryGB} GB` : "—"} sub="Published spec" />
            <Stat label="FP32 compute" value={d.gpuMatch.gpu.fp32Gflops ? `${(d.gpuMatch.gpu.fp32Gflops / 1000).toFixed(1)} TFLOPS` : "—"} sub="Published spec" />
            <Stat label="Full specs" value={<Link className="text-accent underline" href={`/gpu/${d.gpuMatch.gpu.slug}/`}>Open →</Link>} mono={false} />
          </div>
        ) : null}
        {d.gpuMatch?.laptopVariant && (
          <div className="mt-3"><Note tone="warn">This is the laptop version. Laptop GPUs usually run at lower power and clocks than the desktop card whose published specs are shown.</Note></div>
        )}
        {cls === "integrated" && /windows/i.test(d.ua.os) && (
          <div className="mt-3">
            <Note>If this laptop also has an NVIDIA or AMD card, the browser may be running on the integrated chip. Set your browser to <strong>High performance</strong> in Settings &gt; System &gt; Display &gt; Graphics, restart it, and reload this page.</Note>
          </div>
        )}
      </Panel>
      <Panel title="WebGL details">
        <dl>
          <Row label="Vendor string" value={g.vendor} />
          <Row label="Renderer string" value={<span className="text-xs">{g.renderer ?? "—"}</span>} />
          <Row label="WebGL 1" value={g.webgl1 ? "Supported" : "No"} />
          <Row label="WebGL 2" value={g.webgl2 ? "Supported" : "No"} />
          <Row label="Shading language" value={<span className="text-xs">{g.shadingLanguage ?? "—"}</span>} />
          <Row label="Max texture size" value={g.maxTextureSize ? `${g.maxTextureSize} px` : null} />
          <Row label="Max viewport" value={g.maxViewport} />
          <Row label="Max anisotropy" value={g.maxAnisotropy ? `${g.maxAnisotropy}x` : null} />
          <Row label="WebGL extensions" value={g.extensions || null} />
        </dl>
        <p className="mt-3 text-sm text-muted">Need WebGPU details too? Try the <Link className="text-accent underline" href="/webgpu-check/">WebGPU check</Link>.</p>
      </Panel>
    </div>
  );
}

/* ---------------- RAM ---------------- */

const RAM_TIERS = [
  { gb: 2, text: "Very limited. Expect slowdowns with more than a couple of browser tabs on a modern OS." },
  { gb: 4, text: "Enough for basic browsing, email and documents, one thing at a time." },
  { gb: 8, text: "Comfortable for everyday use. Many newer games ask for 16 GB." },
  { gb: 16, text: "A good amount for games, photo editing and lots of tabs." },
  { gb: 32, text: "Plenty, also for video editing and virtual machines." },
];

export function RamTool() {
  const d = useDevice();
  if (!d) return <Skeleton />;
  // Only reached on the client (useDevice is null during SSR), so reading performance here is safe.
  const heap = (performance as Performance & { memory?: { jsHeapSizeLimit: number } }).memory?.jsHeapSizeLimit ?? null;
  const m = d.memory;
  const cap = memoryCap();
  const tier = m == null || (m === 8 && cap === 8) ? null : RAM_TIERS.find((t) => m <= t.gb) ?? RAM_TIERS[RAM_TIERS.length - 1];
  return (
    <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
      <Panel title="Reported memory">
        <p className="font-mono text-4xl font-semibold">{ramLabel(m, d.ua)}</p>
        {m != null ? (
          <>
            <div className="mt-4 flex gap-1.5" aria-hidden="true">
              {(cap === 32 ? [2, 4, 8, 16, 32] : [0.25, 0.5, 1, 2, 4, 8]).map((v) => (
                <div key={v} className={`flex-1 rounded-md py-1.5 text-center font-mono text-xs ${v === m ? "bg-accent text-on-accent" : "bg-surface-2 text-muted"}`}>
                  {v >= 1 ? v : v === 0.5 ? "½" : "¼"}
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted">The only values this browser can report, in GB. Real amounts are rounded to one of these.</p>
            {tier ? <p className="mt-4">{tier.text}</p> : <p className="mt-4">This browser stops counting at 8 GB, so you may have more. Current Chrome and Edge on a computer count up to 32 GB.</p>}
          </>
        ) : (
          <div className="mt-4">
            <Note>{d.ua.browser} does not share memory size with websites. Open this page in Chrome or Edge, or check Task Manager &gt; Performance &gt; Memory on Windows, or About This Mac on a Mac.</Note>
          </div>
        )}
      </Panel>
      <Panel title="Related readings">
        <dl>
          <Row label="CPU threads" value={d.cores} />
          <Row label="Browser" value={`${d.ua.browser} ${d.ua.browserVersion?.split(".")[0] ?? ""}`} />
          <Row label="JS heap limit (this tab)" value={heap ? `${(heap / 1024 ** 3).toFixed(1)} GB` : "Not reported"} />
          <Row label="Device type" value={d.ua.deviceType} mono={false} />
        </dl>
        <p className="mt-3 text-sm text-muted">The heap limit is how much memory this one tab may use for JavaScript. It is set by the browser and is not your installed RAM.</p>
      </Panel>
    </div>
  );
}

/* ---------------- Browser ---------------- */

type FeatureTest = [string, () => boolean | Promise<boolean>];

const FEATURES: FeatureTest[] = [
  ["WebAssembly", () => typeof WebAssembly === "object"],
  ["WebGL 2", () => !!document.createElement("canvas").getContext("webgl2")],
  ["WebGPU", () => "gpu" in navigator],
  ["Service workers (offline apps)", () => "serviceWorker" in navigator],
  ["WebRTC (video calls)", () => "RTCPeerConnection" in window],
  ["WebCodecs", () => "VideoEncoder" in window],
  ["Camera and microphone access", () => !!navigator.mediaDevices?.getUserMedia],
  ["Screen sharing", () => !!navigator.mediaDevices && "getDisplayMedia" in navigator.mediaDevices],
  ["Gamepad API", () => "getGamepads" in navigator],
  ["WebHID", () => "hid" in navigator],
  ["WebUSB", () => "usb" in navigator],
  ["Web Bluetooth", () => "bluetooth" in navigator],
  ["Web Serial", () => "serial" in navigator],
  ["Battery status", () => "getBattery" in navigator],
  ["Clipboard API", () => !!navigator.clipboard],
  ["Notifications", () => "Notification" in window],
  ["Web Share", () => "share" in navigator],
  ["IndexedDB", () => "indexedDB" in window],
  ["Shared memory (cross-origin isolated)", () => window.crossOriginIsolated === true],
  [
    "AVIF images",
    () =>
      new Promise<boolean>((res) => {
        const img = new Image();
        img.onload = () => res(img.width > 0);
        img.onerror = () => res(false);
        img.src =
          "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=";
      }),
  ],
];

export function BrowserTool() {
  const d = useDevice();
  const [feats, setFeats] = useState<[string, boolean][] | null>(null);
  useEffect(() => {
    (async () => {
      const out: [string, boolean][] = [];
      for (const [name, fn] of FEATURES) {
        let ok = false;
        try {
          ok = await fn();
        } catch {
          ok = false;
        }
        out.push([name, ok]);
      }
      setFeats(out);
    })();
  }, []);
  if (!d) return <Skeleton />;
  const major = d.ua.browserVersion?.split(".")[0];
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
      <Panel title="You are using" actions={<CopyButton label="Copy" text={() => `${d.ua.browser} ${d.ua.browserVersion}\n${navigator.userAgent}`} />}>
        <p className="font-mono text-3xl font-semibold"><IconValue size="lg" icons={[browserIcon(d.ua.browser)]}>{d.ua.browser} {major}</IconValue></p>
        <dl className="mt-4">
          <Row label="Full version" value={d.ua.browserVersion} />
          <Row label="Rendering engine" value={d.ua.engine} />
          <Row label="Operating system" value={<IconValue icons={[osIcon(d)]}>{[d.ua.os, d.ua.osVersion].filter(Boolean).join(" ")}</IconValue>} mono={false} />
          <Row label="Mobile" value={d.ua.mobile ? "Yes" : "No"} />
          <Row label="Cookies" value={d.cookies ? "Enabled" : "Disabled"} />
          <Row label="Built-in PDF viewer" value={d.pdfViewer == null ? null : d.pdfViewer ? "Yes" : "No"} />
          <Row label="Languages" value={d.languages.join(", ")} />
          <Row label="Version source" value={d.ua.highEntropy ? "Client Hints (precise)" : "User-agent string"} mono={false} />
        </dl>
        <p className="mt-4 break-all rounded-lg bg-surface-2 p-3 font-mono text-xs text-muted">{navigator.userAgent}</p>
      </Panel>
      <Panel title="Feature support">
        {!feats ? (
          <p className="text-sm text-muted">Testing…</p>
        ) : (
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {feats.map(([n, ok]) => (
              <li key={n} className="flex items-center justify-between gap-3 border-b border-line py-1.5 text-sm">
                <span>{n}</span>
                <Badge tone={ok ? "ok" : "neutral"}>{ok ? "Yes" : "No"}</Badge>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

/* ---------------- Battery ---------------- */

export function BatteryTool() {
  const d = useDevice();
  if (!d) return <Skeleton />;
  const b = d.battery;
  if (!b.supported || b.level == null) {
    return (
      <Panel title="Battery">
        <Note tone="warn">
          {d.ua.browser} doesn&apos;t share battery information with websites (Firefox and Safari removed the Battery
          Status API for privacy reasons). Open this page in Chrome, Edge, Opera or Brave, or use the system methods
          below.
        </Note>
      </Panel>
    );
  }
  const pct = Math.round(b.level * 100);
  const tone = pct >= 50 ? "ok" : pct >= 20 ? "warn" : "bad";
  const looksLikeDesktop = pct === 100 && b.charging && (b.chargingTime === 0 || b.chargingTime === Infinity) && b.dischargingTime === Infinity;
  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
      <Panel title="Live battery status">
        <div className="flex items-end gap-4">
          <p className="font-mono text-6xl font-semibold">{pct}%</p>
          <Badge tone={b.charging ? "ok" : "neutral"}>{b.charging ? "Charging / plugged in" : "On battery"}</Badge>
        </div>
        <div className="mt-4"><Meter value={pct} tone={tone} /></div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Stat label="Time to full" value={b.charging ? formatDuration(b.chargingTime) : "—"} />
          <Stat label="Time remaining" value={!b.charging ? formatDuration(b.dischargingTime) : "—"} />
        </div>
        <p className="mt-3 text-xs text-muted">Updates live. Time estimates can take a few minutes to appear after you plug in or unplug.</p>
      </Panel>
      <Panel title="What this means">
        {looksLikeDesktop ? (
          <Note>A steady 100% and charging with no time estimates usually means there is no battery (a desktop) or the OS is not reporting one.</Note>
        ) : (
          <p className="text-sm leading-relaxed">
            Browsers can see charge level and charging state, not wear. To check health (how much capacity the battery
            has lost), run{" "}<code className="rounded bg-surface-2 px-1">powercfg /batteryreport</code>{" "}on Windows or open
            System Settings &gt; Battery on a Mac. The guide below walks through both.
          </p>
        )}
        <p className="mt-3 text-sm">
          <Link className="text-accent underline" href="/blog/how-to-check-battery-health/">How to check battery health on Windows, Mac and Linux →</Link>
        </p>
      </Panel>
    </div>
  );
}
