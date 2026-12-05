"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Panel, Stat, Row, Button, Note, Meter, Badge } from "@/components/ui";

function permissionMessage(e: unknown, what: "camera" | "microphone") {
  const name = (e as DOMException)?.name;
  if (name === "NotAllowedError" || name === "SecurityError")
    return `Access to the ${what} was blocked. Click the camera/lock icon in the address bar, allow the ${what} for this site, then press Start again. Also check your system privacy settings (Windows: Settings > Privacy & security > ${what === "camera" ? "Camera" : "Microphone"}; macOS: System Settings > Privacy & Security).`;
  if (name === "NotFoundError" || name === "OverconstrainedError")
    return `No ${what} was found. Check it's connected, not disabled in Device Manager, and that a physical privacy switch or shutter isn't closed.`;
  if (name === "NotReadableError" || name === "AbortError")
    return `The ${what} exists but couldn't be started. Another app (Zoom, Teams, the Camera app, OBS) may be using it. Close other apps and try again.`;
  return `Couldn't start the ${what}: ${(e as Error)?.message ?? "unknown error"}.`;
}

function useDevices(kind: MediaDeviceKind, refreshKey: number) {
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  useEffect(() => {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    const load = () => navigator.mediaDevices.enumerateDevices().then((d) => setDevices(d.filter((x) => x.kind === kind)));
    load();
    navigator.mediaDevices.addEventListener?.("devicechange", load);
    return () => navigator.mediaDevices.removeEventListener?.("devicechange", load);
  }, [kind, refreshKey]);
  return devices;
}

/* ---------------- Webcam ---------------- */

export function WebcamTest() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deviceId, setDeviceId] = useState<string>("");
  const [mirror, setMirror] = useState(true);
  const [settings, setSettings] = useState<MediaTrackSettings | null>(null);
  const [caps, setCaps] = useState<MediaTrackCapabilities | null>(null);
  const [label, setLabel] = useState<string>("");
  const [fps, setFps] = useState<number | null>(null);
  const [refresh, setRefresh] = useState(0);
  const devices = useDevices("videoinput", refresh);

  function stop() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setRunning(false);
    setFps(null);
  }

  async function start(id = deviceId) {
    stop();
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("This browser doesn't support camera access, or the page isn't on a secure (https) connection.");
      return;
    }
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { deviceId: id ? { exact: id } : undefined, width: { ideal: 3840 }, height: { ideal: 2160 }, frameRate: { ideal: 60 } },
        audio: false,
      });
      streamRef.current = s;
      const track = s.getVideoTracks()[0];
      setSettings(track.getSettings());
      setCaps(track.getCapabilities ? track.getCapabilities() : null);
      setLabel(track.label);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
        await videoRef.current.play().catch(() => {});
      }
      setRunning(true);
      setRefresh((r) => r + 1); // labels become available after permission
    } catch (e) {
      setError(permissionMessage(e, "camera"));
    }
  }

  // Measure delivered frame rate.
  useEffect(() => {
    const v = videoRef.current as (HTMLVideoElement & { requestVideoFrameCallback?: (cb: (now: number, meta: { presentedFrames: number }) => void) => number; cancelVideoFrameCallback?: (h: number) => void }) | null;
    if (!running || !v) return;
    let handle = 0;
    let t0 = 0;
    let f0 = 0;
    let stopped = false;
    if (v.requestVideoFrameCallback) {
      const cb = (now: number, meta: { presentedFrames: number }) => {
        if (stopped) return;
        if (!t0) {
          t0 = now;
          f0 = meta.presentedFrames;
        } else if (now - t0 > 1000) {
          setFps(((meta.presentedFrames - f0) * 1000) / (now - t0));
          t0 = now;
          f0 = meta.presentedFrames;
        }
        handle = v.requestVideoFrameCallback!(cb);
      };
      handle = v.requestVideoFrameCallback(cb);
    }
    return () => {
      stopped = true;
      if (handle && v.cancelVideoFrameCallback) v.cancelVideoFrameCallback(handle);
    };
  }, [running]);

  useEffect(() => () => stop(), []);

  function snapshot() {
    const v = videoRef.current;
    if (!v) return;
    const c = document.createElement("canvas");
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    const ctx = c.getContext("2d")!;
    if (mirror) {
      ctx.translate(c.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(v, 0, 0);
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `webcam-${c.width}x${c.height}.png`;
    a.click();
  }

  const capW = (caps as { width?: { max?: number } } | null)?.width?.max;
  const capH = (caps as { height?: { max?: number } } | null)?.height?.max;
  const capF = (caps as { frameRate?: { max?: number } } | null)?.frameRate?.max;
  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
      <Panel>
        <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-black">
          <video ref={videoRef} playsInline muted className={`h-full w-full object-contain ${mirror ? "-scale-x-100" : ""} ${running ? "" : "hidden"}`} />
          {!running && <p className="px-6 text-center text-sm text-white/70">Press Start camera. Your browser will ask for permission. The video stays on this device.</p>}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {running ? <Button variant="secondary" onClick={stop}>Stop camera</Button> : <Button onClick={() => start()}>Start camera</Button>}
          {devices.length > 1 && (
            <select
              className="rounded-lg border border-line bg-surface px-3 py-2 text-sm"
              value={deviceId}
              onChange={(e) => { setDeviceId(e.target.value); if (running) start(e.target.value); }}
              aria-label="Choose camera"
            >
              <option value="">Default camera</option>
              {devices.map((d, i) => <option key={d.deviceId || i} value={d.deviceId}>{d.label || `Camera ${i + 1}`}</option>)}
            </select>
          )}
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={mirror} onChange={(e) => setMirror(e.target.checked)} /> Mirror</label>
          {running && <Button variant="secondary" onClick={snapshot}>Save snapshot</Button>}
        </div>
        {error && <div className="mt-4"><Note tone="bad">{error}</Note></div>}
      </Panel>
      <Panel title="Camera details">
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Resolution" value={settings?.width ? `${settings.width}×${settings.height}` : "—"} sub="Currently streaming" />
          <Stat label="Frame rate" value={fps ? fps.toFixed(1) : settings?.frameRate ? Math.round(settings.frameRate) : "—"} sub={fps ? "Measured fps" : "Requested fps"} />
        </div>
        <dl className="mt-3">
          <Row label="Camera" value={<span className="text-xs">{label || "—"}</span>} mono={false} />
          <Row label="Max resolution" value={capW && capH ? `${capW}×${capH}` : null} />
          <Row label="Max frame rate" value={capF ? `${Math.round(capF)} fps` : null} />
          <Row label="Aspect ratio" value={settings?.aspectRatio ? settings.aspectRatio.toFixed(2) : null} />
          <Row label="Facing" value={settings?.facingMode ?? null} />
          <Row label="Cameras found" value={devices.length || null} />
        </dl>
        <p className="mt-3 text-xs text-muted">We ask for up to 4K at 60 fps; the camera answers with the best mode it supports.</p>
      </Panel>
    </div>
  );
}

/* ---------------- Microphone ---------------- */

export function MicTest() {
  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number>(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [level, setLevel] = useState(-100);
  const [peak, setPeak] = useState(-100);
  const [settings, setSettings] = useState<MediaTrackSettings | null>(null);
  const [label, setLabel] = useState("");
  const [processing, setProcessing] = useState(true);
  const [deviceId, setDeviceId] = useState("");
  const [recording, setRecording] = useState(false);
  const [clip, setClip] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);
  const devices = useDevices("audioinput", refresh);

  function stop() {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    ctxRef.current?.close().catch(() => {});
    ctxRef.current = null;
    setRunning(false);
    setLevel(-100);
  }

  async function start(id = deviceId, proc = processing) {
    stop();
    setError(null);
    setPeak(-100);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("This browser doesn't support microphone access, or the page isn't on a secure (https) connection.");
      return;
    }
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        audio: { deviceId: id ? { exact: id } : undefined, echoCancellation: proc, noiseSuppression: proc, autoGainControl: proc },
      });
      streamRef.current = s;
      const track = s.getAudioTracks()[0];
      setSettings(track.getSettings());
      setLabel(track.label);
      const ctx = new AudioContext();
      ctxRef.current = ctx;
      const src = ctx.createMediaStreamSource(s);
      const an = ctx.createAnalyser();
      an.fftSize = 2048;
      src.connect(an);
      const buf = new Float32Array(an.fftSize);
      let pk = -100;
      const draw = () => {
        an.getFloatTimeDomainData(buf);
        let sum = 0;
        let max = 0;
        for (let i = 0; i < buf.length; i++) {
          sum += buf[i] * buf[i];
          max = Math.max(max, Math.abs(buf[i]));
        }
        const rms = Math.sqrt(sum / buf.length);
        const db = rms > 0 ? 20 * Math.log10(rms) : -100;
        const pdb = max > 0 ? 20 * Math.log10(max) : -100;
        if (pdb > pk) {
          pk = pdb;
          setPeak(pdb);
        }
        setLevel(db);
        const c = canvasRef.current;
        if (c) {
          const g = c.getContext("2d")!;
          const w = c.width, h = c.height;
          g.clearRect(0, 0, w, h);
          g.strokeStyle = getComputedStyle(c).color;
          g.lineWidth = 2;
          g.beginPath();
          for (let i = 0; i < w; i++) {
            const v = buf[Math.floor((i / w) * buf.length)];
            const y = h / 2 - v * (h / 2) * 0.95;
            if (i) g.lineTo(i, y);
            else g.moveTo(i, y);
          }
          g.stroke();
        }
        rafRef.current = requestAnimationFrame(draw);
      };
      draw();
      setRunning(true);
      setRefresh((r) => r + 1);
    } catch (e) {
      setError(permissionMessage(e, "microphone"));
    }
  }

  async function record() {
    const s = streamRef.current;
    if (!s || typeof MediaRecorder === "undefined") return;
    const rec = new MediaRecorder(s);
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.onstop = () => {
      if (clip) URL.revokeObjectURL(clip);
      setClip(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })));
      setRecording(false);
    };
    setRecording(true);
    rec.start();
    setTimeout(() => rec.state !== "inactive" && rec.stop(), 5000);
  }

  useEffect(() => () => stop(), []);

  const pct = Math.max(0, Math.min(100, ((level + 60) / 60) * 100));
  const tone = level > -6 ? "bad" : level > -40 ? "ok" : "warn";
  const verdict = !running
    ? null
    : peak < -55
      ? "No signal yet. Speak normally. If the meter stays flat, the wrong input may be selected or the mic is muted."
      : peak > -1
        ? "Peaks are hitting the maximum (clipping). Lower the input volume in your sound settings or move back from the mic."
        : peak < -30
          ? "Working, but quiet. Raise the input volume or move closer."
          : "Your microphone is working and the level looks healthy.";
  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
      <Panel>
        <canvas ref={canvasRef} width={900} height={160} className="h-40 w-full rounded-xl bg-surface-2 text-accent" aria-label="Live waveform" />
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-sm"><span>Input level</span><span className="font-mono">{running ? `${level.toFixed(0)} dBFS` : "—"}</span></div>
          <Meter value={pct} tone={running ? tone : "accent"} />
          <p className="mt-1 text-xs text-muted">Normal speech usually sits between about −40 and −12 dBFS. 0 is the maximum before distortion.</p>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {running ? <Button variant="secondary" onClick={stop}>Stop</Button> : <Button onClick={() => start()}>Start microphone</Button>}
          {running && <Button variant="secondary" onClick={record} disabled={recording}>{recording ? "Recording 5 s…" : "Record 5 s & play back"}</Button>}
          {devices.length > 1 && (
            <select className="rounded-lg border border-line bg-surface px-3 py-2 text-sm" value={deviceId} aria-label="Choose microphone"
              onChange={(e) => { setDeviceId(e.target.value); if (running) start(e.target.value); }}>
              <option value="">Default microphone</option>
              {devices.map((d, i) => <option key={d.deviceId || i} value={d.deviceId}>{d.label || `Microphone ${i + 1}`}</option>)}
            </select>
          )}
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={processing} onChange={(e) => { setProcessing(e.target.checked); if (running) start(deviceId, e.target.checked); }} />
            Noise suppression &amp; echo cancellation
          </label>
        </div>
        {clip && <audio className="mt-4 w-full" controls src={clip} />}
        {verdict && <div className="mt-4"><Note tone={peak < -55 || peak > -1 ? "warn" : "ok"}>{verdict}</Note></div>}
        {error && <div className="mt-4"><Note tone="bad">{error}</Note></div>}
      </Panel>
      <Panel title="Microphone details">
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Peak" value={running ? `${peak.toFixed(0)} dB` : "—"} sub="Since start" />
          <Stat label="Sample rate" value={settings?.sampleRate ? `${settings.sampleRate / 1000} kHz` : "—"} />
        </div>
        <dl className="mt-3">
          <Row label="Device" value={<span className="text-xs">{label || "—"}</span>} mono={false} />
          <Row label="Channels" value={settings?.channelCount ?? null} />
          <Row label="Echo cancellation" value={settings ? (settings.echoCancellation ? "On" : "Off") : null} />
          <Row label="Noise suppression" value={settings ? (settings.noiseSuppression ? "On" : "Off") : null} />
          <Row label="Auto gain" value={settings ? (settings.autoGainControl ? "On" : "Off") : null} />
          <Row label="Microphones found" value={devices.length || null} />
        </dl>
        <p className="mt-3 text-xs text-muted">Audio is analysed and recorded only in this tab. Nothing is uploaded.</p>
      </Panel>
    </div>
  );
}

/* ---------------- Gamepad ---------------- */

const STD_BUTTONS = ["A / Cross", "B / Circle", "X / Square", "Y / Triangle", "LB / L1", "RB / R1", "LT / L2", "RT / R2", "View / Share", "Menu / Options", "Left stick press", "Right stick press", "D-pad up", "D-pad down", "D-pad left", "D-pad right", "Home / PS", "Touchpad"];

interface PadSnap { index: number; id: string; mapping: string; buttons: { pressed: boolean; value: number }[]; axes: number[]; vibration: boolean; seen: number[] }

function Stick({ x, y, label }: { x: number; y: number; label: string }) {
  const mag = Math.min(1, Math.hypot(x, y));
  return (
    <div className="text-center">
      <svg viewBox="-1.2 -1.2 2.4 2.4" className="mx-auto size-32 text-accent">
        <circle r="1" fill="none" stroke="var(--line)" strokeWidth="0.03" />
        <circle r="0.1" fill="none" stroke="var(--line)" strokeWidth="0.02" strokeDasharray="0.04 0.04" />
        <line x1="-1" x2="1" y1="0" y2="0" stroke="var(--line)" strokeWidth="0.015" />
        <line y1="-1" y2="1" x1="0" x2="0" stroke="var(--line)" strokeWidth="0.015" />
        <circle cx={x} cy={y} r="0.12" fill="currentColor" />
      </svg>
      <p className="text-sm font-medium">{label}</p>
      <p className="font-mono text-xs text-muted">x {x.toFixed(3)} · y {y.toFixed(3)}</p>
      <p className="font-mono text-xs text-muted">offset {mag.toFixed(3)}</p>
    </div>
  );
}

const noopSubscribe = () => () => {};

export function GamepadTester() {
  const [pads, setPads] = useState<PadSnap[]>([]);
  const supported = useSyncExternalStore(noopSubscribe, () => "getGamepads" in navigator, () => true);
  const seen = useRef<Record<string, Set<number>>>({});
  useEffect(() => {
    if (!("getGamepads" in navigator)) return;
    let raf = 0;
    const loop = () => {
      const list = Array.from(navigator.getGamepads()).filter(Boolean) as Gamepad[];
      setPads(
        list.map((g) => {
          const s = (seen.current[g.id] ??= new Set());
          g.buttons.forEach((b, i) => b.pressed && s.add(i));
          return {
            index: g.index, id: g.id, mapping: g.mapping,
            buttons: g.buttons.map((b) => ({ pressed: b.pressed, value: b.value })),
            axes: Array.from(g.axes),
            vibration: !!(g as Gamepad & { vibrationActuator?: unknown }).vibrationActuator,
            seen: Array.from(s),
          };
        }),
      );
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);

  function rumble(index: number) {
    const g = navigator.getGamepads()[index] as (Gamepad & { vibrationActuator?: { playEffect: (t: string, p: object) => Promise<unknown> } }) | null;
    g?.vibrationActuator?.playEffect("dual-rumble", { duration: 800, strongMagnitude: 1, weakMagnitude: 0.6 }).catch(() => {});
  }

  if (!supported) return <Note tone="bad">This browser doesn&apos;t support the Gamepad API.</Note>;
  if (!pads.length)
    return (
      <Panel>
        <div className="flex min-h-48 flex-col items-center justify-center gap-2 text-center">
          <p className="text-lg font-medium">Connect a controller and press any button</p>
          <p className="max-w-md text-sm text-muted">Browsers only reveal a gamepad after a button press, for privacy. Works with Xbox, PlayStation, Switch Pro and most USB or Bluetooth controllers.</p>
        </div>
      </Panel>
    );
  return (
    <div className="space-y-4">
      {pads.map((p) => {
        const tested = p.seen.length;
        return (
          <Panel key={p.index} title={`Controller ${p.index + 1}`} actions={p.vibration ? <Button variant="secondary" onClick={() => rumble(p.index)}>Test vibration</Button> : <Badge>No vibration API</Badge>}>
            <p className="break-words font-mono text-sm">{p.id}</p>
            <p className="mt-1 text-xs text-muted">Mapping: {p.mapping || "non-standard (button names may not match)"} · {tested} of {p.buttons.length} buttons pressed so far</p>
            <div className="mt-4 grid gap-6 md:grid-cols-[auto_1fr]">
              <div className="flex flex-wrap justify-center gap-6">
                {p.axes.length >= 2 && <Stick x={p.axes[0]} y={p.axes[1]} label="Left stick" />}
                {p.axes.length >= 4 && <Stick x={p.axes[2]} y={p.axes[3]} label="Right stick" />}
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {p.buttons.map((b, i) => {
                  const wasSeen = p.seen.includes(i);
                  return (
                    <div key={i} className={`rounded-lg border px-2.5 py-2 text-sm ${b.pressed ? "border-accent bg-accent text-on-accent" : wasSeen ? "border-ok/40 bg-ok-soft" : "border-line bg-bg/60"}`}>
                      <div className="flex justify-between gap-2"><span className="truncate">{p.mapping === "standard" ? STD_BUTTONS[i] ?? `Button ${i}` : `Button ${i}`}</span><span className="font-mono text-xs">{b.value.toFixed(2)}</span></div>
                    </div>
                  );
                })}
              </div>
            </div>
            {p.axes.length > 4 && <p className="mt-3 font-mono text-xs text-muted">Extra axes: {p.axes.slice(4).map((a) => a.toFixed(2)).join(", ")}</p>}
          </Panel>
        );
      })}
    </div>
  );
}
