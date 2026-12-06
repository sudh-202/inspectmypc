/*
 * Pure math and parsing for the FPS calculator. No React, no DOM, no imports,
 * so every function here can be run and checked from plain Node.
 *
 * This file never contains game FPS figures. Everything is derived from numbers
 * the visitor types in, plus the vendors' published upscaler scale factors.
 */

// ---------------------------------------------------------------------------
// Parsing and formatting
// ---------------------------------------------------------------------------

/** Parse a number typed by a person. Accepts "6.94" and "6,94". Returns NaN for blank or invalid input. */
export function parseNumber(s: string): number {
  const t = s.trim().replace(/\s+/g, "").replace(",", ".");
  if (!t) return NaN;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

const DASH = "—";

/** Milliseconds with sensible precision: 6.94, 16.7, 33. */
export function fmtMs(ms: number): string {
  if (!Number.isFinite(ms)) return DASH;
  const a = Math.abs(ms);
  return ms.toFixed(a < 10 ? 2 : a < 100 ? 1 : 0);
}

/** FPS with sensible precision: 144, 59.9, 7.14. */
export function fmtFps(fps: number): string {
  if (!Number.isFinite(fps)) return DASH;
  const a = Math.abs(fps);
  return fps.toFixed(a < 10 ? 2 : a < 100 ? 1 : 0);
}

/** A fraction (0.25) as a percentage string ("25%"). */
export function fmtPct(fraction: number, digits = 0): string {
  return Number.isFinite(fraction) ? `${(fraction * 100).toFixed(digits)}%` : DASH;
}

// ---------------------------------------------------------------------------
// Frame time and FPS
// ---------------------------------------------------------------------------

/** Common frame-rate targets for the frame budget table. */
export const FRAME_TARGETS = [30, 60, 90, 120, 144, 165, 240, 360] as const;

/** Milliseconds per frame at a given FPS (1000 / fps). NaN when fps is not a positive number. */
export function fpsToMs(fps: number): number {
  return Number.isFinite(fps) && fps > 0 ? 1000 / fps : NaN;
}

/** FPS for a given frame time in milliseconds (1000 / ms). NaN when ms is not a positive number. */
export function msToFps(ms: number): number {
  return Number.isFinite(ms) && ms > 0 ? 1000 / ms : NaN;
}

/** How much of one frame at `targetFps` a task of `timeMs` takes, as a fraction (1 = the whole budget). */
export function budgetShare(timeMs: number, targetFps: number): number {
  const budget = fpsToMs(targetFps);
  return Number.isFinite(timeMs) && timeMs >= 0 ? timeMs / budget : NaN;
}

/**
 * First-order frame-rate ceiling when work is split across CPU and GPU: with the two sides
 * overlapped (pipelined), the slower side sets the pace, so the cap is 1000 / max(times).
 * Ignores times that are not positive numbers. NaN if none are.
 */
export function slowestSideFps(...timesMs: number[]): number {
  const valid = timesMs.filter((t) => Number.isFinite(t) && t > 0);
  return valid.length ? 1000 / Math.max(...valid) : NaN;
}

/** Standard refresh rates, used to name a measured value ("143.9 Hz" is a 144 Hz panel). */
export const STANDARD_HZ = [30, 50, 60, 75, 90, 100, 120, 144, 165, 180, 200, 240, 280, 360, 480, 500] as const;

/** The standard refresh rate within `tolerance` (fraction) of a measured value, or null. */
export function nearestStandardHz(hz: number, tolerance = 0.03): number | null {
  if (!Number.isFinite(hz) || hz <= 0) return null;
  let best: number | null = null;
  let bestErr = Infinity;
  for (const s of STANDARD_HZ) {
    const err = Math.abs(hz - s) / s;
    if (err < bestErr) {
      bestErr = err;
      best = s;
    }
  }
  return bestErr <= tolerance ? best : null;
}

// ---------------------------------------------------------------------------
// Resolution and the settings predictor
// ---------------------------------------------------------------------------

export interface Resolution {
  w: number;
  h: number;
}

export interface ResolutionPreset extends Resolution {
  id: string;
  label: string;
}

export const RESOLUTIONS: ResolutionPreset[] = [
  { id: "720p", label: "720p (1280 × 720)", w: 1280, h: 720 },
  { id: "900p", label: "900p (1600 × 900)", w: 1600, h: 900 },
  { id: "1080p", label: "1080p (1920 × 1080)", w: 1920, h: 1080 },
  { id: "1440p", label: "1440p (2560 × 1440)", w: 2560, h: 1440 },
  { id: "4k", label: "4K (3840 × 2160)", w: 3840, h: 2160 },
  { id: "uw1080", label: "Ultrawide 1080p (2560 × 1080)", w: 2560, h: 1080 },
  { id: "uw1440", label: "Ultrawide 1440p (3440 × 1440)", w: 3440, h: 1440 },
  { id: "suw1440", label: "Super ultrawide (5120 × 1440)", w: 5120, h: 1440 },
];

export function pixelCount(r: Resolution): number {
  return r.w > 0 && r.h > 0 ? r.w * r.h : NaN;
}

/** Pixels in `to` divided by pixels in `from`. 1080p to 1440p is 1.78. */
export function pixelRatio(from: Resolution, to: Resolution): number {
  return pixelCount(to) / pixelCount(from);
}

/**
 * Frame rate after a change that multiplies the cost of the resolution-dependent part of the
 * frame by `ratio`. `share` is the fraction of the frame time that scales with pixel count:
 *   share = 1 -> fully GPU/pixel-bound, so FPS follows the pixel-count rule (fps / ratio)
 *   share = 0 -> not resolution-dependent at all (CPU-bound, engine cap), so FPS does not change
 */
export function fpsAtShare(fpsMeasured: number, ratio: number, share: number): number {
  return fpsMeasured / (1 - share + share * ratio);
}

export interface FpsRange {
  /** Lower end of the range. */
  low: number;
  /** Upper end of the range. */
  high: number;
  /** The pure pixel-count rule (share = 100%), shown for reference. It is one end of the range, not a prediction. */
  pixelRule: number;
}

/**
 * A range, never a point: FPS at the new resolution if between `shareLow` and `shareHigh`
 * of the frame time scales with pixel count. The shares are the visitor's stated assumption.
 */
export function predictFpsRange(fpsMeasured: number, ratio: number, shareLow: number, shareHigh: number): FpsRange {
  const a = fpsAtShare(fpsMeasured, ratio, shareLow);
  const b = fpsAtShare(fpsMeasured, ratio, shareHigh);
  return { low: Math.min(a, b), high: Math.max(a, b), pixelRule: fpsAtShare(fpsMeasured, ratio, 1) };
}

export interface BoundAssumption {
  id: string;
  label: string;
  /** Share of frame time assumed to scale with pixel count, low and high end. */
  low: number;
  high: number;
}

export const BOUND_ASSUMPTIONS: BoundAssumption[] = [
  { id: "unsure", label: "Not sure: anywhere from CPU-bound to fully GPU-bound", low: 0, high: 1 },
  { id: "mostly", label: "Mostly GPU-bound: 70 to 100% of frame time scales with pixels", low: 0.7, high: 1 },
  { id: "heavy", label: "Almost entirely GPU-bound: 90 to 100% scales with pixels", low: 0.9, high: 1 },
];

// ---------------------------------------------------------------------------
// Upscaler render resolution
// ---------------------------------------------------------------------------

export interface UpscalerSource {
  id: string;
  label: string;
  url: string;
  /** What the page supports, in one line. */
  note: string;
}

export const UPSCALER_SOURCES: UpscalerSource[] = [
  {
    id: "nvidia-guide",
    label: "NVIDIA DLSS Super Resolution Programming Guide, revision 310.6.0 (March 2026)",
    url: "https://github.com/NVIDIA/DLSS/blob/main/doc/DLSS_Programming_Guide_Release.pdf",
    note: "Scaling ratios 3.0, 2.0, 1.724, 1.5 for Ultra Performance, Performance, Balanced, Quality (section 3.7.1.1).",
  },
  {
    id: "nvidia-blog",
    label: "NVIDIA Developer Blog: Tips for getting the most out of the DLSS Unreal Engine 4 plugin",
    url: "https://developer.nvidia.com/blog/tips-getting-the-most-out-of-the-dlss-unreal-engine-4-plugin/",
    note: "Default input resolutions of 33%, 50%, 58% and 66% for the four modes.",
  },
  {
    id: "amd-fsr3",
    label: "AMD FidelityFX Super Resolution 3.1.6 (GPUOpen manual)",
    url: "https://gpuopen.com/manuals/fsr_sdk/techniques/super-resolution-upscaler/",
    note: "Per-dimension scaling factors 1.5x, 1.7x, 2.0x, 3.0x (Ultra Performance is optional for games).",
  },
  {
    id: "amd-fsr4",
    label: "AMD FSR Upscaling 4.1.2 (GPUOpen manual)",
    url: "https://gpuopen.com/manuals/fsr_sdk/techniques/super-resolution-ml/",
    note: "Same preset ratios as FSR 3.1.",
  },
  {
    id: "intel-xess",
    label: "Intel XeSS Super Resolution (XeSS-SR) Developer Guide 2.0",
    url: "https://www.intel.com/content/www/us/en/developer/articles/technical/xess-sr-developer-guide.html",
    note: "Scale factors for XeSS SDK 1.3 and later, plus the older mapping for 1.2 and earlier.",
  },
];

export interface UpscalerMode {
  name: string;
  /** Per-axis scale factor: output width divided by render width. */
  factor: number;
}

export interface UpscalerFamily {
  id: string;
  label: string;
  /** Which documentation version the factors come from. */
  version: string;
  sourceIds: string[];
  modes: UpscalerMode[];
}

export const DLSS: UpscalerFamily = {
  id: "dlss",
  label: "NVIDIA DLSS",
  version: "Super Resolution, programming guide 310.6.0",
  sourceIds: ["nvidia-guide", "nvidia-blog"],
  modes: [
    { name: "Quality", factor: 1.5 },
    { name: "Balanced", factor: 1.724 },
    { name: "Performance", factor: 2 },
    { name: "Ultra Performance", factor: 3 },
  ],
};

export const FSR: UpscalerFamily = {
  id: "fsr",
  label: "AMD FSR",
  version: "FSR 3.1 and FSR 4 (same ratios)",
  sourceIds: ["amd-fsr3", "amd-fsr4"],
  modes: [
    { name: "Quality", factor: 1.5 },
    { name: "Balanced", factor: 1.7 },
    { name: "Performance", factor: 2 },
    { name: "Ultra Performance", factor: 3 },
  ],
};

/** XeSS changed its factors in SDK 1.3, so both mappings are kept. */
export const XESS_NEW: UpscalerFamily = {
  id: "xess-1.3",
  label: "Intel XeSS",
  version: "XeSS SDK 1.3 and later",
  sourceIds: ["intel-xess"],
  modes: [
    { name: "Ultra Quality Plus", factor: 1.3 },
    { name: "Ultra Quality", factor: 1.5 },
    { name: "Quality", factor: 1.7 },
    { name: "Balanced", factor: 2 },
    { name: "Performance", factor: 2.3 },
    { name: "Ultra Performance", factor: 3 },
  ],
};

export const XESS_OLD: UpscalerFamily = {
  id: "xess-1.2",
  label: "Intel XeSS",
  version: "XeSS SDK 1.2 and older",
  sourceIds: ["intel-xess"],
  modes: [
    { name: "Ultra Quality", factor: 1.3 },
    { name: "Quality", factor: 1.5 },
    { name: "Balanced", factor: 1.7 },
    { name: "Performance", factor: 2 },
  ],
};

/** Internal render resolution for an output resolution and a per-axis scale factor. */
export function renderResolution(output: Resolution, factor: number): Resolution {
  return { w: Math.max(1, Math.round(output.w / factor)), h: Math.max(1, Math.round(output.h / factor)) };
}

/** Share of the output pixel count that is actually rendered (1 / factor squared). */
export function renderedPixelShare(factor: number): number {
  return 1 / (factor * factor);
}

/** Fraction of output pixels not rendered internally (1 - 1 / factor squared). */
export function pixelSaving(factor: number): number {
  return 1 - renderedPixelShare(factor);
}

// ---------------------------------------------------------------------------
// Frame-time analysis
// ---------------------------------------------------------------------------

export type SampleUnit = "ms" | "fps";

export interface ParsedFrames {
  /** Frame times in milliseconds. */
  ms: number[];
  /** The unit the numbers were read as. */
  unit: SampleUnit;
  /** Name of the column used, when a header row was found. */
  column: string | null;
  /** True if the unit came from a recognised column name instead of the visitor's choice. */
  unitFromHeader: boolean;
  /** Entries that were skipped because they were not positive numbers. */
  skipped: number;
  /** True if the list was cut at MAX_SAMPLES. */
  truncated: boolean;
}

export const MAX_SAMPLES = 1_000_000;

const MS_HEADER = /(ms\s*between|msbetween|frame\s*[-_ ]?time|frametime)/i;
const FPS_HEADER = /(frame\s*[-_ ]?rate|framerate|\bfps\b)/i;

function toNumber(cell: string, decimalComma: boolean): number {
  const t = cell.trim().replace(/^"|"$/g, "");
  if (!t) return NaN;
  return Number(decimalComma ? t.replace(",", ".") : t);
}

function cellsOf(line: string): { cells: string[]; decimalComma: boolean } {
  // A semicolon means the file uses a decimal comma ("16,7;16,6"); otherwise commas separate columns.
  const decimalComma = line.includes(";");
  return { cells: line.split(decimalComma ? /[;\t]/ : /[,\t]/), decimalComma };
}

/**
 * Read frame times from pasted text or a CSV file.
 *
 * - A header row is recognised when the first line has a non-numeric cell. Columns named like
 *   MsBetweenPresents, MsBetweenDisplayChange, FrameTime (CapFrameX, PresentMon) are read as
 *   milliseconds; Framerate or FPS columns as FPS. Other headers fall back to the first numeric column.
 * - Without a header, a single line is read as a list (any mix of commas, spaces, tabs);
 *   several lines use the first number on each line.
 * - `unit` is the visitor's choice and applies when the header does not say.
 * - FPS samples are converted to 1000 / fps milliseconds, one frame per sample.
 */
export function parseFrameData(text: string, unit: SampleUnit = "ms"): ParsedFrames {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0);
  const empty: ParsedFrames = { ms: [], unit, column: null, unitFromHeader: false, skipped: 0, truncated: false };
  if (!lines.length) return empty;

  let used: SampleUnit = unit;
  let column: string | null = null;
  let unitFromHeader = false;
  let colIndex = 0;
  let start = 0;
  let raw: string[] = [];
  let decimalComma = false;

  const first = cellsOf(lines[0]);
  const hasHeader = lines.length > 1 && first.cells.some((c) => c.trim() !== "" && !Number.isFinite(toNumber(c, first.decimalComma)));

  if (hasHeader) {
    start = 1;
    decimalComma = first.decimalComma;
    const names = first.cells.map((c) => c.trim().replace(/^"|"$/g, ""));
    let idx = names.findIndex((n) => MS_HEADER.test(n));
    if (idx >= 0) {
      used = "ms";
      unitFromHeader = true;
    } else {
      idx = names.findIndex((n) => FPS_HEADER.test(n));
      if (idx >= 0) {
        used = "fps";
        unitFromHeader = true;
      }
    }
    if (idx < 0) {
      // Unknown header: use the first column whose first data cell is a number.
      const probe = cellsOf(lines[1]).cells;
      idx = probe.findIndex((c) => Number.isFinite(toNumber(c, decimalComma)));
      if (idx < 0) idx = 0;
    }
    colIndex = idx;
    column = names[idx] || `column ${idx + 1}`;
    raw = lines.slice(start).map((l) => cellsOf(l).cells[colIndex] ?? "");
  } else if (lines.length === 1) {
    raw = lines[0].split(/[,;\t\s]+/);
  } else {
    raw = lines.map((l) => {
      const { cells, decimalComma: dc } = cellsOf(l);
      // First cell that parses as a number; handles "12, 16.7" style rows and plain lists.
      const hit = cells.find((c) => Number.isFinite(toNumber(c, dc)));
      return dc && hit ? hit.replace(",", ".") : (hit ?? l.split(/\s+/)[0]);
    });
  }

  const ms: number[] = [];
  let skipped = 0;
  let truncated = false;
  for (const cell of raw) {
    if (cell.trim() === "") continue;
    const v = toNumber(cell, decimalComma);
    if (!Number.isFinite(v) || v <= 0) {
      skipped++;
      continue;
    }
    if (ms.length >= MAX_SAMPLES) {
      truncated = true;
      break;
    }
    ms.push(used === "fps" ? 1000 / v : v);
  }
  return { ms, unit: used, column, unitFromHeader, skipped, truncated };
}

export interface FrameAnalysis {
  frames: number;
  /** Sum of all frame times, in seconds. */
  durationSec: number;
  /** Frames divided by total time: 1000 / mean frame time. */
  avgFps: number;
  /** 1000 / mean of the slowest 1% of frames (at least one frame). */
  low1Fps: number;
  /** 1000 / mean of the slowest 0.1% of frames (at least one frame). */
  low01Fps: number;
  /** Frames in the 1% / 0.1% groups (so the page can say when it is only the worst frame). */
  low1Count: number;
  low01Count: number;
  /** 99th percentile frame time in ms (the other common 1%-low definition), by linear interpolation. */
  p99Ms: number;
  medianMs: number;
  avgMs: number;
  worstMs: number;
  /** Frames longer than `stutterFactor` times the median. */
  stutterCount: number;
  stutterThresholdMs: number;
}

export const STUTTER_FACTOR = 2;

/** FPS = 1000 / mean frame time of the slowest `count` frames, from a list sorted ascending. */
function lowFps(sorted: Float64Array, count: number): number {
  let sum = 0;
  for (let i = sorted.length - count; i < sorted.length; i++) sum += sorted[i];
  return 1000 / (sum / count);
}

/**
 * Frame statistics from frame times in ms. "1% low" here is the average of the slowest 1% of
 * frames, expressed as FPS, the same definition as the site's GPU benchmark (lib/bench/util.ts).
 * "0.1% low" is the same with the slowest 0.1%. Returns null for an empty list.
 */
export function analyzeFrames(ms: ArrayLike<number>, stutterFactor = STUTTER_FACTOR): FrameAnalysis | null {
  const n = ms.length;
  if (!n) return null;
  const s = Float64Array.from(ms as ArrayLike<number>).sort();
  let total = 0;
  for (let i = 0; i < n; i++) total += s[i];
  const n1 = Math.max(1, Math.ceil(n * 0.01));
  const n01 = Math.max(1, Math.ceil(n * 0.001));
  const median = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  const pos = 0.99 * (n - 1);
  const lo = Math.floor(pos);
  const hi = Math.min(n - 1, lo + 1);
  const p99 = s[lo] + (s[hi] - s[lo]) * (pos - lo);
  const threshold = median * stutterFactor;
  let stutter = 0;
  for (let i = n - 1; i >= 0 && s[i] > threshold; i--) stutter++;
  return {
    frames: n,
    durationSec: total / 1000,
    avgFps: 1000 / (total / n),
    low1Fps: lowFps(s, n1),
    low01Fps: lowFps(s, n01),
    low1Count: n1,
    low01Count: n01,
    p99Ms: p99,
    medianMs: median,
    avgMs: total / n,
    worstMs: s[n - 1],
    stutterCount: stutter,
    stutterThresholdMs: threshold,
  };
}

/**
 * Shrink a long series to at most `buckets` points for drawing by keeping the largest value in
 * each bucket, so a single long frame is never averaged away. Series that are short enough are returned as-is.
 */
export function downsampleMax(values: ArrayLike<number>, buckets: number): number[] {
  const n = values.length;
  if (n <= buckets) return Array.from(values);
  const out: number[] = [];
  for (let b = 0; b < buckets; b++) {
    const from = Math.floor((b * n) / buckets);
    const to = Math.max(from + 1, Math.floor(((b + 1) * n) / buckets));
    let m = -Infinity;
    for (let i = from; i < to; i++) if (values[i] > m) m = values[i];
    out.push(m);
  }
  return out;
}
