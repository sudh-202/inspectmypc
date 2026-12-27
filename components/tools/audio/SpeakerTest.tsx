"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Panel, Button, Note, Badge, Stat } from "@/components/ui";

/* ---------------- levels ---------------- */

const MIN_DB = -60;
const MAX_DB = -6; // hard cap: the slider can't go above this
const DEFAULT_DB = -30;
const MAX_GAIN = 0.5; // -6 dBFS; also enforced in code, not just by the slider
const dbToGain = (db: number) => Math.min(MAX_GAIN, Math.pow(10, db / 20));

/** A-weighting magnitude, normalised to 1 at 1 kHz (approximates how sensitive hearing is at quiet levels). */
function aWeight(f: number) {
  const f2 = f * f;
  const ra = (12194 ** 2 * f2 * f2) / ((f2 + 20.6 ** 2) * Math.sqrt((f2 + 107.7 ** 2) * (f2 + 737.9 ** 2)) * (f2 + 12194 ** 2));
  return ra / 0.7943282;
}
/**
 * Per-tone level so tones at different pitches sound roughly equally loud. Hearing is far more
 * sensitive around 2 to 5 kHz than at 30 Hz, so without this a sweep that is comfortable at the
 * bass end gets painfully loud in the middle. Never above 1.
 */
const levelFor = (f: number) => Math.min(1, 0.2 / aWeight(f));

/* ---------------- voices ---------------- */

interface Voice {
  id: string;
  label: string;
  env: GainNode;
  sources: AudioScheduledSourceNode[];
  nodes: AudioNode[];
  start: number;
  duration: number;
  frequencyAt?: (elapsed: number) => number;
  panAt?: (elapsed: number) => number;
  timer: ReturnType<typeof setTimeout> | null;
}

interface Built {
  sources: AudioScheduledSourceNode[];
  nodes: AudioNode[];
  frequencyAt?: (elapsed: number) => number;
  panAt?: (elapsed: number) => number;
}

type Side = "left" | "right" | "both";
const PAN: Record<Side, number> = { left: -1, right: 1, both: 0 };
const BASS = [30, 40, 50, 60, 80, 100];
const SWEEP_END = 20000;

type SinkCtx = AudioContext & { setSinkId?: (id: string) => Promise<void> };
type SinkEl = HTMLAudioElement & { setSinkId?: (id: string) => Promise<void> };

const noopSubscribe = () => () => {};
function sinkSupported() {
  if (typeof AudioContext !== "undefined" && "setSinkId" in AudioContext.prototype) return true;
  return typeof HTMLMediaElement !== "undefined" && "setSinkId" in HTMLMediaElement.prototype;
}
function audioSupported() {
  return typeof AudioContext !== "undefined" || "webkitAudioContext" in window;
}

function makePinkNoise(ctx: AudioContext, seconds: number) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  let peak = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179;
    b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.969 * b2 + w * 0.153852;
    b3 = 0.8665 * b3 + w * 0.3104856;
    b4 = 0.55 * b4 + w * 0.5329522;
    b5 = -0.7616 * b5 - w * 0.016898;
    const v = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
    b6 = w * 0.115926;
    d[i] = v;
    peak = Math.max(peak, Math.abs(v));
  }
  for (let i = 0; i < len; i++) d[i] /= peak;
  return buf;
}

export default function SpeakerTest() {
  const [db, setDb] = useState(DEFAULT_DB);
  const [active, setActive] = useState<string | null>(null);
  const [activeLabel, setActiveLabel] = useState("");
  const [noiseSide, setNoiseSide] = useState<Side>("both");
  const [sweepSecs, setSweepSecs] = useState(20);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [sinkId, setSinkId] = useState("");
  const [sinkError, setSinkError] = useState<string | null>(null);
  const [info, setInfo] = useState<{ rate: number; latency: number | null } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const limiterRef = useRef<DynamicsCompressorNode | null>(null);
  const voiceRef = useRef<Voice | null>(null);
  const noiseRef = useRef<AudioBuffer | null>(null);
  const dbRef = useRef(db);
  const sinkRef = useRef("");
  const elRef = useRef<SinkEl | null>(null);
  const routedRef = useRef(false);
  const freqEl = useRef<HTMLSpanElement>(null);
  const panDot = useRef<HTMLDivElement>(null);
  const barEl = useRef<HTMLDivElement>(null);

  const supported = useSyncExternalStore(noopSubscribe, audioSupported, () => true);
  const canPickOutput = useSyncExternalStore(noopSubscribe, sinkSupported, () => false);
  const hasSelectOutput = useSyncExternalStore(
    noopSubscribe,
    () => typeof navigator !== "undefined" && typeof (navigator.mediaDevices as MediaDevices & { selectAudioOutput?: unknown } | undefined)?.selectAudioOutput === "function",
    () => false,
  );

  /* ----- master volume, smoothed ----- */
  useEffect(() => {
    dbRef.current = db;
    const ctx = ctxRef.current;
    const m = masterRef.current;
    if (ctx && m) m.gain.setTargetAtTime(dbToGain(db), ctx.currentTime, 0.04);
  }, [db]);

  /* ----- list output devices ----- */
  useEffect(() => {
    if (!canPickOutput || !navigator.mediaDevices?.enumerateDevices) return;
    const md = navigator.mediaDevices;
    const load = () => md.enumerateDevices().then((all) => setDevices(all.filter((d) => d.kind === "audiooutput"))).catch(() => {});
    load();
    md.addEventListener?.("devicechange", load);
    return () => md.removeEventListener?.("devicechange", load);
  }, [canPickOutput]);

  /* ----- live readout (frequency, pan, progress) ----- */
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const tick = () => {
      const v = voiceRef.current;
      const ctx = ctxRef.current;
      if (v && ctx) {
        const el = Math.max(0, ctx.currentTime - v.start);
        if (freqEl.current) freqEl.current.textContent = v.frequencyAt ? `${Math.round(v.frequencyAt(el)).toLocaleString()} Hz` : "—";
        if (panDot.current) panDot.current.style.left = `${((v.panAt ? v.panAt(el) : 0) + 1) * 50}%`;
        if (barEl.current) barEl.current.style.width = `${Math.min(100, (el / v.duration) * 100)}%`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const freq = freqEl.current;
    const bar = barEl.current;
    const dot = panDot.current;
    return () => {
      cancelAnimationFrame(raf);
      if (freq) freq.textContent = "—";
      if (bar) bar.style.width = "0%";
      if (dot) dot.style.left = "50%";
    };
  }, [active]);

  /* ----- audio plumbing ----- */

  const applySink = useCallback(async (id: string) => {
    const ctx = ctxRef.current as SinkCtx | null;
    if (!ctx) return;
    setSinkError(null);
    try {
      if (typeof ctx.setSinkId === "function") {
        await ctx.setSinkId(id);
      } else {
        const limiter = limiterRef.current;
        if (!limiter) return;
        if (!elRef.current) elRef.current = new Audio() as SinkEl;
        const el = elRef.current;
        if (!routedRef.current) {
          const dest = ctx.createMediaStreamDestination();
          limiter.disconnect();
          limiter.connect(dest);
          el.srcObject = dest.stream;
          routedRef.current = true;
          await el.play();
        }
        await el.setSinkId?.(id);
      }
    } catch (e) {
      setSinkError(`Couldn't switch output: ${(e as Error)?.message ?? "unknown error"}. Sound may still be going to the default device.`);
    }
  }, []);

  const ensureCtx = useCallback((): AudioContext | null => {
    let ctx = ctxRef.current;
    if (ctx) {
      if (ctx.state === "suspended") void ctx.resume();
      return ctx;
    }
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) {
      setError("This browser doesn't support the Web Audio API.");
      return null;
    }
    try {
      ctx = new Ctor({ latencyHint: "interactive" });
    } catch (e) {
      setError(`Couldn't start audio: ${(e as Error)?.message ?? "unknown error"}.`);
      return null;
    }
    const master = ctx.createGain();
    master.gain.value = dbToGain(dbRef.current);
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -8;
    limiter.knee.value = 0;
    limiter.ratio.value = 20;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.1;
    master.connect(limiter);
    limiter.connect(ctx.destination);
    ctxRef.current = ctx;
    masterRef.current = master;
    limiterRef.current = limiter;
    setInfo({ rate: ctx.sampleRate, latency: Number.isFinite(ctx.baseLatency) ? ctx.baseLatency * 1000 : null });
    if (sinkRef.current) void applySink(sinkRef.current);
    return ctx;
  }, [applySink]);

  const release = useCallback((v: Voice, fade: number) => {
    const ctx = ctxRef.current;
    if (v.timer) clearTimeout(v.timer);
    v.timer = null;
    if (ctx) {
      const now = ctx.currentTime;
      const g = v.env.gain;
      if (typeof g.cancelAndHoldAtTime === "function") g.cancelAndHoldAtTime(now);
      else {
        const cur = g.value;
        g.cancelScheduledValues(now);
        g.setValueAtTime(cur, now);
      }
      g.linearRampToValueAtTime(0, now + fade);
      for (const s of v.sources) {
        try { s.stop(now + fade + 0.02); } catch { /* already stopped */ }
      }
    }
    setTimeout(() => {
      for (const n of [...v.sources, ...v.nodes, v.env]) {
        try { n.disconnect(); } catch { /* already disconnected */ }
      }
    }, (fade + 0.1) * 1000);
  }, []);

  const stopAll = useCallback(() => {
    const v = voiceRef.current;
    voiceRef.current = null;
    setActive(null);
    if (v) release(v, 0.05);
  }, [release]);

  const play = useCallback(
    (id: string, label: string, duration: number, build: (ctx: AudioContext, out: AudioNode) => Built) => {
      // Pressing the button of the tone that is already playing stops it.
      if (voiceRef.current?.id === id) {
        stopAll();
        return;
      }
      const ctx = ensureCtx();
      const master = masterRef.current;
      if (!ctx || !master) return;
      const prev = voiceRef.current;
      if (prev) release(prev, 0.04);
      const env = ctx.createGain();
      env.gain.value = 0;
      env.connect(master);
      const built = build(ctx, env);
      const t = ctx.currentTime + 0.03;
      const end = t + duration;
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(1, t + 0.04);
      env.gain.setValueAtTime(1, end - 0.06);
      env.gain.linearRampToValueAtTime(0, end);
      const voice: Voice = { id, label, env, start: t, duration, timer: null, ...built };
      for (const s of voice.sources) {
        s.start(t);
        s.stop(end + 0.03);
      }
      voice.timer = setTimeout(() => {
        if (voiceRef.current === voice) {
          voiceRef.current = null;
          setActive(null);
        }
        release(voice, 0.01);
      }, (duration + 0.15) * 1000);
      voiceRef.current = voice;
      setActive(id);
      setActiveLabel(label);
    },
    [ensureCtx, release, stopAll],
  );

  /* ----- tone builders ----- */

  const playChannel = (side: Side) =>
    play(`ch-${side}`, side === "both" ? "1 kHz tone, both channels" : `1 kHz tone, ${side} channel only`, 2, (ctx, out) => {
      const osc = ctx.createOscillator();
      osc.frequency.value = 1000;
      const level = ctx.createGain();
      level.gain.value = levelFor(1000);
      const pan = ctx.createStereoPanner();
      pan.pan.value = PAN[side];
      osc.connect(level).connect(pan).connect(out);
      return { sources: [osc], nodes: [level, pan], frequencyAt: () => 1000, panAt: () => PAN[side] };
    });


  const playPanSweep = () =>
    play("pan", "Stereo sweep, left to right and back", 16, (ctx, out) => {
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = 500;
      const level = ctx.createGain();
      level.gain.value = levelFor(500);
      const pan = ctx.createStereoPanner();
      pan.pan.value = 0;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.25;
      lfo.connect(pan.pan);
      osc.connect(level).connect(pan).connect(out);
      return { sources: [osc, lfo], nodes: [level, pan], frequencyAt: () => 500, panAt: (el) => Math.sin(2 * Math.PI * 0.25 * el) };
    });

  const playPhase = (inPhase: boolean) =>
    play(inPhase ? "phase-in" : "phase-out", inPhase ? "200 Hz, both channels in phase" : "200 Hz, right channel inverted", 5, (ctx, out) => {
      const osc = ctx.createOscillator();
      osc.frequency.value = 200;
      const gl = ctx.createGain();
      const gr = ctx.createGain();
      const lvl = levelFor(200);
      gl.gain.value = lvl;
      gr.gain.value = inPhase ? lvl : -lvl;
      const merger = ctx.createChannelMerger(2);
      osc.connect(gl);
      osc.connect(gr);
      gl.connect(merger, 0, 0);
      gr.connect(merger, 0, 1);
      merger.connect(out);
      return { sources: [osc], nodes: [gl, gr, merger], frequencyAt: () => 200 };
    });

  const playSweep = () =>
    play("sweep", `Sine sweep, 20 Hz to 20 kHz over ${sweepSecs} s`, sweepSecs, (ctx, out) => {
      const end = Math.min(SWEEP_END, ctx.sampleRate * 0.45);
      const osc = ctx.createOscillator();
      const t = ctx.currentTime + 0.03;
      osc.frequency.setValueAtTime(20, t);
      osc.frequency.exponentialRampToValueAtTime(end, t + sweepSecs);
      const level = ctx.createGain();
      const n = 512;
      const curve = new Float32Array(n);
      for (let i = 0; i < n; i++) curve[i] = levelFor(20 * Math.pow(end / 20, i / (n - 1)));
      level.gain.setValueCurveAtTime(curve, t, sweepSecs);
      osc.connect(level).connect(out);
      return { sources: [osc], nodes: [level], frequencyAt: (el) => 20 * Math.pow(end / 20, Math.min(1, el / sweepSecs)) };
    });

  const playNoise = (side: Side) =>
    play(`noise-${side}`, `Pink noise, ${side === "both" ? "both channels" : `${side} channel`}`, 20, (ctx, out) => {
      if (!noiseRef.current || noiseRef.current.sampleRate !== ctx.sampleRate) noiseRef.current = makePinkNoise(ctx, 8);
      const src = ctx.createBufferSource();
      src.buffer = noiseRef.current;
      src.loop = true;
      const level = ctx.createGain();
      level.gain.value = 0.5;
      const pan = ctx.createStereoPanner();
      pan.pan.value = PAN[side];
      src.connect(level).connect(pan).connect(out);
      return { sources: [src], nodes: [level, pan], panAt: () => PAN[side] };
    });

  const playBass = (f: number) =>
    play(`bass-${f}`, `${f} Hz tone, both channels`, 8, (ctx, out) => {
      const osc = ctx.createOscillator();
      osc.frequency.value = f;
      const level = ctx.createGain();
      level.gain.value = levelFor(f);
      osc.connect(level).connect(out);
      return { sources: [osc], nodes: [level], frequencyAt: () => f };
    });

  /* ----- stop on Escape, clean up on unmount ----- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") stopAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stopAll]);

  useEffect(() => {
    return () => {
      const v = voiceRef.current;
      if (v?.timer) clearTimeout(v.timer);
      voiceRef.current = null;
      const el = elRef.current;
      if (el) {
        el.pause();
        el.srcObject = null;
      }
      void ctxRef.current?.close().catch(() => {});
      ctxRef.current = null;
    };
  }, []);

  async function pickOutput() {
    try {
      const md = navigator.mediaDevices as MediaDevices & { selectAudioOutput?: () => Promise<MediaDeviceInfo> };
      const picked = await md.selectAudioOutput?.();
      if (picked) chooseDevice(picked.deviceId);
      const all = await md.enumerateDevices();
      setDevices(all.filter((d) => d.kind === "audiooutput"));
    } catch {
      /* picker dismissed */
    }
  }

  function chooseDevice(id: string) {
    sinkRef.current = id;
    setSinkId(id);
    void applySink(id);
  }

  const playing = (id: string) => active === id;
  const btn = (id: string) => (playing(id) ? "primary" : "secondary");

  return (
    <>
      <div className="space-y-4">
        <Note tone="warn">
          <strong>Protect your hearing.</strong>{" "}Nothing plays until you press a button. Turn your system volume down first, then raise the Volume slider a little at a time.
          Pure tones and noise are tiring at any loud level, and bass tones sound much quieter than they are, so don&apos;t chase them with big jumps. Press Stop all, or the Escape
          key, to silence everything at once.
        </Note>

        {!supported && <Note tone="bad">This browser doesn&apos;t support the Web Audio API, so this test can&apos;t run here.</Note>}
        {error && <Note tone="bad">{error}</Note>}

        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <Panel title="Volume and output">
            <label className="block text-sm">
              <span className="flex items-baseline justify-between">
                <span className="font-medium">Volume</span>
                <span className="font-mono tabular text-muted">{db} dB (maximum {MAX_DB} dB)</span>
              </span>
              <input
                type="range"
                min={MIN_DB}
                max={MAX_DB}
                step={1}
                value={db}
                onChange={(e) => setDb(Number(e.target.value))}
                className="mt-2 w-full accent-[var(--accent)]"
                aria-label="Master volume"
              />
            </label>
            <p className="mt-1 text-xs text-muted">Starts low on purpose. Changes ease in over a fraction of a second so they don&apos;t click. A limiter sits after it as a second safety.</p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button variant="danger" onClick={stopAll} disabled={!active}>Stop all</Button>
              {active ? <Badge tone="accent">Playing</Badge> : <Badge>Silent</Badge>}
            </div>

            <div className="mt-4 border-t border-line pt-4">
              <p className="mb-2 text-sm font-medium">Output device</p>
              {canPickOutput ? (
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    className="min-w-0 max-w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm"
                    value={sinkId}
                    onChange={(e) => chooseDevice(e.target.value)}
                    aria-label="Choose output device"
                  >
                    <option value="">System default</option>
                    {devices
                      .filter((d) => d.deviceId && d.deviceId !== "default")
                      .map((d, i) => <option key={d.deviceId} value={d.deviceId}>{d.label || `Output device ${i + 1}`}</option>)}
                  </select>
                  {hasSelectOutput && <Button variant="secondary" onClick={pickOutput}>Choose device…</Button>}
                </div>
              ) : (
                <p className="text-sm text-muted">
                  This browser can&apos;t choose an output device for a web page, so sound goes to your system&apos;s default. To test speakers and headphones separately, change the
                  output in your system sound settings.
                </p>
              )}
              {canPickOutput && <p className="mt-2 text-xs text-muted">Device names may show as numbers until the browser has permission to label them. The picker button asks for that only when you press it.</p>}
              {sinkError && <p className="mt-2 text-xs text-bad">{sinkError}</p>}
            </div>
          </Panel>

          <Panel title="Now playing">
            <p className="min-h-5 text-sm font-medium">{active ? activeLabel : "Nothing playing."}</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Stat label="Frequency" value={<span ref={freqEl}>—</span>} sub="from the audio clock" />
              <Stat label="Audio engine" value={info ? `${info.rate} Hz` : "—"} sub={info?.latency != null ? `base latency ${info.latency.toFixed(0)} ms` : "starts on first play"} />
            </div>
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs text-muted"><span>Left</span><span>Right</span></div>
              <div className="relative h-3 rounded-full bg-surface-2">
                <div ref={panDot} className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" style={{ left: "50%" }} />
              </div>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <div ref={barEl} className="h-full w-0 bg-accent" />
            </div>
          </Panel>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Panel title="1. Left and right channels">
            <p className="mb-3 text-sm text-muted">A 2-second tone in one channel. You should hear it only from that side, at about the same loudness. Swapped sides usually mean reversed headphone or speaker wiring, or a driver setting.</p>
            <div className="flex flex-wrap gap-2">
              <Button variant={btn("ch-left")} onClick={() => playChannel("left")}>Left only</Button>
              <Button variant={btn("ch-right")} onClick={() => playChannel("right")}>Right only</Button>
              <Button variant={btn("ch-both")} onClick={() => playChannel("both")}>Both</Button>
            </div>
          </Panel>

          <Panel title="2. Stereo panning sweep">
            <p className="mb-3 text-sm text-muted">A steady tone that glides from left to right and back for 16 seconds. It should move smoothly with no jumps, and no side should drop out.</p>
            <Button variant={btn("pan")} onClick={playPanSweep}>{playing("pan") ? "Stop panning sweep" : "Play panning sweep"}</Button>
          </Panel>

          <Panel title="3. In phase and out of phase">
            <p className="mb-3 text-sm text-muted">
              Both play the same 200 Hz tone. In phase, the left and right cones move together and the sound is solid and sits between the speakers. Out of phase, one side is
              flipped, so the sound is thin, vague and hard to place, and bass cancels where the two meet. If the in-phase button is the thin one, one speaker is probably wired backwards.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant={btn("phase-in")} onClick={() => playPhase(true)}>In phase</Button>
              <Button variant={btn("phase-out")} onClick={() => playPhase(false)}>Out of phase</Button>
            </div>
          </Panel>

          <Panel title="4. Frequency sweep, 20 Hz to 20 kHz">
            <p className="mb-3 text-sm text-muted">
              A sine tone that rises through the whole range. Note where it first appears and where it fades or distorts. Loudness is adjusted by pitch so it stays comfortable.
              Many adults can&apos;t hear the top of the range, and that is normal.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant={btn("sweep")} onClick={playSweep}>{playing("sweep") ? "Stop sweep" : "Play sweep"}</Button>
              <label className="flex items-center gap-2 text-sm">
                Length
                <select className="rounded-lg border border-line bg-surface px-2 py-1.5 text-sm" value={sweepSecs} onChange={(e) => setSweepSecs(Number(e.target.value))} disabled={playing("sweep")}>
                  <option value={10}>10 s</option>
                  <option value={20}>20 s</option>
                  <option value={40}>40 s</option>
                </select>
              </label>
            </div>
          </Panel>

          <Panel title="5. Pink noise">
            <p className="mb-3 text-sm text-muted">Noise with equal energy per octave, a bit like a steady rushing sound. Listen for rattles, buzzing panels, uneven channels or a speaker that sounds duller than the other.</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant={btn(`noise-${noiseSide}`)} onClick={() => playNoise(noiseSide)}>{playing(`noise-${noiseSide}`) ? "Stop noise" : "Play pink noise"}</Button>
              <label className="flex items-center gap-2 text-sm">
                Channels
                <select className="rounded-lg border border-line bg-surface px-2 py-1.5 text-sm" value={noiseSide} onChange={(e) => setNoiseSide(e.target.value as Side)} disabled={active?.startsWith("noise-")}>
                  <option value="both">Both</option>
                  <option value="left">Left only</option>
                  <option value="right">Right only</option>
                </select>
              </label>
            </div>
          </Panel>

          <Panel title="6. Bass tones">
            <p className="mb-3 text-sm text-muted">
              Steady low tones for 8 seconds each. Work upward from 30 Hz and note the first one you can clearly hear. Most laptop and small speakers give out somewhere around
              100 Hz, so hearing nothing at 30 to 60 Hz there is normal. Don&apos;t raise the volume to force it.
            </p>
            <div className="flex flex-wrap gap-2">
              {BASS.map((f) => <Button key={f} variant={btn(`bass-${f}`)} onClick={() => playBass(f)}>{f} Hz</Button>)}
            </div>
          </Panel>
        </div>

        <Note>
          <strong>What this can&apos;t tell you.</strong>{" "}It plays tones; you judge them by ear. A browser can&apos;t measure what your speakers or headphones actually produce, so there
          are no dB or frequency-response numbers here. Room, volume, your hearing, the operating system&apos;s audio effects and equalisers all change what you hear.
        </Note>
      </div>
    </>
  );
}

