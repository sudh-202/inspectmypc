"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Panel, Row, Badge, Note, Button, Stat } from "@/components/ui";
import { Skeleton, useMounted } from "./common";

/* ---------------- Helpers ---------------- */

const num = (v: number | null | undefined, d = 2, unit = "") => (typeof v === "number" && Number.isFinite(v) ? `${v.toFixed(d)}${unit}` : "—");

type PermissionApi = { requestPermission?: () => Promise<"granted" | "denied"> };

function permissionFns(): { needs: boolean; calls: (() => Promise<"granted" | "denied">)[] } {
  const calls: (() => Promise<"granted" | "denied">)[] = [];
  const dm = (typeof DeviceMotionEvent !== "undefined" ? DeviceMotionEvent : undefined) as unknown as PermissionApi | undefined;
  const dor = (typeof DeviceOrientationEvent !== "undefined" ? DeviceOrientationEvent : undefined) as unknown as PermissionApi | undefined;
  if (dor?.requestPermission) calls.push(() => dor.requestPermission!());
  if (dm?.requestPermission) calls.push(() => dm.requestPermission!());
  return { needs: calls.length > 0, calls };
}

interface OrientationData { alpha: number | null; beta: number | null; gamma: number | null; absolute: boolean; heading: number | null }
interface MotionData {
  acc: [number | null, number | null, number | null] | null;
  accG: [number | null, number | null, number | null] | null;
  rot: [number | null, number | null, number | null] | null;
  interval: number | null;
}

type MotionStatus = "idle" | "asking" | "listening" | "denied";

/* ---------------- Motion and orientation ---------------- */

function TiltView({ beta, gamma }: { beta: number | null; gamma: number | null }) {
  const R = 78;
  const clamp = (v: number) => Math.max(-45, Math.min(45, v));
  const x = ((clamp(gamma ?? 0) / 45) * R * 0.85);
  const y = ((clamp(beta ?? 0) / 45) * R * 0.85);
  const level = beta != null && gamma != null && Math.abs(beta) < 2 && Math.abs(gamma) < 2;
  return (
    <svg viewBox="-100 -100 200 200" className="mx-auto h-48 w-48" role="img" aria-label={`Tilt: front to back ${num(beta, 0)} degrees, left to right ${num(gamma, 0)} degrees`}>
      <circle r={R} fill="var(--surface-2)" stroke="var(--line)" strokeWidth="2" />
      <circle r={R * 0.5} fill="none" stroke="var(--line)" strokeWidth="1" />
      <circle r={R * 0.12} fill="none" stroke="var(--line)" strokeWidth="1" />
      <line x1={-R} y1="0" x2={R} y2="0" stroke="var(--line)" strokeWidth="1" />
      <line x1="0" y1={-R} x2="0" y2={R} stroke="var(--line)" strokeWidth="1" />
      <circle cx={x} cy={y} r="11" fill={level ? "var(--ok)" : "var(--accent)"} />
    </svg>
  );
}

function MotionPanel({ supported }: { supported: boolean }) {
  const [status, setStatus] = useState<MotionStatus>("idle");
  const [orientation, setOrientation] = useState<OrientationData | null>(null);
  const [motion, setMotion] = useState<MotionData | null>(null);
  const [noData, setNoData] = useState(false);
  const latest = useRef<{ o: OrientationData | null; m: MotionData | null; dirty: boolean; got: boolean }>({ o: null, m: null, dirty: false, got: false });
  const { needs } = permissionFns();

  useEffect(() => {
    if (status !== "listening") return;
    const L = latest.current;
    L.o = null; L.m = null; L.dirty = false; L.got = false;
    const onOrientation = (e: Event) => {
      const ev = e as DeviceOrientationEvent & { webkitCompassHeading?: number };
      if (ev.alpha == null && ev.beta == null && ev.gamma == null) return;
      L.o = { alpha: ev.alpha, beta: ev.beta, gamma: ev.gamma, absolute: ev.absolute, heading: typeof ev.webkitCompassHeading === "number" ? ev.webkitCompassHeading : null };
      L.dirty = true; L.got = true;
    };
    const onMotion = (e: Event) => {
      const ev = e as DeviceMotionEvent;
      const tri = (o: { x: number | null; y: number | null; z: number | null } | null | undefined): [number | null, number | null, number | null] | null =>
        o && (o.x != null || o.y != null || o.z != null) ? [o.x, o.y, o.z] : null;
      const rr = ev.rotationRate;
      const rot: MotionData["rot"] = rr && (rr.alpha != null || rr.beta != null || rr.gamma != null) ? [rr.alpha, rr.beta, rr.gamma] : null;
      const m: MotionData = { acc: tri(ev.acceleration), accG: tri(ev.accelerationIncludingGravity), rot, interval: ev.interval ?? null };
      if (!m.acc && !m.accG && !m.rot) return;
      L.m = m; L.dirty = true; L.got = true;
    };
    window.addEventListener("deviceorientation", onOrientation);
    window.addEventListener("devicemotion", onMotion);
    let raf = 0;
    const tick = () => {
      if (L.dirty) { L.dirty = false; setOrientation(L.o); setMotion(L.m); setNoData(false); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const timer = setTimeout(() => { if (!L.got) setNoData(true); }, 2500);
    return () => {
      window.removeEventListener("deviceorientation", onOrientation);
      window.removeEventListener("devicemotion", onMotion);
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [status]);

  async function start() {
    setOrientation(null);
    setMotion(null);
    setNoData(false);
    setStatus("asking");
    const { calls } = permissionFns();
    try {
      // Started together so they share the one user gesture iOS requires.
      const results = await Promise.all(calls.map((c) => c()));
      if (results.some((r) => r !== "granted")) { setStatus("denied"); return; }
    } catch {
      setStatus("denied");
      return;
    }
    setStatus("listening");
  }
  function stop() {
    setStatus("idle");
    setNoData(false);
  }

  const listening = status === "listening";
  const hasData = !!(orientation || motion);
  return (
    <Panel
      title="Motion and orientation"
      actions={listening ? <Button variant="secondary" onClick={stop}>Stop</Button> : <Button onClick={start} disabled={!supported || status === "asking"}>{needs ? "Allow and start" : "Start listening"}</Button>}
    >
      {!supported && <Note tone="bad">This browser does not have the DeviceMotion or DeviceOrientation events.</Note>}
      {supported && status === "idle" && (
        <p className="text-sm text-muted">
          {needs
            ? "This browser asks permission before sharing motion data. Tap the button and choose Allow when prompted."
            : "Tap start, then tilt and move the device. Nothing is recorded or sent anywhere."}
        </p>
      )}
      {status === "asking" && <p className="text-sm text-muted">Waiting for the permission prompt…</p>}
      {status === "denied" && (
        <Note tone="warn">Motion access was refused or couldn&apos;t be requested. It needs a secure (https) page and a tap on the button. If you chose Don&apos;t allow, close this tab, reopen the page and try again.</Note>
      )}
      {listening && noData && !hasData && (
        <Note tone="warn"><strong>No motion data arrived.</strong> This device or browser isn&apos;t reporting any motion sensors. That is normal on most desktop computers and many laptops. On a phone or tablet, check that motion access isn&apos;t blocked in the browser or in a battery-saver mode.</Note>
      )}
      {listening && !noData && !hasData && <p className="text-sm text-muted">Listening… move or tilt the device.</p>}
      {listening && hasData && (
        <div className="grid gap-6 md:grid-cols-[auto_1fr]">
          <div>
            <TiltView beta={orientation?.beta ?? null} gamma={orientation?.gamma ?? null} />
            <p className="mt-2 text-center text-xs text-muted">Level view. Flat on a table, the dot sits in the centre.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-1 text-xs font-medium text-muted">Orientation (degrees)</p>
              <dl>
                <Row label="Alpha (compass turn)" value={num(orientation?.alpha, 1, "°")} />
                <Row label="Beta (front to back)" value={num(orientation?.beta, 1, "°")} />
                <Row label="Gamma (left to right)" value={num(orientation?.gamma, 1, "°")} />
                <Row label="Absolute (true north)" value={orientation ? (orientation.absolute ? "Yes" : "No") : "—"} />
                {orientation?.heading != null && <Row label="Compass heading" value={num(orientation.heading, 1, "°")} />}
              </dl>
            </div>
            <div>
              <p className="mb-1 text-xs font-medium text-muted">Acceleration (m/s²)</p>
              <dl>
                <Row label="x" value={num(motion?.accG?.[0], 2)} />
                <Row label="y" value={num(motion?.accG?.[1], 2)} />
                <Row label="z (includes gravity)" value={num(motion?.accG?.[2], 2)} />
                <Row label="Without gravity (x, y, z)" value={motion?.acc ? motion.acc.map((v) => num(v, 2)).join(", ") : "Not reported"} />
              </dl>
            </div>
            <div>
              <p className="mb-1 text-xs font-medium text-muted">Rotation rate (°/s)</p>
              <dl>
                <Row label="alpha, beta, gamma" value={motion?.rot ? motion.rot.map((v) => num(v, 1)).join(", ") : "Not reported"} />
                <Row label="Update interval" value={motion?.interval != null ? `${motion.interval} ms` : "—"} />
              </dl>
            </div>
          </div>
        </div>
      )}
    </Panel>
  );
}

/* ---------------- Generic Sensor API ---------------- */

interface SensorLike extends EventTarget {
  start(): void;
  stop(): void;
  x?: number | null; y?: number | null; z?: number | null; illuminance?: number | null;
}
type SensorCtor = new (opts?: { frequency?: number }) => SensorLike;

const SENSOR_DEFS: { cls: string; label: string; perm: string; unit: string; kind: "xyz" | "lux"; hint: string }[] = [
  { cls: "Accelerometer", label: "Accelerometer", perm: "accelerometer", unit: "m/s²", kind: "xyz", hint: "Includes gravity: about 9.8 on the axis pointing up or down when the device is still." },
  { cls: "Gyroscope", label: "Gyroscope", perm: "gyroscope", unit: "rad/s", kind: "xyz", hint: "Rotation speed around each axis. Near zero when the device is still." },
  { cls: "Magnetometer", label: "Magnetometer", perm: "magnetometer", unit: "µT", kind: "xyz", hint: "Magnetic field strength. Metal and magnets nearby change it." },
  { cls: "AmbientLightSensor", label: "Ambient light sensor", perm: "ambient-light-sensor", unit: "lux", kind: "lux", hint: "Room brightness around the device." },
];

function getCtor(cls: string): SensorCtor | null {
  const c = (window as unknown as Record<string, unknown>)[cls];
  return typeof c === "function" ? (c as SensorCtor) : null;
}

function GenericSensorCard({ def }: { def: (typeof SENSOR_DEFS)[number] }) {
  const sensorRef = useRef<SensorLike | null>(null);
  const [running, setRunning] = useState(false);
  const [vals, setVals] = useState<{ x?: number | null; y?: number | null; z?: number | null; lux?: number | null } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [perm, setPerm] = useState<string | null>(null);
  const Ctor = getCtor(def.cls);

  useEffect(() => {
    let cancelled = false;
    navigator.permissions?.query({ name: def.perm as PermissionName }).then((p) => { if (!cancelled) setPerm(p.state); }).catch(() => {});
    return () => { cancelled = true; };
  }, [def.perm]);

  useEffect(() => {
    return () => {
      const s = sensorRef.current;
      sensorRef.current = null;
      try { s?.stop(); } catch { /* already stopped */ }
    };
  }, []);

  function start() {
    if (!Ctor) return;
    setError(null);
    setVals(null);
    try {
      const s = new Ctor({ frequency: 20 });
      sensorRef.current = s;
      s.addEventListener("reading", () => setVals({ x: s.x, y: s.y, z: s.z, lux: s.illuminance }));
      s.addEventListener("error", (ev) => {
        const err = (ev as unknown as { error?: { name?: string; message?: string } }).error;
        setError(
          err?.name === "NotAllowedError" ? "Permission was refused, or the page isn't allowed to use this sensor."
          : err?.name === "NotReadableError" ? "The sensor couldn't be read. This device probably doesn't have one."
          : `${err?.name ?? "Error"}${err?.message ? `: ${err.message}` : ""}`,
        );
        setRunning(false);
        sensorRef.current = null;
      });
      s.start();
      setRunning(true);
    } catch (e) {
      setError(e instanceof Error ? `${e.name}: ${e.message}` : "Couldn't start the sensor.");
      setRunning(false);
    }
  }
  function stop() {
    try { sensorRef.current?.stop(); } catch { /* ignore */ }
    sensorRef.current = null;
    setRunning(false);
  }

  return (
    <div className="rounded-lg border border-line bg-bg/60 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium">{def.label}</p>
        {Ctor ? (perm ? <Badge tone={perm === "granted" ? "ok" : perm === "denied" ? "bad" : "neutral"}>{perm === "prompt" ? "Will ask" : perm}</Badge> : <Badge tone="accent">In this browser</Badge>) : <Badge>Not available</Badge>}
      </div>
      {!Ctor ? (
        <p className="mt-2 text-xs text-muted">This browser doesn&apos;t expose {def.cls}.</p>
      ) : (
        <>
          <p className="mt-2 text-xs text-muted">{def.hint}</p>
          <div className="mt-2 font-mono text-sm tabular">
            {vals ? (def.kind === "lux" ? `${num(vals.lux, 0)} ${def.unit}` : `x ${num(vals.x, 2)}  y ${num(vals.y, 2)}  z ${num(vals.z, 2)} ${def.unit}`) : running ? "Waiting for a reading…" : "—"}
          </div>
          {error && <p className="mt-2 text-xs text-bad">{error}</p>}
          <div className="mt-3">
            {running ? <Button variant="secondary" onClick={stop}>Stop</Button> : <Button variant="secondary" onClick={start}>Start</Button>}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------------- Screen orientation and touch ---------------- */

function subscribeOrientation(cb: () => void) {
  screen.orientation?.addEventListener("change", cb);
  window.addEventListener("resize", cb);
  return () => { screen.orientation?.removeEventListener("change", cb); window.removeEventListener("resize", cb); };
}
const orientationKey = () => `${screen.orientation?.type ?? "unknown"}|${screen.orientation?.angle ?? ""}|${window.innerWidth}x${window.innerHeight}`;

function DevicePanel() {
  const key = useSyncExternalStore(subscribeOrientation, orientationKey, () => "");
  const [vibrated, setVibrated] = useState<null | boolean>(null);
  if (!key) return null;
  const [type, angle, viewport] = key.split("|");
  const canVibrate = typeof navigator.vibrate === "function";
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const hover = window.matchMedia("(hover: hover)").matches;
  return (
    <Panel title="Screen, touch and vibration">
      <dl>
        <Row label="Screen orientation" value={type === "unknown" ? "Not reported" : type.replace("-primary", "").replace("-secondary", " (flipped)")} />
        <Row label="Rotation angle" value={angle ? `${angle}°` : "—"} />
        <Row label="Viewport" value={viewport.replace("x", " × ")} />
        <Row label="Touch points (maxTouchPoints)" value={navigator.maxTouchPoints ?? 0} />
        <Row label="Primary pointer" value={coarse ? "Coarse (finger)" : "Fine (mouse or pen)"} mono={false} />
        <Row label="Hover available" value={hover ? "Yes" : "No"} mono={false} />
        <Row label="Vibration API" value={canVibrate ? <Badge tone="ok">Supported</Badge> : <Badge>Not supported</Badge>} mono={false} />
      </dl>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          variant="secondary"
          disabled={!canVibrate}
          onClick={() => setVibrated(navigator.vibrate([200, 100, 200]))}
        >
          Test vibration
        </Button>
        {vibrated != null && <span className="text-sm text-muted">{vibrated ? "The browser accepted the request. Did you feel it?" : "The browser refused to vibrate."}</span>}
      </div>
      {!canVibrate && (
        <p className="mt-3 text-sm text-muted">This browser has no Vibration API. Safari on iPhone and iPad doesn&apos;t implement it, and desktop browsers usually have nothing to vibrate.</p>
      )}
      {canVibrate && (
        <p className="mt-3 text-xs text-muted">The page can only ask for a vibration. It can&apos;t detect whether the motor ran. Silent mode, battery saver or system haptic settings can suppress it.</p>
      )}
    </Panel>
  );
}

/* ---------------- Page-level ---------------- */

export function SensorTest() {
  const mounted = useMounted();
  if (!mounted) return <Skeleton h={360} />;
  const hasMotion = typeof DeviceMotionEvent !== "undefined" || typeof DeviceOrientationEvent !== "undefined";
  const generic = SENSOR_DEFS.filter((d) => getCtor(d.cls));
  const secure = window.isSecureContext;
  const touch = (navigator.maxTouchPoints ?? 0) > 0;
  return (
    <div className="space-y-4">
      <Note tone={touch ? "neutral" : "warn"}>
        {touch
          ? <>This looks like a touch device, so motion sensors may be present. Start the test below and move the device.</>
          : <><strong>This looks like a desktop or laptop without a touch screen.</strong> Most of these have no motion, orientation or light sensors, so a &quot;no data&quot; result is normal here. Open this page on a phone or tablet to test sensors.</>}
      </Note>
      {!secure && <Note tone="warn">This page isn&apos;t in a secure context, so browsers will block sensor access. Use the https address.</Note>}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Motion events" value={typeof DeviceMotionEvent !== "undefined" ? "In this browser" : "Not available"} mono={false} />
        <Stat label="Orientation events" value={typeof DeviceOrientationEvent !== "undefined" ? "In this browser" : "Not available"} mono={false} />
        <Stat label="Generic Sensor API" value={generic.length ? `${generic.length} of ${SENSOR_DEFS.length} sensors` : "Not available"} sub="Chromium-based browsers" mono={false} />
        <Stat label="Secure context" value={secure ? "Yes" : "No"} mono={false} />
      </div>
      <MotionPanel supported={hasMotion} />
      <Panel title="Generic Sensor API">
        <p className="mb-3 text-sm text-muted">A newer API with direct sensor access. Support is limited to some Chromium-based browsers, and the browser may ask permission. Each sensor starts only when you press its button.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {SENSOR_DEFS.map((d) => <GenericSensorCard key={d.cls} def={d} />)}
        </div>
      </Panel>
      <DevicePanel />
    </div>
  );
}
