import cpusRaw from "@/data/cpus.json";
import blenderCpuRaw from "@/data/blender-cpu.json";
import blenderGpuRaw from "@/data/blender-gpu.json";
import type { Gpu } from "./gpuData";

/**
 * CPU reference data (Wikipedia tables, CC BY-SA 4.0) and Blender Open Data
 * medians (CC0), plus the pure helpers that turn two chips into a comparison.
 * No GPU database import here on purpose: callers pass Gpu objects in, so the
 * client compare tool doesn't pull the games data along.
 */

export interface Cpu {
  slug: string;
  name: string;
  fullName: string;
  vendor: "Intel" | "AMD" | "Apple" | "Qualcomm";
  family: string;
  generation: string | null;
  /** "soc" = Apple M-series: the source doesn't split them by device type. */
  segment: "desktop" | "laptop" | "soc";
  launch: string | null;
  launchText: string | null;
  year: number | null;
  cores: number | null;
  threads: number | null;
  pCores: number | null;
  eCores: number | null;
  coreConfig: string | null;
  baseGhz: number | null;
  maxGhz: number | null;
  l3MB: number | null;
  tdpW: number | null;
  tdpRangeW: [number, number] | null;
  turboPowerW: number | null;
  socket: string | null;
  process: string | null;
  architecture: string | null;
  codename: string | null;
  igpu: string | null;
  hasIgpu: boolean | null;
  msrpUsd: number | null;
  sourceUrl: string;
  processSourceUrl: string | null;
  aliases: string[];
}

export const CPUS = cpusRaw as unknown as Cpu[];
const BY_SLUG = new Map(CPUS.map((c) => [c.slug, c]));

export function cpuBySlug(slug: string | null | undefined) {
  return slug ? BY_SLUG.get(slug) : undefined;
}

export const CPU_VENDOR_ORDER: Cpu["vendor"][] = ["Intel", "AMD", "Apple", "Qualcomm"];

export const CPU_SOURCE = {
  licence: "CC BY-SA 4.0",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  fetched: "2026-12-06",
};

// ---------------------------------------------------------------- formatting

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function fmtIsoDate(iso: string | null) {
  if (!iso) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${MONTHS[+m[2] - 1]} ${+m[3]}, ${m[1]}` : iso;
}

export function launchLabel(c: { launch: string | null; launchText: string | null; year: number | null }) {
  return fmtIsoDate(c.launch) ?? c.launchText ?? (c.year ? String(c.year) : null);
}

export function ghz(v: number | null) {
  return v == null ? null : `${Number.isInteger(v) ? v.toFixed(1) : v} GHz`;
}

/** "6 / 12" for tables. */
export function coresThreads(c: Cpu) {
  if (c.cores == null) return null;
  return c.threads != null ? `${c.cores} / ${c.threads}` : `${c.cores} / —`;
}

export function segmentLabel(c: Cpu) {
  return c.segment === "desktop" ? "Desktop" : c.segment === "laptop" ? "Laptop" : "Mac / iPad chip";
}

/** Power as the source states it: one figure, or the range device makers can configure. */
export function powerLabel(c: Cpu) {
  if (c.tdpW != null) return `${c.tdpW} W`;
  if (c.tdpRangeW) return `${c.tdpRangeW[0]}–${c.tdpRangeW[1]} W`;
  return null;
}

function coreSplit(c: Cpu) {
  if (!c.coreConfig) return null;
  // Intel rows read "8P + 16E"; Apple rows already spell the core types out.
  return c.coreConfig.replace(/(\d+)P\b/, "$1 performance").replace(/(\d+)LP-E\b/, "$1 low-power efficiency").replace(/(\d+)E\b/, "$1 efficiency");
}

/** " (Intel UHD 770)", or ", listed as Apple GPU (8/10-core)," when the name already has brackets. */
function igpuNote(c: Cpu) {
  if (!c.igpu) return "";
  return c.igpu.includes("(") ? `, listed as ${c.igpu},` : ` (${c.igpu})`;
}

function plural(n: number, word: string) {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

// ---------------------------------------------------------------- Blender Open Data

export interface BlenderScore { version: string; median: number; n: number; backend?: string }
type BlenderFile = { versions: string[]; snapshot: string; scores: Record<string, Record<string, { median: number; n: number } | string>> };

const B_CPU = blenderCpuRaw as unknown as BlenderFile;
const B_GPU = blenderGpuRaw as unknown as BlenderFile;

export const BLENDER_INFO = {
  url: "https://opendata.blender.org/",
  licenceUrl: "https://opendata.blender.org/download/",
  versions: B_CPU.versions,
  snapshotDate: /(\d{4}-\d{2}-\d{2})/.exec(B_CPU.snapshot)?.[1] ?? CPU_SOURCE.fetched,
};

/** With fewer runs than this a median is not a firm result, so it is not shown or used anywhere. */
export const MIN_BLENDER_RUNS = 5;

function pick(file: BlenderFile, slug: string, version?: string, minRuns = MIN_BLENDER_RUNS): BlenderScore | null {
  const e = file.scores[slug];
  if (!e) return null;
  for (const v of version ? [version] : file.versions) {
    const s = e[v];
    if (s && typeof s !== "string" && s.n >= minRuns) return { version: v, median: s.median, n: s.n, backend: typeof e.backend === "string" ? e.backend : undefined };
  }
  return null;
}

export function blenderCpu(slug: string, version?: string, minRuns?: number) {
  return pick(B_CPU, slug, version, minRuns);
}
export function blenderGpu(slug: string, version?: string) {
  return pick(B_GPU, slug, version);
}

/** Scores for both sides from the same Blender version (versions are never mixed). */
export function blenderPair(kind: "cpu" | "gpu", a: string, b: string): { version: string; a: BlenderScore; b: BlenderScore } | null {
  const file = kind === "cpu" ? B_CPU : B_GPU;
  for (const v of file.versions) {
    const sa = pick(file, a, v);
    const sb = pick(file, b, v);
    if (sa && sb) return { version: v, a: sa, b: sb };
  }
  return null;
}

/** Where a CPU's median sits among the CPUs in this database scored on the same Blender version. */
export function blenderCpuStanding(slug: string) {
  const s = blenderCpu(slug);
  if (!s) return null;
  const all = CPUS.map((c) => blenderCpu(c.slug, s.version)).filter((x): x is BlenderScore => !!x);
  return { score: s, total: all.length, below: all.filter((x) => x.median < s.median).length, top: Math.max(...all.map((x) => x.median)) };
}

// ---------------------------------------------------------------- CPU page text

export function cpuSummary(c: Cpu): string[] {
  const out: string[] = [];
  const kind = c.segment === "soc" ? "system-on-chip" : `${c.segment} processor`;
  const gen = c.generation ? ` from the ${/Core$/.test(c.generation) ? c.generation + " family" : c.generation}` : "";
  out.push(`The ${c.fullName} is a ${kind}${gen}${c.year ? `, launched in ${c.year}` : ""}.`);
  if (c.cores != null) {
    const split = coreSplit(c);
    const threads = c.threads != null ? (c.threads === c.cores ? `${plural(c.threads, "thread")} (one per core)` : plural(c.threads, "thread")) : null;
    out.push(
      `It has ${plural(c.cores, "core")}${split ? ` (${split})` : ""}${threads ? ` and ${threads}` : ""}.${threads ? "" : " The source doesn't list a thread count."}`,
    );
  }
  if (c.baseGhz != null && c.maxGhz != null) out.push(`${c.pCores != null ? "Its performance cores have" : "It has"} a base clock of ${ghz(c.baseGhz)} and can boost up to ${ghz(c.maxGhz)}.`);
  else if (c.baseGhz != null) out.push(`It runs at ${ghz(c.baseGhz)}; the source lists no turbo or boost clock.`);
  else if (c.maxGhz != null) out.push(`Its fastest cores run at up to ${ghz(c.maxGhz)}.`);
  const bits: string[] = [];
  if (c.l3MB != null) bits.push(`${c.l3MB} MB of L3 cache`);
  if (c.tdpW != null) bits.push(c.turboPowerW ? `a base power of ${c.tdpW} W, rising to ${c.turboPowerW} W at maximum turbo` : `a ${c.tdpW} W TDP`);
  else if (c.tdpRangeW) bits.push(`a TDP that can be set between ${c.tdpRangeW[0]} and ${c.tdpRangeW[1]} W, depending on the device`);
  if (bits.length) out.push(`It has ${bits.join(" and ")}.`);
  const plat: string[] = [];
  if (c.socket) plat.push(c.segment === "desktop" ? `fits socket ${c.socket}` : `uses the ${c.socket} package`);
  if (c.process) plat.push(`is made on ${c.process}`);
  if (plat.length) out.push(`It ${plat.join(" and ")}.`);
  if (c.hasIgpu === true) out.push(`It includes integrated graphics${igpuNote(c).replace(/,$/, "")}, so it can drive a display without a separate graphics card.`);
  else if (c.hasIgpu === false) out.push(`It has no integrated graphics, so a PC built around it needs a separate graphics card.`);
  if (c.msrpUsd != null) out.push(`Its launch price was $${c.msrpUsd}.`);
  return out;
}

export function cpuTitleBits(c: Cpu) {
  return [
    c.cores != null ? plural(c.cores, "Core") : null,
    c.threads != null ? plural(c.threads, "Thread") : null,
    c.maxGhz != null ? ghz(c.maxGhz) : null,
    c.segment === "desktop" ? c.socket : null,
  ].filter((x): x is string => !!x);
}

export function cpuFaqs(c: Cpu): { q: string; a: string }[] {
  const f: { q: string; a: string }[] = [];
  const n = c.name;
  if (c.cores != null) {
    const split = coreSplit(c);
    f.push({
      q: `How many cores and threads does the ${n} have?`,
      a: `The ${n} has ${plural(c.cores, "core")}${split ? ` (${split})` : ""}${c.threads != null ? ` and ${plural(c.threads, "thread")}` : ". The source table doesn't list its thread count"}.`,
    });
  }
  if (c.socket && c.segment === "desktop") f.push({ q: `What socket does the ${n} use?`, a: `The ${n} uses socket ${c.socket}. You need a motherboard with that socket and a BIOS version that supports this chip.` });
  if (c.hasIgpu != null)
    f.push({
      q: `Does the ${n} have integrated graphics?`,
      a: c.hasIgpu
        ? `Yes. The ${n} has integrated graphics${igpuNote(c).replace(/,$/, "")}, enough to run a display without a separate graphics card.`
        : `No. The ${n} has no integrated graphics, so you need a separate graphics card to get a picture.`,
    });
  if (c.maxGhz != null)
    f.push({
      q: `What is the clock speed of the ${n}?`,
      a: c.baseGhz != null ? `The ${n} has a base clock of ${ghz(c.baseGhz)} and a maximum boost clock of ${ghz(c.maxGhz)}${c.pCores != null ? " on its performance cores" : ""}.` : `The fastest cores of the ${n} run at up to ${ghz(c.maxGhz)}.`,
    });
  if (powerLabel(c))
    f.push({
      q: `How much power does the ${n} use?`,
      a:
        c.tdpW != null
          ? `Its rated ${c.turboPowerW ? "base power" : "TDP"} is ${c.tdpW} W${c.turboPowerW ? `, with a maximum turbo power of ${c.turboPowerW} W` : ""}. That figure is a cooling and power-delivery guideline, and real draw under load can be higher.`
          : `Its TDP is configurable between ${c.tdpRangeW![0]} and ${c.tdpRangeW![1]} W, and each laptop maker picks a setting, so the same chip can behave differently in different laptops.`,
    });
  const when = launchLabel(c);
  if (when) f.push({ q: `When was the ${n} released?`, a: `The ${n} is listed with a launch date of ${when}${c.msrpUsd != null ? ` and a launch price of $${c.msrpUsd}` : ""}.` });
  return f;
}

export function similarCpus(c: Cpu, n = 8) {
  const sameGen = CPUS.filter((x) => x.slug !== c.slug && x.generation === c.generation && x.segment === c.segment).sort(
    (a, b) => Math.abs((a.cores ?? 0) - (c.cores ?? 0)) - Math.abs((b.cores ?? 0) - (c.cores ?? 0)) || (b.maxGhz ?? 0) - (a.maxGhz ?? 0) || a.name.localeCompare(b.name),
  );
  const near = CPUS.filter(
    (x) => x.slug !== c.slug && x.generation !== c.generation && x.segment === c.segment && x.cores != null && c.cores != null && Math.abs(x.cores - c.cores) <= 2 && Math.abs((x.year ?? 0) - (c.year ?? 0)) <= 2,
  ).sort((a, b) => Math.abs((a.cores ?? 0) - (c.cores ?? 0)) - Math.abs((b.cores ?? 0) - (c.cores ?? 0)) || Math.abs((a.year ?? 0) - (c.year ?? 0)) - Math.abs((b.year ?? 0) - (c.year ?? 0)));
  return { sameGen: sameGen.slice(0, 10), near: near.slice(0, n) };
}

// ---------------------------------------------------------------- comparisons

export interface CompareRow {
  label: string;
  a: string | null;
  b: string | null;
  /** Set only when "more" is plainly more (cores, cache, memory, a measured score). Never for clocks, power or price. */
  more: "a" | "b" | null;
  note?: string;
}

function hi(a: number | null | undefined, b: number | null | undefined): "a" | "b" | null {
  if (a == null || b == null || a === b) return null;
  return a > b ? "a" : "b";
}

export function cpuCompareRows(a: Cpu, b: Cpu): CompareRow[] {
  const bl = blenderPair("cpu", a.slug, b.slug);
  const rows: CompareRow[] = [
    { label: "Type", a: segmentLabel(a), b: segmentLabel(b), more: null },
    { label: "Family", a: a.generation, b: b.generation, more: null },
    { label: "Launched", a: launchLabel(a), b: launchLabel(b), more: null },
    { label: "Cores", a: a.cores != null ? String(a.cores) : null, b: b.cores != null ? String(b.cores) : null, more: hi(a.cores, b.cores) },
    { label: "Core types", a: a.coreConfig ?? (a.cores != null ? "One core type" : null), b: b.coreConfig ?? (b.cores != null ? "One core type" : null), more: null },
    { label: "Threads", a: a.threads != null ? String(a.threads) : null, b: b.threads != null ? String(b.threads) : null, more: hi(a.threads, b.threads) },
    { label: "Base clock", a: ghz(a.baseGhz), b: ghz(b.baseGhz), more: null },
    { label: "Max boost clock", a: ghz(a.maxGhz), b: ghz(b.maxGhz), more: null },
    { label: "L3 cache", a: a.l3MB != null ? `${a.l3MB} MB` : null, b: b.l3MB != null ? `${b.l3MB} MB` : null, more: hi(a.l3MB, b.l3MB) },
    { label: "TDP / base power", a: powerLabel(a), b: powerLabel(b), more: null },
    { label: "Max turbo power", a: a.turboPowerW != null ? `${a.turboPowerW} W` : null, b: b.turboPowerW != null ? `${b.turboPowerW} W` : null, more: null },
    { label: "Socket / package", a: a.socket, b: b.socket, more: null },
    { label: "Process", a: a.process, b: b.process, more: null },
    { label: "Integrated graphics", a: a.hasIgpu === false ? "None" : a.igpu, b: b.hasIgpu === false ? "None" : b.igpu, more: null },
    { label: "Launch price", a: a.msrpUsd != null ? `$${a.msrpUsd}` : null, b: b.msrpUsd != null ? `$${b.msrpUsd}` : null, more: null },
  ];
  if (bl)
    rows.push({
      label: `Blender ${bl.version} median`,
      a: `${bl.a.median} (${bl.a.n} runs)`,
      b: `${bl.b.median} (${bl.b.n} runs)`,
      more: hi(bl.a.median, bl.b.median),
      note: "Cycles CPU render samples per minute, Blender Open Data",
    });
  return rows.filter((r) => r.a != null || r.b != null);
}

function tf(g: Gpu) {
  return g.fp32Gflops ? `${(g.fp32Gflops / 1000).toFixed(g.fp32Gflops >= 10000 ? 1 : 2)} TFLOPS` : null;
}

export function gpuCompareRows(a: Gpu, b: Gpu): CompareRow[] {
  const bl = blenderPair("gpu", a.slug, b.slug);
  const rows: CompareRow[] = [
    { label: "Manufacturer", a: a.vendor, b: b.vendor, more: null },
    { label: "Launched", a: fmtIsoDate(a.launch), b: fmtIsoDate(b.launch), more: null },
    { label: "Architecture", a: a.architecture, b: b.architecture, more: null },
    { label: "GPU chip", a: a.codename, b: b.codename, more: null },
    { label: "Video memory", a: a.memoryGB != null ? `${a.memoryGB} GB` : null, b: b.memoryGB != null ? `${b.memoryGB} GB` : null, more: hi(a.memoryGB, b.memoryGB) },
    { label: "Memory type", a: a.memoryType, b: b.memoryType, more: null },
    { label: "Memory bus", a: a.busWidth ? `${a.busWidth}-bit` : null, b: b.busWidth ? `${b.busWidth}-bit` : null, more: null },
    { label: "Memory bandwidth", a: a.bandwidthGBs ? `${a.bandwidthGBs} GB/s` : null, b: b.bandwidthGBs ? `${b.bandwidthGBs} GB/s` : null, more: hi(a.bandwidthGBs, b.bandwidthGBs) },
    {
      label: "FP32 compute (boost)",
      a: tf(a),
      b: tf(b),
      more: a.architecture === b.architecture ? hi(a.fp32Gflops, b.fp32Gflops) : null,
      note: a.architecture === b.architecture ? undefined : "Different architectures: FP32 isn't directly comparable",
    },
    { label: "Board power / TDP", a: a.tdpW ? `${a.tdpW} W` : null, b: b.tdpW ? `${b.tdpW} W` : null, more: null },
    { label: "Launch price", a: a.msrpUsd ? `$${a.msrpUsd}` : null, b: b.msrpUsd ? `$${b.msrpUsd}` : null, more: null },
  ];
  if (bl)
    rows.push({
      label: `Blender ${bl.version} median`,
      a: `${bl.a.median} (${bl.a.n} runs, ${bl.a.backend})`,
      b: `${bl.b.median} (${bl.b.n} runs, ${bl.b.backend})`,
      more: hi(bl.a.median, bl.b.median),
      note: "Cycles GPU render samples per minute, Blender Open Data",
    });
  return rows.filter((r) => r.a != null || r.b != null);
}

function monthsApart(a: string | null, b: string | null) {
  if (!a || !b) return null;
  const [ya, ma] = a.split("-").map(Number);
  const [yb, mb] = b.split("-").map(Number);
  return (ya - yb) * 12 + (ma - mb);
}

function gap(months: number) {
  const m = Math.abs(months);
  if (m < 1) return "the same month";
  if (m < 18) return `about ${plural(m, "month")}`;
  const y = Math.round(m / 12);
  return `about ${plural(y, "year")}`;
}

/** Two speeds this close (4%) are called the same everywhere: the figures are not exact enough to rank them. */
export function sameSpeed(a: number, b: number) {
  return Math.max(a, b) / Math.min(a, b) <= 1.04;
}

/** How much faster the first of two speeds is: "about 30% faster than", "about 2.1 times as fast as". Same words as the game pages. */
function faster(hiV: number, loV: number) {
  const r = hiV / loV;
  return r < 1.9 ? `about ${Math.round((r - 1) * 100)}% faster than` : `about ${r < 10 ? r.toFixed(1).replace(/\.0$/, "") : Math.round(r)} times as fast as`;
}

/** Plain-English differences between two CPUs. Every sentence comes from a field in the data. */
export function cpuCompareSummary(a: Cpu, b: Cpu): string[] {
  const out: string[] = [];
  const A = a.name;
  const B = b.name;
  if (a.cores != null && b.cores != null) {
    const th = a.threads != null && b.threads != null;
    if (a.cores === b.cores && (!th || a.threads === b.threads)) out.push(`Both have ${plural(a.cores, "core")}${th ? ` and ${plural(a.threads!, "thread")}` : ""}.`);
    else out.push(`The ${A} has ${plural(a.cores, "core")}${a.threads != null ? ` and ${plural(a.threads, "thread")}` : ""}; the ${B} has ${plural(b.cores, "core")}${b.threads != null ? ` and ${plural(b.threads, "thread")}` : ""}.`);
    const sa = coreSplit(a);
    const sb = coreSplit(b);
    if (sa && !sb) out.push(`The ${A} mixes core types (${sa}), while every core in the ${B} is the same kind, so core counts alone don't tell you how the two compare.`);
    else if (!sa && sb) out.push(`The ${B} mixes core types (${sb}), while every core in the ${A} is the same kind, so core counts alone don't tell you how the two compare.`);
    else if (sa && sb && sa !== sb) out.push(`Both mix core types: ${sa} in the ${A}, ${sb} in the ${B}.`);
  }
  if (a.maxGhz != null && b.maxGhz != null) {
    const same = a.vendor === b.vendor && a.generation === b.generation;
    out.push(
      a.maxGhz === b.maxGhz
        ? `Both top out at ${ghz(a.maxGhz)}.`
        : `Maximum clock is ${ghz(a.maxGhz)} on the ${A} and ${ghz(b.maxGhz)} on the ${B}.${same ? "" : " Clock speed only compares directly between chips of the same design, so treat that as a spec, not a speed ranking."}`,
    );
  }
  if (a.l3MB != null && b.l3MB != null && a.l3MB !== b.l3MB) {
    const [big, small] = a.l3MB > b.l3MB ? [a, b] : [b, a];
    out.push(`The ${big.name} has more L3 cache: ${big.l3MB} MB against ${small.l3MB} MB.`);
  }
  const pa = powerLabel(a);
  const pb = powerLabel(b);
  if (pa && pb) {
    const extra = (c: Cpu) => (c.turboPowerW ? ` (up to ${c.turboPowerW} W at maximum turbo)` : "");
    out.push(pa === pb && a.turboPowerW === b.turboPowerW ? `Both are rated at ${pa}${extra(a)}.` : `Rated power is ${pa}${extra(a)} for the ${A} and ${pb}${extra(b)} for the ${B}. Plan cooling around the higher figures.`);
  }
  if (a.socket && b.socket && a.segment === "desktop" && b.segment === "desktop") {
    out.push(
      a.socket === b.socket
        ? `Both fit socket ${a.socket}, so they can share a motherboard as long as the board's BIOS supports the chip you pick.`
        : `They use different sockets (${a.socket} and ${b.socket}), so moving from one to the other means a different motherboard.`,
    );
  }
  if (a.hasIgpu != null && b.hasIgpu != null) {
    if (a.hasIgpu && b.hasIgpu) out.push(`Both include integrated graphics${a.igpu && b.igpu ? `: ${a.igpu} in the ${A}, ${b.igpu} in the ${B}` : ""}.`);
    else if (!a.hasIgpu && !b.hasIgpu) out.push(`Neither has integrated graphics, so both need a separate graphics card.`);
    else {
      const [w, wo] = a.hasIgpu ? [a, b] : [b, a];
      out.push(`The ${w.name} has integrated graphics${igpuNote(w).replace(/,$/, "")}; the ${wo.name} doesn't and needs a separate graphics card.`);
    }
  }
  const m = monthsApart(a.launch, b.launch);
  if (m != null) {
    out.push(m === 0 ? `Both launched in ${MONTHS[+a.launch!.slice(5, 7) - 1]} ${a.year}.` : `The ${m > 0 ? A : B} is the newer chip, launched ${gap(m)} after the ${m > 0 ? B : A} (${fmtIsoDate(m > 0 ? a.launch : b.launch)} against ${fmtIsoDate(m > 0 ? b.launch : a.launch)}).`);
  } else if (a.year && b.year) {
    out.push(a.year === b.year ? `Both date from ${a.year}.` : `The ${a.year > b.year ? A : B} is newer (${Math.max(a.year, b.year)} against ${Math.min(a.year, b.year)}).`);
  }
  if (a.msrpUsd != null && b.msrpUsd != null) out.push(a.msrpUsd === b.msrpUsd ? `Both launched at $${a.msrpUsd}.` : `Launch prices were $${a.msrpUsd} for the ${A} and $${b.msrpUsd} for the ${B}; street prices today will differ.`);
  const bl = blenderPair("cpu", a.slug, b.slug);
  if (bl) {
    const [w, l, ws, ls] = bl.a.median >= bl.b.median ? [A, B, bl.a, bl.b] : [B, A, bl.b, bl.a];
    out.push(
      `In Blender ${bl.version}, a 3D rendering test, the median score is ${ws.median} for the ${w} (${ws.n} runs) and ${ls.median} for the ${l} (${ls.n} runs). ${sameSpeed(ws.median, ls.median) ? "At rendering they are about equally fast" : `At rendering the ${w} is ${faster(ws.median, ls.median)} the ${l}`}. That uses all cores and says little about games.`,
    );
  }
  return out;
}

export function gpuCompareSummary(a: Gpu, b: Gpu): string[] {
  const out: string[] = [];
  const A = a.name;
  const B = b.name;
  if (a.memoryGB != null && b.memoryGB != null) {
    out.push(
      a.memoryGB === b.memoryGB
        ? `Both have ${a.memoryGB} GB of video memory.`
        : `The ${a.memoryGB > b.memoryGB ? A : B} has more video memory: ${Math.max(a.memoryGB, b.memoryGB)} GB against ${Math.min(a.memoryGB, b.memoryGB)} GB. That matters most for high-resolution textures and for 3D or AI work that has to fit in memory.`,
    );
  }
  if (a.bandwidthGBs && b.bandwidthGBs && a.bandwidthGBs !== b.bandwidthGBs) {
    const [w, l] = a.bandwidthGBs > b.bandwidthGBs ? [a, b] : [b, a];
    out.push(`Memory bandwidth is ${w.bandwidthGBs} GB/s on the ${w.name} and ${l.bandwidthGBs} GB/s on the ${l.name}.`);
  }
  if (a.perf && b.perf) {
    const [w, l] = a.perf >= b.perf ? [a, b] : [b, a];
    out.push(`${sameSpeed(w.perf!, l.perf!) ? "By our estimate the two are about equally fast in games" : `By our estimate the ${w.name} is ${faster(w.perf!, l.perf!)} the ${l.name} in games`}. The estimate uses Tom's Hardware's 1080p test results, and the specs for cards they did not test.`);
    if (tf(a) && tf(b) && a.architecture !== b.architecture) out.push(`Peak compute is ${tf(a)} for the ${A} and ${tf(b)} for the ${B}. The two designs turn that into frames differently, so it does not show which card is faster.`);
  }
  if (a.tdpW && b.tdpW) out.push(a.tdpW === b.tdpW ? `Both are rated at ${a.tdpW} W.` : `Rated board power is ${a.tdpW} W for the ${A} and ${b.tdpW} W for the ${B}, which affects the power supply and cooling you need.`);
  const m = monthsApart(a.launch, b.launch);
  if (m != null && a.launch && b.launch) {
    out.push(m === 0 ? `Both launched in ${MONTHS[+a.launch.slice(5, 7) - 1]} ${a.launch.slice(0, 4)}.` : `The ${m > 0 ? A : B} is newer, launched ${gap(m)} after the ${m > 0 ? B : A} (${fmtIsoDate(m > 0 ? a.launch : b.launch)} against ${fmtIsoDate(m > 0 ? b.launch : a.launch)}).`);
  }
  if (a.architecture && b.architecture && a.architecture !== b.architecture && a.vendor === b.vendor) out.push(`They come from different ${a.vendor} generations: ${a.architecture} and ${b.architecture}.`);
  if (a.msrpUsd && b.msrpUsd) out.push(a.msrpUsd === b.msrpUsd ? `Both launched at $${a.msrpUsd}.` : `Launch prices were $${a.msrpUsd} for the ${A} and $${b.msrpUsd} for the ${B}; street prices today will differ.`);
  const bl = blenderPair("gpu", a.slug, b.slug);
  if (bl) {
    const [w, l, ws, ls] = bl.a.median >= bl.b.median ? [A, B, bl.a, bl.b] : [B, A, bl.b, bl.a];
    out.push(
      `In Blender ${bl.version}, a 3D rendering test, the median score is ${ws.median} for the ${w} (${ws.n} runs, ${ws.backend}) and ${ls.median} for the ${l} (${ls.n} runs, ${ls.backend}). ${sameSpeed(ws.median, ls.median) ? "At rendering they are about equally fast" : `At rendering the ${w} is ${faster(ws.median, ls.median)} the ${l}`}. That is not a gaming result.`,
    );
  }
  return out;
}

// ---------------------------------------------------------------- curated pair pages

export interface Pair { a: string; b: string; slug: string }

function pairs(list: [string, string][]): Pair[] {
  return list.map(([a, b]) => ({ a, b, slug: `${a}-vs-${b}` }));
}

/** Common matchups only: same segment, neighbouring generation or direct rival. Max 40. */
const CPU_PAIR_LIST: [string, string][] = [
  ["ryzen-5-5600x", "core-i5-12400f"],
  ["ryzen-7-7800x3d", "core-i7-14700k"],
  ["ryzen-7-9800x3d", "core-ultra-9-285k"],
  ["ryzen-7-9800x3d", "ryzen-7-7800x3d"],
  ["ryzen-5-7600x", "core-i5-13600k"],
  ["ryzen-5-7600", "core-i5-13400f"],
  ["ryzen-7-7700x", "core-i7-13700k"],
  ["ryzen-9-7950x", "core-i9-13900k"],
  ["ryzen-9-9950x", "core-ultra-9-285k"],
  ["ryzen-5-9600x", "core-ultra-5-245k"],
  ["ryzen-7-9700x", "core-ultra-7-265k"],
  ["ryzen-5-5600", "ryzen-5-5600x"],
  ["ryzen-5-5600x", "ryzen-5-3600"],
  ["ryzen-7-5800x3d", "ryzen-7-5800x"],
  ["ryzen-7-7800x3d", "ryzen-7-5800x3d"],
  ["ryzen-7-5700x3d", "ryzen-7-5800x3d"],
  ["ryzen-5-7600", "ryzen-5-5600"],
  ["ryzen-5-7500f", "core-i5-12400f"],
  ["core-i5-13400f", "core-i5-12400f"],
  ["core-i5-14400f", "core-i5-13400f"],
  ["core-i5-14600k", "core-i5-13600k"],
  ["core-i7-14700k", "core-i7-13700k"],
  ["core-i9-14900k", "core-i9-13900k"],
  ["core-i5-12600k", "ryzen-5-5600x"],
  ["core-i7-12700k", "ryzen-7-5800x3d"],
  ["core-i9-14900k", "ryzen-9-7950x3d"],
  ["core-i5-14600k", "ryzen-5-9600x"],
  ["core-ultra-7-265k", "core-i7-14700k"],
  ["core-ultra-9-285k", "core-i9-14900k"],
  ["ryzen-9-9950x3d", "ryzen-9-7950x3d"],
  ["core-i5-10400f", "ryzen-5-3600"],
  ["core-i7-9700k", "ryzen-7-3700x"],
  ["ryzen-7-8700g", "ryzen-5-8600g"],
  ["core-i7-13700h", "ryzen-7-7840hs"],
  ["core-i7-12700h", "ryzen-7-6800h"],
  ["core-ultra-7-155h", "ryzen-7-8845hs"],
  ["core-i9-13900hx", "ryzen-9-7945hx"],
  ["core-ultra-7-258v", "ryzen-ai-9-hx-370"],
  ["apple-m3", "apple-m2"],
  ["apple-m4-10-core", "apple-m3"],
];

/** Max 30. Slugs are checked against the GPU database where the pages are generated. */
const GPU_PAIR_LIST: [string, string][] = [
  ["geforce-rtx-3060", "radeon-rx-6600"],
  ["geforce-rtx-4060", "radeon-rx-7600"],
  ["geforce-rtx-4060", "geforce-rtx-3060"],
  ["geforce-rtx-4060-ti", "geforce-rtx-3060-ti"],
  ["geforce-rtx-4070", "geforce-rtx-3070"],
  ["geforce-rtx-4070", "radeon-rx-7800-xt"],
  ["geforce-rtx-4070-super", "geforce-rtx-4070"],
  ["geforce-rtx-4070-super", "radeon-rx-7900-gre"],
  ["geforce-rtx-4070-ti-super", "radeon-rx-7900-xt"],
  ["geforce-rtx-4080-super", "radeon-rx-7900-xtx"],
  ["geforce-rtx-4090", "geforce-rtx-4080"],
  ["geforce-rtx-4090", "radeon-rx-7900-xtx"],
  ["geforce-rtx-5060", "geforce-rtx-4060"],
  ["geforce-rtx-5060-ti", "geforce-rtx-4060-ti-16gb"],
  ["geforce-rtx-5070", "geforce-rtx-4070-super"],
  ["geforce-rtx-5070-ti", "geforce-rtx-4070-ti-super"],
  ["geforce-rtx-5080", "geforce-rtx-4080-super"],
  ["geforce-rtx-5090", "geforce-rtx-4090"],
  ["geforce-rtx-3060-ti", "radeon-rx-6700-xt"],
  ["geforce-rtx-3070", "radeon-rx-6800"],
  ["geforce-rtx-3080", "radeon-rx-6800-xt"],
  ["geforce-rtx-3060", "geforce-rtx-2060"],
  ["geforce-rtx-3050", "radeon-rx-6600"],
  ["geforce-gtx-1660-super", "geforce-rtx-2060"],
  ["geforce-gtx-1060", "radeon-rx-580"],
  ["radeon-rx-7600", "radeon-rx-6600"],
  ["radeon-rx-7800-xt", "radeon-rx-6800-xt"],
  ["arc-b580", "geforce-rtx-4060"],
  ["arc-a750", "geforce-rtx-3060"],
  ["arc-a770", "radeon-rx-6700-xt"],
];

/** A pair page needs enough rows where both sides have a value; thinner pairs are dropped. */
export const MIN_PAIR_ROWS = 6;

function solid(rows: CompareRow[]) {
  return rows.filter((r) => r.a != null && r.b != null).length >= MIN_PAIR_ROWS;
}

export const CPU_PAIRS: Pair[] = pairs(CPU_PAIR_LIST).filter((p) => {
  const a = cpuBySlug(p.a);
  const b = cpuBySlug(p.b);
  return !!a && !!b && solid(cpuCompareRows(a, b));
});

/** GPU pairs as listed; `gpuPairs(GPUS)` drops any whose cards aren't in the database or are too thin. */
export const GPU_PAIR_CANDIDATES: Pair[] = pairs(GPU_PAIR_LIST);

export function gpuPairs(gpus: Gpu[]): Pair[] {
  const by = new Map(gpus.map((g) => [g.slug, g]));
  return GPU_PAIR_CANDIDATES.filter((p) => {
    const a = by.get(p.a);
    const b = by.get(p.b);
    return !!a && !!b && solid(gpuCompareRows(a, b));
  });
}

/** Path of the curated page for two slugs (either order), or the interactive tool with both preselected. */
export function comparePath(kind: "cpu" | "gpu", a: string, b: string, curated: Pair[]) {
  const hit = curated.find((p) => (p.a === a && p.b === b) || (p.a === b && p.b === a));
  return hit ? `/compare/${kind}/${hit.slug}/` : `/compare/#t=${kind}&a=${a}&b=${b}`;
}

/** Rival / neighbour suggestions for a CPU page: curated matchups first, then close chips in the same segment. */
export function compareSuggestions(c: Cpu, n = 6): Cpu[] {
  const curated = CPU_PAIRS.filter((p) => p.a === c.slug || p.b === c.slug).map((p) => cpuBySlug(p.a === c.slug ? p.b : p.a)!);
  const { near, sameGen } = similarCpus(c, 12);
  const rivals = near.filter((x) => x.vendor !== c.vendor);
  const seen = new Set<string>([c.slug]);
  return [...curated, ...rivals, ...sameGen, ...near].filter((x) => (seen.has(x.slug) ? false : (seen.add(x.slug), true))).slice(0, n);
}

// ---------------------------------------------------------------- page metadata

/** Add optional sentences, in order, while the text stays within `max`; stop once it reaches `min`. */
function fit(base: string, tails: string[], min = 140, max = 160) {
  let s = base;
  for (const t of tails) {
    if (s.length >= min) break;
    if (s.length + t.length <= max) s += t;
  }
  return s;
}

function listWithin(head: string, parts: string[], max: number) {
  const p = [...parts];
  while (p.length > 1 && `${head}${p.join(", ")}.`.length > max) p.pop();
  return `${head}${p.join(", ")}.`;
}

export function cpuMetaTitle(c: Cpu) {
  let t = `${c.fullName} Specs`;
  const bits = cpuTitleBits(c);
  for (let i = 0; i < bits.length; i++) {
    const next = `${c.fullName} Specs: ${bits.slice(0, i + 1).join(", ")}`;
    if (next.length > 60) break;
    t = next;
  }
  return t;
}

export function cpuMetaDescription(c: Cpu) {
  const parts = [
    c.cores != null ? plural(c.cores, "core") : null,
    c.threads != null ? plural(c.threads, "thread") : null,
    c.maxGhz != null ? `up to ${ghz(c.maxGhz)}` : c.baseGhz != null ? ghz(c.baseGhz) : null,
    c.l3MB != null ? `${c.l3MB} MB L3 cache` : null,
    powerLabel(c) ? `${powerLabel(c)} TDP` : null,
    c.segment === "desktop" && c.socket ? `socket ${c.socket}` : null,
    c.process ? `${c.process.split(" (")[0]} process` : null,
  ].filter((x): x is string => !!x);
  const b = blenderCpu(c.slug);
  return fit(listWithin(`${c.fullName} specs: `, parts, 150), [
    c.year ? ` Launched in ${c.year}.` : "",
    b ? ` With a Blender benchmark median from ${plural(b.n, "run")}.` : "",
    " Plus similar chips and side-by-side comparisons.",
    " Full spec sheet and FAQ.",
    " From published data.",
  ]);
}

/** Name used on pair pages: Apple chips need the brand ("M3" alone reads oddly). */
export function pairName(c: Cpu) {
  return c.vendor === "Apple" ? c.fullName : c.name;
}

export function pairMetaTitle(aName: string, bName: string) {
  const base = `${aName} vs ${bName}`;
  return `${base}: Specs Compared`.length <= 60 ? `${base}: Specs Compared` : `${base} Specs`.length <= 60 ? `${base} Specs` : base;
}

export function cpuPairMetaDescription(a: Cpu, b: Cpu) {
  const both = <T,>(x: T | null, y: T | null) => x != null && y != null;
  const pa = powerLabel(a);
  const pb = powerLabel(b);
  const parts = [
    both(a.cores, b.cores) ? `${a.cores} vs ${b.cores} cores` : null,
    both(a.threads, b.threads) ? `${a.threads} vs ${b.threads} threads` : null,
    both(a.maxGhz, b.maxGhz) ? `${a.maxGhz} vs ${b.maxGhz} GHz max clock` : null,
    pa && pb ? `${pa} vs ${pb} rated power` : null,
    both(a.l3MB, b.l3MB) ? `${a.l3MB} vs ${b.l3MB} MB L3 cache` : null,
  ].filter((x): x is string => !!x);
  return fit(listWithin(`${pairName(a)} vs ${pairName(b)}: `, parts, 150), [
    blenderPair("cpu", a.slug, b.slug) ? " Side-by-side specs and Blender render medians." : " Side-by-side spec table from published data.",
    a.hasIgpu != null && b.hasIgpu != null ? " Core types, graphics and launch dates too." : " Core types and launch dates too.",
    a.process && b.process ? " Process nodes compared as well." : "",
    " Full spec table.",
  ]);
}

export function gpuPairMetaDescription(a: Gpu, b: Gpu) {
  const parts = [
    a.memoryGB != null && b.memoryGB != null ? `${a.memoryGB} GB vs ${b.memoryGB} GB video memory` : null,
    a.tdpW && b.tdpW ? `${a.tdpW} W vs ${b.tdpW} W board power` : null,
    a.bandwidthGBs && b.bandwidthGBs ? `${a.bandwidthGBs} vs ${b.bandwidthGBs} GB/s memory bandwidth` : null,
    a.launch && b.launch ? `${a.launch.slice(0, 4)} vs ${b.launch.slice(0, 4)} launch` : null,
  ].filter((x): x is string => !!x);
  return fit(listWithin(`${a.name} vs ${b.name}: `, parts, 150), [
    blenderPair("gpu", a.slug, b.slug) ? " Side-by-side specs and Blender render medians." : " Side-by-side spec table from published data.",
    a.msrpUsd && b.msrpUsd ? " Launch prices and architecture too." : " Architecture and memory type too.",
    a.fp32Gflops && b.fp32Gflops ? " Published compute figures as well." : "",
    " Full spec table.",
  ]);
}
