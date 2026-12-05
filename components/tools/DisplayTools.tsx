"use client";

import { useEffect, useRef, useState } from "react";
import { Panel, Stat, Row, Button, Note, Badge } from "@/components/ui";
import { getWebGPU, type WebGPUInfo } from "@/lib/detect";

/* ---------------- Dead pixel ---------------- */

const COLORS: [string, string][] = [
  ["#000000", "Black: look for bright dots (stuck or hot pixels)"],
  ["#ffffff", "White: look for dark dots (dead pixels)"],
  ["#ff0000", "Red"],
  ["#00ff00", "Green"],
  ["#0000ff", "Blue"],
  ["#00ffff", "Cyan"],
  ["#ff00ff", "Magenta"],
  ["#ffff00", "Yellow"],
  ["#808080", "Mid grey: uniformity and dirty screen effect"],
];

export function DeadPixelTest() {
  const [active, setActive] = useState(false);
  const [i, setI] = useState(0);
  const [hint, setHint] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    const key = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); setI((x) => (x + 1) % COLORS.length); }
      if (["ArrowLeft", "ArrowUp"].includes(e.key)) { e.preventDefault(); setI((x) => (x - 1 + COLORS.length) % COLORS.length); }
      if (e.key === "Escape") exit();
    };
    const fs = () => { if (!document.fullscreenElement) setActive(false); };
    window.addEventListener("keydown", key);
    document.addEventListener("fullscreenchange", fs);
    const t = setTimeout(() => setHint(false), 3500);
    return () => { window.removeEventListener("keydown", key); document.removeEventListener("fullscreenchange", fs); clearTimeout(t); };
  }, [active]);

  async function start(idx = 0) {
    setI(idx);
    setHint(true);
    setActive(true);
    try { await ref.current?.requestFullscreen(); } catch { /* fullscreen refused: still show overlay */ }
  }
  function exit() {
    setActive(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }

  return (
    <>
      <Panel>
        <p className="mb-4 text-sm">Press start to fill the screen with solid colors. Click, tap or use the arrow keys to switch color, and Esc to exit. Clean the screen first: dust looks a lot like a dead pixel.</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-9">
          {COLORS.map(([c, name], idx) => (
            <button key={c} onClick={() => start(idx)} title={name} aria-label={`Start with ${name.split(":")[0]}`}
              className="aspect-square rounded-lg border border-line" style={{ background: c }} />
          ))}
        </div>
        <div className="mt-4"><Button onClick={() => start(0)}>Start full-screen test</Button></div>
      </Panel>
      <div
        ref={ref}
        onClick={() => setI((x) => (x + 1) % COLORS.length)}
        onMouseMove={() => setHint(true)}
        className={active ? "fixed inset-0 z-[100] cursor-none" : "hidden"}
        style={{ background: COLORS[i][0] }}
      >
        {hint && (
          <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 rounded-lg bg-black/70 px-4 py-2 text-center text-sm text-white">
            {i + 1}/{COLORS.length} · {COLORS[i][1]} · click or → for next · Esc to exit
          </div>
        )}
        {active && (
          <button onClick={(e) => { e.stopPropagation(); exit(); }} className="absolute right-3 top-3 rounded-md bg-black/60 px-3 py-1.5 text-sm text-white" style={{ cursor: "pointer" }}>
            Exit
          </button>
        )}
      </div>
    </>
  );
}

/* ---------------- Refresh rate ---------------- */

const COMMON_HZ = [24, 30, 48, 50, 60, 72, 75, 85, 90, 100, 110, 120, 144, 160, 165, 170, 175, 180, 200, 240, 280, 300, 360, 480, 500, 540];

export function RefreshRateTest() {
  const [hz, setHz] = useState<number | null>(null);
  const [frameMs, setFrameMs] = useState<number | null>(null);
  const [jitter, setJitter] = useState<number | null>(null);
  const [dropped, setDropped] = useState(0);
  const [samples, setSamples] = useState(0);
  const [hidden, setHidden] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let last = 0;
    let frame = 0;
    const deltas: number[] = [];
    let drops = 0;
    let lastUi = 0;
    const cells = 20;
    const tick = (t: number) => {
      if (last) {
        const d = t - last;
        deltas.push(d);
        if (deltas.length > 240) deltas.shift();
        const sorted = [...deltas].sort((a, b) => a - b);
        const med = sorted[Math.floor(sorted.length / 2)];
        if (deltas.length > 30 && d > med * 1.6) drops += Math.round(d / med) - 1;
        if (t - lastUi > 250 && deltas.length > 30) {
          lastUi = t;
          const mean = deltas.reduce((a, b) => a + b, 0) / deltas.length;
          const sd = Math.sqrt(deltas.reduce((a, b) => a + (b - mean) ** 2, 0) / deltas.length);
          setFrameMs(med);
          setHz(1000 / med);
          setJitter(sd);
          setDropped(drops);
          setSamples(deltas.length);
        }
      }
      last = t;
      frame++;
      const strip = stripRef.current;
      if (strip) {
        const on = frame % cells;
        for (let i = 0; i < strip.children.length; i++) {
          (strip.children[i] as HTMLElement).style.opacity = i === on ? "1" : "0.12";
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const vis = () => {
      setHidden(document.hidden);
      last = 0;
      deltas.length = 0;
    };
    document.addEventListener("visibilitychange", vis);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", vis); };
  }, []);

  const nearest = hz ? COMMON_HZ.reduce((a, b) => (Math.abs(b - hz) < Math.abs(a - hz) ? b : a)) : null;
  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <Panel title="Measured refresh rate">
        <div className="flex flex-wrap items-end gap-4">
          <p className="font-mono text-6xl font-semibold">{nearest ?? "…"}<span className="ml-1 text-2xl text-muted">Hz</span></p>
          {hz && <p className="pb-2 font-mono text-sm text-muted">raw {hz.toFixed(2)} Hz</p>}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Frame time" value={frameMs ? `${frameMs.toFixed(2)} ms` : "—"} />
          <Stat label="Jitter (std dev)" value={jitter ? `${jitter.toFixed(2)} ms` : "—"} />
          <Stat label="Skipped frames" value={dropped} sub="Since load" />
          <Stat label="Samples" value={samples} />
        </div>
        <p className="mb-2 mt-6 text-sm text-muted">Frame strip: one cell lights per frame. A smooth sweep means no skipped frames.</p>
        <div ref={stripRef} className="grid grid-cols-20 gap-1" style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}>
          {Array.from({ length: 20 }).map((_, i) => <div key={i} className="h-8 rounded bg-accent" style={{ opacity: 0.12 }} />)}
        </div>
        {hidden && <div className="mt-4"><Note tone="warn">The tab was hidden, so measurement restarted.</Note></div>}
      </Panel>
      <Panel title="If the number is lower than expected">
        <ul className="space-y-2.5 text-sm leading-relaxed">
          <li><strong>Check the OS setting.</strong> Windows: Settings &gt; System &gt; Display &gt; Advanced display &gt; Choose a refresh rate. macOS: System Settings &gt; Displays &gt; Refresh Rate.</li>
          <li><strong>Check the cable and port.</strong> High refresh rates at high resolution need DisplayPort or a recent HDMI port and cable. Plugging into the motherboard instead of the graphics card can also cap it.</li>
          <li><strong>Battery saver</strong> and some laptop power modes drop the display to 60 Hz.</li>
          <li><strong>Multiple monitors:</strong> some browsers sync to the slowest screen. Move the window and reload.</li>
          <li><strong>Variable refresh (G-Sync/FreeSync/ProMotion)</strong> can make the reading float below the maximum when little is moving.</li>
        </ul>
      </Panel>
    </div>
  );
}

/* ---------------- HDR & color ---------------- */

function mq(q: string) {
  return typeof window !== "undefined" && window.matchMedia(q).matches;
}

export function HdrCheck() {
  const [r, setR] = useState<null | Record<string, string | boolean>>(null);
  useEffect(() => {
    const read = () =>
      setR({
        hdr: mq("(dynamic-range: high)"),
        videoHdr: mq("(video-dynamic-range: high)"),
        gamut: mq("(color-gamut: rec2020)") ? "Rec. 2020" : mq("(color-gamut: p3)") ? "Display P3" : mq("(color-gamut: srgb)") ? "sRGB" : "Unknown",
        scheme: mq("(prefers-color-scheme: dark)") ? "Dark" : "Light",
        contrast: mq("(prefers-contrast: more)") ? "More" : mq("(prefers-contrast: less)") ? "Less" : "No preference",
        forced: mq("(forced-colors: active)"),
        motion: mq("(prefers-reduced-motion: reduce)") ? "Reduce" : "No preference",
        inverted: mq("(inverted-colors: inverted)"),
        depth: String(screen.colorDepth),
        p3css: typeof CSS !== "undefined" && CSS.supports("color", "color(display-p3 1 0 0)"),
      });
    read();
    const qs = ["(dynamic-range: high)", "(color-gamut: p3)", "(prefers-color-scheme: dark)"].map((q) => window.matchMedia(q));
    qs.forEach((q) => q.addEventListener("change", read));
    return () => qs.forEach((q) => q.removeEventListener("change", read));
  }, []);
  if (!r) return <div className="h-64 animate-pulse rounded-2xl bg-surface-2" />;
  const yes = (b: boolean | string) => <Badge tone={b ? "ok" : "neutral"}>{b ? "Yes" : "No"}</Badge>;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Display capabilities">
          <dl>
            <Row label="HDR output active" value={yes(r.hdr as boolean)} mono={false} />
            <Row label="HDR video supported" value={yes(r.videoHdr as boolean)} mono={false} />
            <Row label="Color gamut" value={r.gamut as string} />
            <Row label="Color depth reported" value={`${r.depth}-bit`} />
            <Row label="Wide-gamut CSS colors" value={yes(r.p3css as boolean)} mono={false} />
          </dl>
          <p className="mt-3 text-xs text-muted">Values update live. Turn HDR on or off in Windows (Settings &gt; System &gt; Display &gt; Use HDR) and watch them change.</p>
        </Panel>
        <Panel title="Accessibility & appearance preferences">
          <dl>
            <Row label="Color scheme" value={r.scheme as string} />
            <Row label="Contrast preference" value={r.contrast as string} />
            <Row label="Forced colors (High Contrast)" value={yes(r.forced as boolean)} mono={false} />
            <Row label="Reduced motion" value={r.motion as string} />
            <Row label="Inverted colors" value={yes(r.inverted as boolean)} mono={false} />
          </dl>
        </Panel>
      </div>
      <Panel title="Visual checks">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-medium">Wide-gamut red</p>
            <div className="flex overflow-hidden rounded-lg border border-line">
              <div className="h-24 flex-1" style={{ background: "rgb(255 0 0)" }} />
              <div className="h-24 flex-1" style={{ background: "color(display-p3 1 0 0)" }} />
            </div>
            <div className="mt-1 flex text-xs text-muted"><span className="flex-1">sRGB red</span><span className="flex-1">Display P3 red</span></div>
            <p className="mt-2 text-sm text-muted">On a wide-gamut screen the right half is a deeper, more saturated red. On an sRGB screen both look the same.</p>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">Gradient banding</p>
            <div className="h-24 rounded-lg border border-line" style={{ background: "linear-gradient(90deg, #000, #fff)" }} />
            <div className="mt-2 h-12 rounded-lg border border-line" style={{ background: "linear-gradient(90deg, #202020, #404040)" }} />
            <p className="mt-2 text-sm text-muted">Smooth is good. Visible steps, especially in the dark strip, point to 6-bit panels, aggressive compression or the wrong color settings.</p>
          </div>
        </div>
      </Panel>
    </div>
  );
}

/* ---------------- WebGPU ---------------- */

export function WebGpuCheck() {
  const [info, setInfo] = useState<WebGPUInfo | null>(null);
  useEffect(() => { getWebGPU().then(setInfo); }, []);
  if (!info) return <div className="h-64 animate-pulse rounded-2xl bg-surface-2" />;
  const status = !info.available ? "No" : !info.adapter ? "Blocked" : "Yes";
  return (
    <div className="space-y-4">
      {status === "Yes" ? (
        <Note tone="ok"><strong>WebGPU is available.</strong> Your browser returned a {info.isFallback ? "fallback (software) " : ""}GPU adapter{info.description ? `: ${info.description}` : info.vendor ? ` from ${info.vendor}` : ""}.</Note>
      ) : status === "Blocked" ? (
        <Note tone="warn"><strong>WebGPU is present but no adapter was returned.</strong> The GPU or driver may be on the browser&apos;s blocklist, or hardware acceleration is off.{info.error ? ` (${info.error})` : ""}</Note>
      ) : (
        <Note tone="bad"><strong>WebGPU isn&apos;t supported in this browser.</strong> Recent Chrome and Edge on Windows, macOS and ChromeOS have it on by default; other browsers are rolling it out.</Note>
      )}
      {info.adapter && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Panel title="Adapter">
            <div className="mb-3 grid grid-cols-2 gap-3">
              <Stat label="Vendor" value={info.vendor ?? "—"} />
              <Stat label="Architecture" value={info.architecture ?? "—"} />
            </div>
            <dl>
              <Row label="Device" value={info.device} />
              <Row label="Description" value={info.description} />
              <Row label="Fallback adapter" value={info.isFallback == null ? null : info.isFallback ? "Yes" : "No"} />
              <Row label="Optional features" value={info.features.length} />
            </dl>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {info.features.map((f) => <span key={f} className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[11px]">{f}</span>)}
            </div>
          </Panel>
          <Panel title="Key limits">
            <dl>
              {Object.entries(info.limits).map(([k, v]) => <Row key={k} label={<span className="font-mono text-xs">{k}</span>} value={v.toLocaleString()} />)}
            </dl>
          </Panel>
        </div>
      )}
    </div>
  );
}
