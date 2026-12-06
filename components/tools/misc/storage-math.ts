/**
 * Exact capacity arithmetic. Values are rationals (BigInt numerator over BigInt
 * denominator) so decimal and binary units convert without floating-point error.
 * BigInt() calls are used instead of literals because the project targets ES2017.
 */

export interface Frac { n: bigint; d: bigint }

const B = (x: number | string) => BigInt(x);
const ZERO = B(0);
const ONE = B(1);
const TWO = B(2);
const TEN = B(10);

export interface Unit { id: string; label: string; name: string; /** bytes per unit, as a fraction */ f: Frac; family: "bit" | "byte" | "decimal" | "binary" }

const dec = (p: number): Frac => ({ n: TEN ** B(p), d: ONE });
const bin = (p: number): Frac => ({ n: TWO ** B(10 * p), d: ONE });

export const UNITS: Unit[] = [
  { id: "bit", label: "bit", name: "Bits", f: { n: ONE, d: B(8) }, family: "bit" },
  { id: "B", label: "B", name: "Bytes", f: { n: ONE, d: ONE }, family: "byte" },
  { id: "KB", label: "KB", name: "Kilobytes (1,000 bytes)", f: dec(3), family: "decimal" },
  { id: "MB", label: "MB", name: "Megabytes", f: dec(6), family: "decimal" },
  { id: "GB", label: "GB", name: "Gigabytes", f: dec(9), family: "decimal" },
  { id: "TB", label: "TB", name: "Terabytes", f: dec(12), family: "decimal" },
  { id: "PB", label: "PB", name: "Petabytes", f: dec(15), family: "decimal" },
  { id: "KiB", label: "KiB", name: "Kibibytes (1,024 bytes)", f: bin(1), family: "binary" },
  { id: "MiB", label: "MiB", name: "Mebibytes", f: bin(2), family: "binary" },
  { id: "GiB", label: "GiB", name: "Gibibytes", f: bin(3), family: "binary" },
  { id: "TiB", label: "TiB", name: "Tebibytes", f: bin(4), family: "binary" },
  { id: "PiB", label: "PiB", name: "Pebibytes", f: bin(5), family: "binary" },
];

export const unitById = (id: string): Unit => UNITS.find((u) => u.id === id) ?? UNITS[1];

/** Parses "1", "1.5", "1,024.5", ".5". Returns null for anything else, negatives, or over-long input. */
export function parseDecimal(s: string): Frac | null {
  const t = s.trim().replace(/[,\s_]/g, "");
  const m = t.match(/^(\d*)\.?(\d*)$/);
  if (!m || (m[1] === "" && m[2] === "")) return null;
  if (m[1].length > 24 || m[2].length > 24) return null;
  return { n: B(m[1] + m[2] || "0"), d: TEN ** B(m[2].length) };
}

export function mul(a: Frac, b: Frac): Frac { return { n: a.n * b.n, d: a.d * b.d }; }
export function div(a: Frac, b: Frac): Frac { return { n: a.n * b.d, d: a.d * b.n }; }
export const isZero = (a: Frac) => a.n === ZERO;
/** a >= b for positive fractions */
export const gte = (a: Frac, b: Frac) => a.n * b.d >= b.n * a.d;

export function toBytes(value: Frac, unit: Unit): Frac { return mul(value, unit.f); }
export function fromBytes(bytes: Frac, unit: Unit): Frac { return div(bytes, unit.f); }

function group(intStr: string): string {
  return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** Exact decimal string with thousands separators. `exact` is false when digits were rounded. */
export function formatFrac(a: Frac, baseDecimals = 2, minSig = 3, maxDecimals = 30): { text: string; exact: boolean } {
  if (a.n === ZERO) return { text: "0", exact: true };
  let decimals = baseDecimals;
  // Add decimals until at least minSig significant digits show for small values.
  while (decimals < maxDecimals && a.n * TEN ** B(decimals) < a.d * TEN ** B(minSig - 1)) decimals++;
  const scale = TEN ** B(decimals);
  const scaled = a.n * scale;
  let q = scaled / a.d;
  const r = scaled % a.d;
  const exact = r === ZERO;
  if (r * TWO >= a.d) q += ONE;
  let s = q.toString().padStart(decimals + 1, "0");
  const intPart = s.slice(0, s.length - decimals);
  let fracPart = s.slice(s.length - decimals);
  fracPart = fracPart.replace(/0+$/, "");
  s = group(intPart) + (fracPart ? "." + fracPart : "");
  return { text: s, exact };
}

export function formatBytesExact(bytes: Frac, baseDecimals = 8): string {
  const { text, exact } = formatFrac(bytes, baseDecimals);
  return exact ? text : "≈ " + text;
}

/** The unit Windows Explorer would show: binary maths with decimal labels (KB, MB, GB, TB). */
export function windowsStyle(bytes: Frac): { value: Frac; label: string } {
  const steps: [string, string][] = [["PB", "PiB"], ["TB", "TiB"], ["GB", "GiB"], ["MB", "MiB"], ["KB", "KiB"]];
  for (const [label, binId] of steps) {
    const u = unitById(binId);
    if (gte(bytes, u.f)) return { value: fromBytes(bytes, u), label };
  }
  return { value: bytes, label: "bytes" };
}

/* ---------- Transfer speed ---------- */

export interface SpeedUnit { id: string; label: string; /** bits per second per unit */ bps: Frac }
const bits = (n: number | string): Frac => ({ n: B(n), d: ONE });
export const SPEEDS: SpeedUnit[] = [
  { id: "kbps", label: "Kbps (kilobits per second)", bps: bits(1000) },
  { id: "Mbps", label: "Mbps (megabits per second)", bps: bits(1000000) },
  { id: "Gbps", label: "Gbps (gigabits per second)", bps: bits(1000000000) },
  { id: "KBps", label: "KB/s (kilobytes per second)", bps: bits(8000) },
  { id: "MBps", label: "MB/s (megabytes per second)", bps: bits(8000000) },
  { id: "GBps", label: "GB/s (gigabytes per second)", bps: bits(8000000000) },
  { id: "MiBps", label: "MiB/s (mebibytes per second)", bps: bits(8 * 1048576) },
];

/** Seconds to move `bytes` at `bpsFrac` bits per second. */
export function transferSeconds(bytes: Frac, speed: Frac): number {
  const bitsTotal = mul(bytes, bits(8));
  const t = div(bitsTotal, speed);
  return Number(t.n) / Number(t.d);
}

export function formatDuration(sec: number): string {
  if (!Number.isFinite(sec)) return "—";
  if (sec < 1) return sec < 0.01 ? "under 0.01 s" : `${sec.toFixed(2)} s`;
  if (sec < 60) return `${sec < 10 ? sec.toFixed(1) : Math.round(sec)} s`;
  const total = Math.round(sec);
  const days = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const parts: string[] = [];
  if (days) parts.push(`${days} d`);
  if (h) parts.push(`${h} h`);
  if (m) parts.push(`${m} min`);
  if (s && !days) parts.push(`${s} s`);
  return parts.join(" ");
}
