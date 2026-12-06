"use client";

import { useEffect, useState } from "react";
import { Panel, Stat, Badge, Note, Button, type Tone } from "@/components/ui";
import { Skeleton, withTimeout } from "./common";

/* ---------------- Test definitions ---------------- */

type TierId = "fhd30" | "qhd60" | "uhd60" | "uhd30";
const TIERS: Record<TierId, { label: string; w: number; h: number; fps: number; bitrate: number }> = {
  fhd30: { label: "1080p30", w: 1920, h: 1080, fps: 30, bitrate: 8_000_000 },
  qhd60: { label: "1440p60", w: 2560, h: 1440, fps: 60, bitrate: 20_000_000 },
  uhd60: { label: "4K60", w: 3840, h: 2160, fps: 60, bitrate: 40_000_000 },
  uhd30: { label: "4K30", w: 3840, h: 2160, fps: 30, bitrate: 25_000_000 },
};
const PERF_TIERS = ["fhd30", "qhd60", "uhd60"] as const;

interface VCodec { id: string; label: string; container: "mp4" | "webm"; tenBit: boolean; str: (t: TierId) => string }

const h264 = (prof: string, lvl: Record<TierId, number>) => (t: TierId) => `avc1.${prof}${lvl[t].toString(16).padStart(2, "0")}`;
const H264_LEVELS: Record<TierId, number> = { fhd30: 40, qhd60: 51, uhd60: 52, uhd30: 51 };
const hevcLv: Record<TierId, string> = { fhd30: "120", qhd60: "150", uhd60: "153", uhd30: "150" };
const vp9Lv: Record<TierId, string> = { fhd30: "40", qhd60: "50", uhd60: "51", uhd30: "50" };
const av1Lv: Record<TierId, string> = { fhd30: "08", qhd60: "12", uhd60: "13", uhd30: "12" };

const VIDEO: VCodec[] = [
  { id: "h264b", label: "H.264 / AVC Baseline", container: "mp4", tenBit: false, str: h264("42E0", H264_LEVELS) },
  { id: "h264m", label: "H.264 / AVC Main", container: "mp4", tenBit: false, str: h264("4D40", H264_LEVELS) },
  { id: "h264h", label: "H.264 / AVC High", container: "mp4", tenBit: false, str: h264("6400", H264_LEVELS) },
  { id: "hevc", label: "HEVC / H.265 Main (8-bit)", container: "mp4", tenBit: false, str: (t) => `hvc1.1.6.L${hevcLv[t]}.B0` },
  { id: "hevc10", label: "HEVC / H.265 Main 10 (10-bit)", container: "mp4", tenBit: true, str: (t) => `hvc1.2.4.L${hevcLv[t]}.B0` },
  { id: "vp8", label: "VP8", container: "webm", tenBit: false, str: () => "vp8" },
  { id: "vp9", label: "VP9 Profile 0 (8-bit)", container: "webm", tenBit: false, str: (t) => `vp09.00.${vp9Lv[t]}.08` },
  { id: "vp92", label: "VP9 Profile 2 (10-bit)", container: "webm", tenBit: true, str: (t) => `vp09.02.${vp9Lv[t]}.10` },
  { id: "av1", label: "AV1 Main (8-bit)", container: "mp4", tenBit: false, str: (t) => `av01.0.${av1Lv[t]}M.08` },
  { id: "av110", label: "AV1 Main (10-bit)", container: "mp4", tenBit: true, str: (t) => `av01.0.${av1Lv[t]}M.10` },
];
const vType = (c: VCodec, t: TierId) => `video/${c.container}; codecs="${c.str(t)}"`;

interface ACodec { id: string; label: string; play: string; mse: string }
const AUDIO: ACodec[] = [
  { id: "aac", label: "AAC-LC", play: 'audio/mp4; codecs="mp4a.40.2"', mse: 'audio/mp4; codecs="mp4a.40.2"' },
  { id: "heaac", label: "HE-AAC", play: 'audio/mp4; codecs="mp4a.40.5"', mse: 'audio/mp4; codecs="mp4a.40.5"' },
  { id: "mp3", label: "MP3", play: "audio/mpeg", mse: "audio/mpeg" },
  { id: "opus", label: "Opus", play: 'audio/webm; codecs="opus"', mse: 'audio/webm; codecs="opus"' },
  { id: "vorbis", label: "Vorbis", play: 'audio/ogg; codecs="vorbis"', mse: 'audio/webm; codecs="vorbis"' },
  { id: "flac", label: "FLAC", play: "audio/flac", mse: 'audio/mp4; codecs="flac"' },
  { id: "ac3", label: "Dolby Digital (AC-3)", play: 'audio/mp4; codecs="ac-3"', mse: 'audio/mp4; codecs="ac-3"' },
  { id: "eac3", label: "Dolby Digital Plus (E-AC-3)", play: 'audio/mp4; codecs="ec-3"', mse: 'audio/mp4; codecs="ec-3"' },
];

const CONTAINERS: [string, string][] = [
  ["MP4", "video/mp4"], ["WebM", "video/webm"], ["Ogg", "video/ogg"], ["Matroska (MKV)", "video/x-matroska"],
  ["QuickTime (MOV)", "video/quicktime"], ["HLS (native playlist)", "application/vnd.apple.mpegurl"],
];

const ENCODE: { id: string; label: string; mime: string; video: boolean }[] = [
  { id: "h264", label: "H.264 / AVC", mime: 'video/mp4; codecs="avc1.640028"', video: true },
  { id: "hevc", label: "HEVC / H.265", mime: 'video/mp4; codecs="hvc1.1.6.L120.B0"', video: true },
  { id: "vp8", label: "VP8", mime: 'video/webm; codecs="vp8"', video: true },
  { id: "vp9", label: "VP9", mime: 'video/webm; codecs="vp09.00.40.08"', video: true },
  { id: "av1", label: "AV1", mime: 'video/webm; codecs="av01.0.08M.08"', video: true },
  { id: "opus", label: "Opus audio", mime: 'audio/webm; codecs="opus"', video: false },
  { id: "aac", label: "AAC audio", mime: 'audio/mp4; codecs="mp4a.40.2"', video: false },
];

/* ---------------- API helpers ---------------- */

interface McInfo { supported: boolean; smooth: boolean; powerEfficient: boolean }
interface McApi { decodingInfo(c: unknown): Promise<McInfo>; encodingInfo?: (c: unknown) => Promise<McInfo> }
const mcApi = () => (navigator as unknown as { mediaCapabilities?: McApi }).mediaCapabilities;

type Cell = { ok: true; supported: boolean; smooth: boolean; efficient: boolean } | { ok: false; error: string };
const noApi: Cell = { ok: false, error: "MediaCapabilities isn't available in this browser" };

function toCell(r: McInfo): Cell { return { ok: true, supported: !!r.supported, smooth: !!r.smooth, efficient: !!r.powerEfficient }; }

async function decodeVideo(video: Record<string, unknown>, fallback?: Record<string, unknown>): Promise<Cell> {
  const api = mcApi();
  if (!api) return noApi;
  const attempt = async (v: Record<string, unknown>, type: "media-source" | "file") => toCell(await withTimeout(api.decodingInfo({ type, video: v }), 7000));
  const variants: [Record<string, unknown>, "media-source" | "file"][] = [[video, "media-source"], [video, "file"]];
  if (fallback) variants.push([fallback, "media-source"]);
  let last = "unknown error";
  for (const [v, type] of variants) {
    try { return await attempt(v, type); } catch (e) { last = e instanceof Error ? e.message : String(e); }
  }
  return { ok: false, error: last };
}

function videoConfig(c: VCodec, t: TierId): Record<string, unknown> {
  const T = TIERS[t];
  return { contentType: vType(c, t), width: T.w, height: T.h, bitrate: T.bitrate, framerate: T.fps };
}

async function decodeAudio(a: ACodec): Promise<Cell> {
  const api = mcApi();
  if (!api) return noApi;
  try {
    return toCell(await withTimeout(api.decodingInfo({ type: "file", audio: { contentType: a.play, channels: "2", bitrate: 128000, samplerate: 48000 } }), 7000));
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

async function encodeVideo(mime: string): Promise<Cell> {
  const api = mcApi();
  if (!api?.encodingInfo) return { ok: false, error: "MediaCapabilities.encodingInfo isn't available" };
  try {
    return toCell(await withTimeout(api.encodingInfo({ type: "record", video: { contentType: mime, width: 1920, height: 1080, bitrate: 5_000_000, framerate: 30 } }), 7000));
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

type Anyish = Record<string, unknown>;
const win = () => window as unknown as Anyish;

function mseCheck(type: string): boolean | null {
  const MS = (win().MediaSource ?? win().ManagedMediaSource) as { isTypeSupported?: (t: string) => boolean } | undefined;
  if (!MS?.isTypeSupported) return null;
  try { return MS.isTypeSupported(type); } catch { return null; }
}
function recorderCheck(type: string): boolean | null {
  const MR = win().MediaRecorder as { isTypeSupported?: (t: string) => boolean } | undefined;
  if (!MR?.isTypeSupported) return null;
  try { return MR.isTypeSupported(type); } catch { return null; }
}
async function webCodecsCheck(codec: string): Promise<boolean | null> {
  const VD = win().VideoDecoder as { isConfigSupported?: (c: { codec: string }) => Promise<{ supported?: boolean }> } | undefined;
  if (!VD?.isConfigSupported) return null;
  try { return !!(await withTimeout(VD.isConfigSupported({ codec }), 5000)).supported; } catch { return null; }
}

/* ---------------- Run ---------------- */

interface VideoRow {
  codec: VCodec;
  canPlay: string;
  mse: boolean | null;
  webcodecs: boolean | null;
  tiers: Record<(typeof PERF_TIERS)[number], Cell>;
  hdr10?: Cell;
  hlg?: Cell;
}
interface AudioRow { codec: ACodec; canPlay: string; mse: boolean | null; mc: Cell }
interface EncodeRow { id: string; label: string; recorder: boolean | null; mc?: Cell }

interface Results {
  video: VideoRow[];
  audio: AudioRow[];
  containers: { label: string; mime: string; canPlay: string }[];
  encode: EncodeRow[];
  api: { mediaCapabilities: boolean; encodingInfo: boolean; mediaRecorder: boolean; mse: boolean; videoDecoder: boolean; videoEncoder: boolean; audioDecoder: boolean; eme: boolean };
  displayHdr: boolean | null;
}

async function runAll(): Promise<Results> {
  const el = document.createElement("video");
  const canPlay = (t: string) => { try { return el.canPlayType(t); } catch { return ""; } };

  const video = await Promise.all(
    VIDEO.map(async (c): Promise<VideoRow> => {
      const [fhd30, qhd60, uhd60] = await Promise.all(PERF_TIERS.map((t) => decodeVideo(videoConfig(c, t))));
      const wc = await webCodecsCheck(c.str("fhd30"));
      const row: VideoRow = {
        codec: c, canPlay: canPlay(vType(c, "fhd30")), mse: mseCheck(vType(c, "fhd30")), webcodecs: wc,
        tiers: { fhd30, qhd60, uhd60 },
      };
      if (c.tenBit) {
        const base = videoConfig(c, "uhd30");
        [row.hdr10, row.hlg] = await Promise.all([
          decodeVideo({ ...base, transferFunction: "pq", colorGamut: "rec2020", hdrMetadataType: "smpteSt2086" }, { ...base, transferFunction: "pq", colorGamut: "rec2020" }),
          decodeVideo({ ...base, transferFunction: "hlg", colorGamut: "rec2020" }),
        ]);
      }
      return row;
    }),
  );
  const audio = await Promise.all(AUDIO.map(async (a): Promise<AudioRow> => ({ codec: a, canPlay: canPlay(a.play), mse: mseCheck(a.mse), mc: await decodeAudio(a) })));
  const encode = await Promise.all(
    ENCODE.map(async (e): Promise<EncodeRow> => ({ id: e.id, label: e.label, recorder: recorderCheck(e.mime), mc: e.video ? await encodeVideo(e.mime) : undefined })),
  );
  let displayHdr: boolean | null = null;
  try { displayHdr = window.matchMedia("(dynamic-range: high)").matches; } catch { /* leave null */ }
  return {
    video, audio, encode,
    containers: CONTAINERS.map(([label, mime]) => ({ label, mime, canPlay: canPlay(mime) })),
    api: {
      mediaCapabilities: !!mcApi(),
      encodingInfo: typeof mcApi()?.encodingInfo === "function",
      mediaRecorder: !!win().MediaRecorder,
      mse: !!(win().MediaSource ?? win().ManagedMediaSource),
      videoDecoder: !!win().VideoDecoder,
      videoEncoder: !!win().VideoEncoder,
      audioDecoder: !!win().AudioDecoder,
      eme: typeof navigator.requestMediaKeySystemAccess === "function",
    },
    displayHdr,
  };
}

/* ---------------- DRM ---------------- */

interface DrmTest { id: string; label: string; keySystems: string[]; robustness?: string }
const DRM_TESTS: DrmTest[] = [
  { id: "wv", label: "Widevine", keySystems: ["com.widevine.alpha"] },
  { id: "wv-sw", label: "Widevine, software crypto (SW_SECURE_CRYPTO)", keySystems: ["com.widevine.alpha"], robustness: "SW_SECURE_CRYPTO" },
  { id: "wv-hw", label: "Widevine, hardware secure (HW_SECURE_ALL)", keySystems: ["com.widevine.alpha"], robustness: "HW_SECURE_ALL" },
  { id: "pr", label: "PlayReady", keySystems: ["com.microsoft.playready"] },
  { id: "pr-hw", label: "PlayReady, robustness 3000", keySystems: ["com.microsoft.playready"], robustness: "3000" },
  { id: "fp", label: "FairPlay Streaming", keySystems: ["com.apple.fps.1_0", "com.apple.fps"] },
  { id: "ck", label: "ClearKey (no real protection, baseline test)", keySystems: ["org.w3.clearkey"] },
];
type DrmState = "available" | "unavailable" | "timeout";
interface DrmResult { id: string; label: string; state: DrmState; detail?: string }

async function runDrm(): Promise<DrmResult[]> {
  const out: DrmResult[] = [];
  for (const t of DRM_TESTS) {
    const rb = t.robustness ? { robustness: t.robustness } : {};
    const cfg = [{
      initDataTypes: ["cenc", "sinf", "skd", "keyids"],
      audioCapabilities: [{ contentType: 'audio/mp4; codecs="mp4a.40.2"', ...rb }],
      videoCapabilities: [{ contentType: 'video/mp4; codecs="avc1.640028"', ...rb }],
    }];
    let state: DrmState = "unavailable";
    let detail: string | undefined;
    for (const ks of t.keySystems) {
      try {
        const access = await withTimeout(navigator.requestMediaKeySystemAccess(ks, cfg), 8000);
        state = "available";
        detail = access.keySystem;
        break;
      } catch (e) {
        if (e instanceof Error && e.message === "timeout") { state = "timeout"; break; }
        detail = e instanceof Error ? e.name : undefined;
      }
    }
    out.push({ id: t.id, label: t.label, state, detail: state === "available" ? detail : undefined });
  }
  return out;
}

/* ---------------- Presentation ---------------- */

function cellView(c: Cell | undefined) {
  if (!c) return <span className="text-xs text-muted">—</span>;
  if (!c.ok) return <span title={c.error}><Badge>Can&apos;t test</Badge></span>;
  if (!c.supported) return <Badge>No</Badge>;
  if (c.smooth && c.efficient) return <Badge tone="ok">Smooth, efficient</Badge>;
  if (c.smooth) return <Badge tone="accent">Smooth, not efficient</Badge>;
  return <Badge tone="warn">Not smooth</Badge>;
}
const playView = (v: string) => (v === "probably" ? <Badge tone="ok">Probably</Badge> : v === "maybe" ? <Badge tone="warn">Maybe</Badge> : <Badge>No</Badge>);
const boolView = (v: boolean | null) => (v == null ? <Badge>Can&apos;t test</Badge> : v ? <Badge tone="ok">Yes</Badge> : <Badge>No</Badge>);
const good = (c: Cell | undefined) => !!c && c.ok && c.supported && c.smooth;
const some = (c: Cell | undefined) => !!c && c.ok && c.supported;

function Table({ head, children, min = "36rem" }: { head: string[]; children: React.ReactNode; min?: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line">
      <table className="w-full text-sm" style={{ minWidth: min }}>
        <thead>
          <tr className="bg-surface-2 text-left text-xs text-muted">{head.map((h) => <th key={h} className="px-3 py-2 font-medium">{h}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
const Td = ({ children, strong }: { children: React.ReactNode; strong?: boolean }) => <td className={`px-3 py-2 align-middle ${strong ? "font-medium" : ""}`}>{children}</td>;

function Summary({ r }: { r: Results }) {
  if (!r.api.mediaCapabilities) {
    return <Note tone="warn"><strong>This browser has no MediaCapabilities API,</strong> so it can&apos;t report smooth or efficient playback or HDR support. The basic columns below still use canPlayType and Media Source checks.</Note>;
  }
  const hdrSmooth = r.video.filter((v) => good(v.hdr10) || good(v.hlg));
  const hdrSome = r.video.filter((v) => some(v.hdr10) || some(v.hlg));
  const names = (rows: VideoRow[]) => rows.map((v) => v.codec.label.replace(/ \(.*\)$/, "")).join(", ");
  const screen = r.displayHdr === true ? "This screen reports HDR output." : r.displayHdr === false ? "This screen isn't reporting HDR output right now, so HDR video could be shown tone-mapped to SDR or not at all. Turn HDR on in your operating system's display settings and reload to check." : "The browser didn't say whether the screen is in HDR mode.";
  let tone: Tone; let head: string; let body: string;
  if (hdrSmooth.length) {
    tone = r.displayHdr === false ? "warn" : "ok";
    head = "Decoding looks fine for 4K HDR.";
    body = `Smooth 4K HDR decoding was reported for: ${names(hdrSmooth)}. `;
  } else if (hdrSome.length) {
    tone = "warn";
    head = "4K HDR is accepted, but the browser doesn't expect smooth playback.";
    body = `Supported but not reported as smooth: ${names(hdrSome)}. `;
  } else {
    tone = "bad";
    head = "No 4K HDR decoding was reported.";
    body = "None of the 10-bit codecs tested (HEVC Main 10, VP9 Profile 2, AV1 10-bit) came back supported with HDR10 or HLG. ";
  }
  return (
    <Note tone={tone}>
      <p className="font-semibold">Can this browser play 4K HDR video?</p>
      <p className="mt-1"><strong>{head}</strong> {body}{screen}</p>
      <p className="mt-1 text-xs opacity-80">HDR was tested at 4K, 30 fps with HDR10 (PQ) and HLG on Rec. 2020. A pass means the decoder is available. It doesn&apos;t prove a particular site will deliver HDR, since that also depends on DRM, bandwidth and the site&apos;s own rules.</p>
    </Note>
  );
}

export function VideoCodecSupport() {
  const [runId, setRunId] = useState(0);
  const [res, setRes] = useState<{ id: number; data: Results } | null>(null);
  const [drm, setDrm] = useState<DrmResult[] | "running" | null>(null);

  useEffect(() => {
    let cancelled = false;
    runAll().then((data) => { if (!cancelled) setRes({ id: runId, data }); }).catch(() => {});
    return () => { cancelled = true; };
  }, [runId]);

  if (!res || res.id !== runId) return <Skeleton h={420} />;
  const r = res.data;
  const playable = r.video.filter((v) => (some(v.tiers.fhd30) || (!r.api.mediaCapabilities && v.canPlay !== ""))).length;
  const k4 = r.video.filter((v) => good(v.tiers.uhd60)).length;
  const hdrCount = r.video.filter((v) => good(v.hdr10) || good(v.hlg)).length;

  async function checkDrm() {
    setDrm("running");
    try { setDrm(await runDrm()); } catch { setDrm([]); }
  }

  return (
    <div className="space-y-4">
      <Summary r={r} />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Video codecs playable" value={`${playable} of ${r.video.length}`} sub="At 1080p30" />
        <Stat label="Smooth at 4K60" value={`${k4} of ${r.video.length}`} sub="Per MediaCapabilities" />
        <Stat label="Smooth 4K HDR" value={`${hdrCount} of ${r.video.filter((v) => v.codec.tenBit).length}`} sub="10-bit codecs, HDR10 or HLG" />
        <Stat label="Screen in HDR mode" value={r.displayHdr == null ? "Unknown" : r.displayHdr ? "Yes" : "No"} mono={false} />
      </div>

      <Panel title="Video decoding" actions={<Button variant="secondary" onClick={() => { setDrm(null); setRunId((n) => n + 1); }}>Run again</Button>}>
        <Table head={["Codec", "canPlayType", "Streaming (MSE)", "WebCodecs", "1080p30", "1440p60", "4K60"]} min="56rem">
          {r.video.map((v) => (
            <tr key={v.codec.id} className="border-t border-line">
              <Td strong>{v.codec.label}</Td>
              <Td>{playView(v.canPlay)}</Td>
              <Td>{boolView(v.mse)}</Td>
              <Td>{boolView(v.webcodecs)}</Td>
              {PERF_TIERS.map((t) => <Td key={t}>{cellView(v.tiers[t])}</Td>)}
            </tr>
          ))}
        </Table>
        <div className="mt-3 space-y-1 text-xs text-muted">
          <p>Performance columns use MediaCapabilities.decodingInfo with test bitrates of 8, 20 and 40 Mbps. <strong>Smooth</strong> means the browser expects playback without dropped frames. <strong>Efficient</strong> means it expects low power use, which usually points to a hardware decoder, while &quot;not efficient&quot; usually means software decoding on the CPU.</p>
          <p>Codec strings carry the level needed for each resolution, for example H.264 level 5.2 for 4K60. canPlayType and MSE use the 1080p30 string.</p>
        </div>
      </Panel>

      <Panel title="4K HDR decoding (10-bit codecs)">
        <Table head={["Codec", "HDR10 (PQ, Rec. 2020)", "HLG (Rec. 2020)"]} min="30rem">
          {r.video.filter((v) => v.codec.tenBit).map((v) => (
            <tr key={v.codec.id} className="border-t border-line">
              <Td strong>{v.codec.label}</Td>
              <Td>{cellView(v.hdr10)}</Td>
              <Td>{cellView(v.hlg)}</Td>
            </tr>
          ))}
        </Table>
        <p className="mt-3 text-xs text-muted">Tested at 3840×2160, 30 fps, 25 Mbps. H.264 is left out because HDR delivery with it is rare. Dolby Vision isn&apos;t tested; browsers have no standard way to ask for it.</p>
      </Panel>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Audio codecs">
          <Table head={["Codec", "canPlayType", "MSE", "MediaCapabilities"]} min="30rem">
            {r.audio.map((a) => (
              <tr key={a.codec.id} className="border-t border-line">
                <Td strong>{a.codec.label}</Td>
                <Td>{playView(a.canPlay)}</Td>
                <Td>{boolView(a.mse)}</Td>
                <Td>{!a.mc.ok ? cellView(a.mc) : a.mc.supported ? <Badge tone="ok">Yes</Badge> : <Badge>No</Badge>}</Td>
              </tr>
            ))}
          </Table>
        </Panel>
        <Panel title="Containers">
          <Table head={["Container", "canPlayType"]} min="18rem">
            {r.containers.map((c) => (
              <tr key={c.mime} className="border-t border-line">
                <Td strong>{c.label}</Td>
                <Td>{playView(c.canPlay)}</Td>
              </tr>
            ))}
          </Table>
          <p className="mt-3 text-xs text-muted">A container only says how streams are packaged. &quot;Maybe&quot; means the container is understood, but whether a file plays depends on the codecs inside it.</p>
        </Panel>
      </div>

      <Panel title="Encoding and WebCodecs">
        <Table head={["Codec", "MediaRecorder", "encodingInfo, 1080p30"]} min="30rem">
          {r.encode.map((e) => (
            <tr key={e.id} className="border-t border-line">
              <Td strong>{e.label}</Td>
              <Td>{boolView(e.recorder)}</Td>
              <Td>{e.mc ? cellView(e.mc) : <span className="text-xs text-muted">Video only</span>}</Td>
            </tr>
          ))}
        </Table>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Stat label="MediaCapabilities" value={r.api.mediaCapabilities ? "Available" : "Missing"} mono={false} />
          <Stat label="MediaRecorder" value={r.api.mediaRecorder ? "Available" : "Missing"} mono={false} />
          <Stat label="WebCodecs decoders" value={r.api.videoDecoder ? "Available" : "Missing"} sub={r.api.audioDecoder ? "Video and audio" : r.api.videoDecoder ? "Video only" : undefined} mono={false} />
          <Stat label="WebCodecs encoder" value={r.api.videoEncoder ? "Available" : "Missing"} mono={false} />
        </div>
      </Panel>

      <Panel
        title="DRM key systems"
        actions={<Button variant="secondary" onClick={checkDrm} disabled={drm === "running" || !r.api.eme}>{drm === "running" ? "Checking…" : "Check DRM support"}</Button>}
      >
        {!r.api.eme ? (
          <Note tone="warn">This browser has no requestMediaKeySystemAccess, so DRM can&apos;t be tested. It also needs a secure (https) page.</Note>
        ) : drm == null ? (
          <p className="text-sm text-muted">DRM is what protected video relies on. It runs only when you press the button, because some browsers show a prompt or start setting up their DRM component the first time a page asks.</p>
        ) : drm === "running" ? (
          <p className="text-sm text-muted">Asking the browser about each key system…</p>
        ) : (
          <>
            <Table head={["Key system", "Result"]} min="22rem">
              {drm.map((d) => (
                <tr key={d.id} className="border-t border-line">
                  <Td strong>{d.label}</Td>
                  <Td>{d.state === "available" ? <Badge tone="ok">Available</Badge> : d.state === "timeout" ? <Badge tone="warn">No answer</Badge> : <Badge>Not available</Badge>}</Td>
                </tr>
              ))}
            </Table>
            <p className="mt-3 text-xs text-muted">Each row asks the browser for a key system with H.264 video and AAC audio. The robustness rows request a specific protection level. In Widevine terms, software crypto is the L3 class and hardware secure is the L1 class. Which one a site accepts is up to that site.</p>
          </>
        )}
      </Panel>
    </div>
  );
}
