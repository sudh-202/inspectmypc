"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { useDevice } from "@/lib/useDevice";
import { Panel, Stat, Row, Badge, Note } from "@/components/ui";
import { CopyButton } from "./DeviceReport";
import { memoryCap } from "@/lib/detect";

function Skeleton({ h = 220 }: { h?: number }) {
  return <div className="animate-pulse rounded-xl border border-line bg-surface-2" style={{ height: h }} />;
}

/* ---------------- Windows 11 ---------------- */

type Status = "pass" | "fail" | "unknown" | "manual";

const STATUS: Record<Status, [string, "ok" | "bad" | "neutral" | "warn"]> = {
  pass: ["Looks OK", "ok"],
  fail: ["Doesn't meet", "bad"],
  unknown: ["Browser can't tell", "neutral"],
  manual: ["Check in Windows", "warn"],
};

export function Win11Tool() {
  const d = useDevice();
  if (!d) return <Skeleton h={420} />;
  const isWindows = d.ua.os === "Windows";
  const onWin11 = isWindows && d.ua.osVersion === "11";
  const arch64: Status = d.ua.bitness === "64" ? "pass" : d.ua.bitness === "32" ? "fail" : "unknown";
  const ram: Status = d.memory == null ? "unknown" : d.memory >= 4 ? "pass" : "fail";
  const cores: Status = d.cores == null ? "unknown" : d.cores >= 2 ? "pass" : "fail";
  const res = d.screen.physicalHeight >= 720 && d.screen.physicalWidth >= 1280 ? "pass" : "fail";
  const gpu: Status = d.gpu.webgl2 && !d.gpu.software ? "manual" : d.gpu.software ? "fail" : "unknown";
  const rows: { req: string; detail: string; status: Status; how?: string }[] = [
    { req: "64-bit processor", detail: d.ua.bitness ? `${d.ua.bitness}-bit ${d.ua.architecture ?? ""}`.trim() : "Not reported by this browser", status: arch64 },
    { req: "2 or more CPU cores", detail: d.cores ? `${d.cores} logical processors` : "Not reported", status: cores },
    { req: "4 GB RAM or more", detail: d.memory != null ? (d.memory >= memoryCap() ? `${d.memory} GB or more` : `${d.memory} GB reported`) : "Not reported by this browser", status: ram },
    { req: "720p display", detail: `${d.screen.physicalWidth} × ${d.screen.physicalHeight} pixels`, status: res as Status },
    { req: "DirectX 12 / WDDM 2.0 graphics", detail: d.gpu.cleanName ?? "Unknown", status: gpu, how: "Run dxdiag; the System tab shows the DirectX version and the Display tab shows the driver model (WDDM)." },
    { req: "CPU on Microsoft's supported list", detail: "Browsers can't read the CPU model", status: "manual", how: "Find the model in Settings > System > About, then search Microsoft's supported Intel, AMD and Qualcomm processor lists." },
    { req: "TPM 2.0", detail: "Not visible to websites", status: "manual", how: "Press Win + R, type tpm.msc. 'Specification Version: 2.0' means you're fine." },
    { req: "UEFI with Secure Boot capable", detail: "Not visible to websites", status: "manual", how: "Press Win + R, type msinfo32. Check BIOS Mode (UEFI) and Secure Boot State." },
    { req: "64 GB storage", detail: "Websites can't see disk size", status: "manual", how: "File Explorer > This PC shows each drive's size." },
  ];
  const fails = rows.filter((r) => r.status === "fail").length;
  return (
    <div className="space-y-4">
      {onWin11 ? (
        <Note tone="ok">This browser reports that you are already running <strong>Windows 11</strong>.</Note>
      ) : !isWindows ? (
        <Note tone="warn">You&apos;re on {d.ua.os}. Run this page on the PC you want to check, in Chrome or Edge for the most detail.</Note>
      ) : fails ? (
        <Note tone="bad">{fails} requirement{fails > 1 ? "s" : ""} visibly not met. See details below.</Note>
      ) : (
        <Note tone="ok">Nothing the browser can see rules Windows 11 out. Confirm the four items marked &quot;Check in Windows&quot;.</Note>
      )}
      <Panel title="Requirement checklist" actions={<CopyButton label="Copy" text={() => rows.map((r) => `${r.req}: ${STATUS[r.status][0]} (${r.detail})`).join("\n")} />}>
        <ul>
          {rows.map((r) => (
            <li key={r.req} className="grid gap-1 border-b border-line py-3 last:border-0 sm:grid-cols-[1fr_auto] sm:items-start">
              <div>
                <p className="font-medium">{r.req}</p>
                <p className="font-mono text-sm text-muted">{r.detail}</p>
                {r.how && <p className="mt-1 text-sm">{r.how}</p>}
              </div>
              <div className="sm:pt-0.5"><Badge tone={STATUS[r.status][1]}>{STATUS[r.status][0]}</Badge></div>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

/* ---------------- Screen resolution ---------------- */

function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : a;
}

function resName(w: number, h: number) {
  const W = Math.max(w, h), H = Math.min(w, h);
  const map: [number, number, string][] = [
    [7680, 4320, "8K UHD"], [5120, 2880, "5K"], [3840, 2160, "4K UHD"], [3440, 1440, "UWQHD (ultrawide 1440p)"],
    [2560, 1600, "WQXGA"], [2560, 1440, "QHD / 1440p"], [2560, 1080, "UW-FHD (ultrawide 1080p)"], [1920, 1200, "WUXGA"],
    [1920, 1080, "Full HD / 1080p"], [1680, 1050, "WSXGA+"], [1600, 900, "HD+ / 900p"], [1536, 864, "1536×864 (1080p at 125% scaling)"],
    [1440, 900, "WXGA+"], [1366, 768, "HD (1366×768)"], [1280, 800, "WXGA"], [1280, 720, "HD / 720p"],
  ];
  return map.find(([a, b]) => a === W && b === H)?.[2] ?? null;
}

export function ScreenTool() {
  const d = useDevice();
  if (!d) return <Skeleton />;
  const s = d.screen;
  const g = gcd(s.physicalWidth, s.physicalHeight) || 1;
  let ratio = `${s.physicalWidth / g}:${s.physicalHeight / g}`;
  const r = s.physicalWidth / s.physicalHeight;
  if (Math.abs(r - 16 / 9) < 0.01) ratio = "16:9";
  else if (Math.abs(r - 16 / 10) < 0.01) ratio = "16:10";
  else if (Math.abs(r - 21 / 9) < 0.03) ratio = "~21:9 ultrawide";
  else if (Math.abs(r - 3 / 2) < 0.01) ratio = "3:2";
  const name = resName(s.physicalWidth, s.physicalHeight);
  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
      <Panel title="Your screen" actions={<CopyButton label="Copy" text={() => `Screen: ${s.physicalWidth}x${s.physicalHeight} (${s.width}x${s.height} CSS px @ ${s.dpr}x)\nViewport: ${s.viewportWidth}x${s.viewportHeight}`} />}>
        <p className="font-mono text-4xl font-semibold sm:text-5xl">{s.physicalWidth} × {s.physicalHeight}</p>
        <p className="mt-1 text-muted">{name ?? "Resolution"} · {ratio} · estimated physical pixels</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat label="Screen (CSS px)" value={`${s.width} × ${s.height}`} />
          <Stat label="Pixel ratio" value={`${s.dpr}x`} sub={s.dpr > 1 ? `${Math.round(s.dpr * 100)}% scaling or HiDPI` : "No scaling"} />
          <Stat label="Viewport" value={`${s.viewportWidth} × ${s.viewportHeight}`} sub="Updates as you resize" />
          <Stat label="Available area" value={`${s.availWidth} × ${s.availHeight}`} sub="Minus taskbar / dock" />
          <Stat label="Color depth" value={`${s.colorDepth}-bit`} />
          <Stat label="Orientation" value={s.orientation?.replace("-primary", "").replace("-secondary", " (flipped)") ?? "—"} />
        </div>
      </Panel>
      <Panel title="Notes">
        <ul className="space-y-3 text-sm leading-relaxed">
          <li>Physical pixels = CSS pixels × pixel ratio. If you&apos;ve zoomed this tab, the ratio includes the zoom, so reset zoom (Ctrl/Cmd + 0) for an accurate figure.</li>
          <li>With several monitors, this shows the one the browser window is on. Drag the window to another screen and reload.</li>
          <li>Want to see how fast the screen refreshes? Use the <Link className="text-accent underline" href="/refresh-rate-test/">refresh rate test</Link>. For HDR and color gamut, try the <Link className="text-accent underline" href="/hdr-check/">HDR check</Link>.</li>
        </ul>
      </Panel>
    </div>
  );
}

/* ---------------- Device fingerprint ---------------- */

async function sha256(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function canvasSignature(): string {
  try {
    const c = document.createElement("canvas");
    c.width = 240;
    c.height = 60;
    const ctx = c.getContext("2d");
    if (!ctx) return "unavailable";
    ctx.textBaseline = "top";
    ctx.font = "16px 'Arial'";
    ctx.fillStyle = "#f60";
    ctx.fillRect(100, 1, 62, 20);
    ctx.fillStyle = "#069";
    ctx.fillText("InspectMyPC ✓ 1.0 😀", 2, 15);
    ctx.fillStyle = "rgba(102, 204, 0, 0.7)";
    ctx.fillText("InspectMyPC ✓ 1.0 😀", 4, 17);
    return c.toDataURL();
  } catch {
    return "blocked";
  }
}

const FONT_LIST = ["Arial", "Calibri", "Cambria", "Consolas", "Courier New", "Georgia", "Helvetica", "Helvetica Neue", "Menlo", "Monaco", "Segoe UI", "Tahoma", "Times New Roman", "Trebuchet MS", "Ubuntu", "Verdana", "Roboto", "Noto Sans", "SF Pro Text", "Comic Sans MS"];

function detectFonts() {
  const c = document.createElement("canvas").getContext("2d");
  if (!c) return [];
  const test = "mmmmmmmmmmlli1WW";
  const base = ["monospace", "serif", "sans-serif"].map((b) => {
    c.font = `72px ${b}`;
    return c.measureText(test).width;
  });
  return FONT_LIST.filter((f) =>
    ["monospace", "serif", "sans-serif"].some((b, i) => {
      c.font = `72px '${f}', ${b}`;
      return c.measureText(test).width !== base[i];
    }),
  );
}

export function FingerprintTool() {
  const d = useDevice();
  const [res, setRes] = useState<{ attrs: [string, string][]; hash: string; canvasHash: string } | null>(null);
  useEffect(() => {
    if (!d) return;
    (async () => {
      const canvasHash = (await sha256(canvasSignature())).slice(0, 16);
      const fonts = detectFonts();
      const attrs: [string, string][] = [
        ["User agent", navigator.userAgent],
        ["Languages", d.languages.join(", ")],
        ["Time zone", d.timezone ?? "—"],
        ["Screen", `${d.screen.width}×${d.screen.height} @ ${d.screen.dpr}x, ${d.screen.colorDepth}-bit`],
        ["Available screen", `${d.screen.availWidth}×${d.screen.availHeight}`],
        ["CPU threads", String(d.cores ?? "—")],
        ["Device memory", d.memory != null ? `${d.memory} GB` : "hidden"],
        ["Touch points", String(d.screen.touchPoints)],
        ["GPU renderer", d.gpu.renderer ?? "hidden"],
        ["Canvas rendering hash", canvasHash],
        ["Detected fonts (of 20 tested)", fonts.length ? fonts.join(", ") : "none detected"],
        ["Cookies enabled", d.cookies ? "yes" : "no"],
        ["Do Not Track", d.doNotTrack ?? "unset"],
        ["PDF viewer", d.pdfViewer == null ? "unknown" : d.pdfViewer ? "yes" : "no"],
      ];
      const hash = (await sha256(attrs.map((a) => a.join("=")).join("|"))).slice(0, 32);
      setRes({ attrs, hash, canvasHash });
    })();
  }, [d]);
  if (!d || !res) return <Skeleton h={360} />;
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
      <Panel title="Your fingerprint ID">
        <p className="break-all font-mono text-2xl font-semibold">{res.hash}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          A SHA-256 hash of the {res.attrs.length} attributes on the right, computed in your browser. It isn&apos;t
          sent or stored anywhere. Reload the page: if the ID stays the same, a site using these signals could
          recognise this browser without cookies.
        </p>
        <div className="mt-4"><CopyButton label="Copy attributes" text={() => res.attrs.map((a) => a.join(": ")).join("\n")} /></div>
      </Panel>
      <Panel title="What websites can read">
        <dl>
          {res.attrs.map(([k, v]) => (
            <Row key={k} label={k} value={<span className="text-xs">{v}</span>} />
          ))}
        </dl>
      </Panel>
    </div>
  );
}
