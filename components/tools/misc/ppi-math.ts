export const MM_PER_INCH = 25.4;
/** One arcminute in radians: the 20/20 visual acuity convention. */
export const ARCMIN_RAD = (Math.PI / 180) / 60;

export interface PpiResult {
  diagonalIn: number;
  ppi: number;
  pitchMm: number;
  widthMm: number;
  heightMm: number;
  widthIn: number;
  heightIn: number;
  megapixels: number;
  ratio: { w: number; h: number };
  ratioLabel: string | null;
  /** Distance in inches beyond which a pixel subtends less than one arcminute. */
  retinaIn: number;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

const COMMON_RATIOS: [string, number][] = [
  ["16:9", 16 / 9], ["16:10", 16 / 10], ["21:9", 21 / 9], ["32:9", 32 / 9], ["4:3", 4 / 3], ["3:2", 3 / 2],
  ["5:4", 5 / 4], ["1:1", 1], ["18:9", 2], ["19.5:9", 19.5 / 9], ["20:9", 20 / 9], ["9:16", 9 / 16], ["9:19.5", 9 / 19.5], ["9:20", 9 / 20],
];

/** Closest familiar ratio within 3%, e.g. 3440x1440 is marketed as 21:9. */
export function nearestRatio(w: number, h: number): string | null {
  const r = w / h;
  let best: [string, number] | null = null;
  for (const c of COMMON_RATIOS) {
    const err = Math.abs(r - c[1]) / c[1];
    if (err <= 0.03 && (!best || err < best[1])) best = [c[0], err];
  }
  return best ? best[0] : null;
}

export function retinaDistanceIn(pitchMm: number): number {
  const pitchIn = pitchMm / MM_PER_INCH;
  return pitchIn / (2 * Math.tan(ARCMIN_RAD / 2));
}

/** Pixels per degree of vision at a viewing distance. 60 is the 20/20 threshold. */
export function pixelsPerDegree(ppi: number, distanceIn: number): number {
  return ppi * 2 * distanceIn * Math.tan((Math.PI / 180) / 2);
}

export function computePpi(diagonalIn: number, w: number, h: number): PpiResult | null {
  if (!(diagonalIn > 0) || !(w > 0) || !(h > 0) || ![diagonalIn, w, h].every(Number.isFinite)) return null;
  const diagPx = Math.hypot(w, h);
  const ppi = diagPx / diagonalIn;
  const pitchMm = MM_PER_INCH / ppi;
  const widthIn = (diagonalIn * w) / diagPx;
  const heightIn = (diagonalIn * h) / diagPx;
  const g = gcd(w, h);
  return {
    diagonalIn, ppi, pitchMm,
    widthIn, heightIn, widthMm: widthIn * MM_PER_INCH, heightMm: heightIn * MM_PER_INCH,
    megapixels: (w * h) / 1e6,
    ratio: { w: Math.round(w) / g, h: Math.round(h) / g },
    ratioLabel: nearestRatio(w, h),
    retinaIn: retinaDistanceIn(pitchMm),
  };
}
