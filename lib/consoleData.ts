import consolesRaw from "@/data/consoles.json";
import { GPUS, tflops as gpuTflops, type Gpu } from "@/lib/gpuData";

export interface ConsoleSource { label: string; url: string }

export interface ConsoleCpu {
  vendor: string;
  architecture: string;
  isa: string;
  cores: number | null;
  /** null when the vendor doesn't publish a thread count. */
  threads: number | null;
  /** Peak clock in GHz, only when the vendor states one and sources agree. */
  clockGHz: number | null;
  clockText: string | null;
  notes: string | null;
}

export interface ConsoleGpu {
  vendor: string;
  description: string;
  /** GPU architecture family, spelled like `architecture` in data/gpus.json where one applies. */
  family: string | null;
  /** Who names the family: the console maker or Wikipedia. */
  familySource: string | null;
  /** Peak FP32 compute in TFLOPS, only when the vendor states it and sources agree. */
  tflops: number | null;
  tflopsSource: string | null;
  detail: string | null;
  notes: string | null;
}

export interface GameConsole {
  slug: string;
  name: string;
  shortName: string;
  maker: string;
  group: "current" | "previous";
  formFactor: string;
  models: string;
  launch: string;
  launchNote: string | null;
  cpu: ConsoleCpu;
  gpu: ConsoleGpu;
  memory: { sizeGB: number; type: string; detail: string | null; notes: string | null };
  storage: string;
  storageShort: string;
  output: { maxResolution: string | null; maxRefreshHz: number | null; text: string; short: string; notes: string | null };
  display: string | null;
  opticalDrive: string;
  opticalShort: string;
  notes: string[];
  sources: ConsoleSource[];
}

export const CONSOLES = consolesRaw as unknown as GameConsole[];

export const CONSOLE_GROUPS: { id: GameConsole["group"]; label: string }[] = [
  { id: "current", label: "Current consoles and handhelds" },
  { id: "previous", label: "Previous generation, for context" },
];

export function consoleBySlug(slug: string | null | undefined) {
  return slug ? CONSOLES.find((c) => c.slug === slug) : undefined;
}

export function consolePath(c: { slug: string }) {
  return `/consoles/${c.slug}/`;
}

export function consoleLaunchYear(c: GameConsole) {
  return c.launch.slice(0, 4);
}

export function fmtConsoleDate(d: string) {
  const dt = new Date(d + "T00:00:00Z");
  return isNaN(+dt) ? d : dt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

/** "8-core AMD Zen 2" style label, from stored fields only. */
export function cpuLabel(c: GameConsole) {
  const cores = c.cpu.cores ? `${c.cpu.cores}-core ` : "";
  return `${cores}${c.cpu.architecture}`;
}

export function cpuThreadsLabel(c: GameConsole) {
  if (c.cpu.cores == null) return null;
  return c.cpu.threads ? `${c.cpu.cores} cores / ${c.cpu.threads} threads` : `${c.cpu.cores} cores`;
}

export function memoryLabel(c: GameConsole) {
  return `${c.memory.sizeGB} GB ${c.memory.type}`;
}

export function tflopsLabel(c: GameConsole) {
  return c.gpu.tflops != null ? `${c.gpu.tflops} TFLOPS` : null;
}

/* ---------- PC equivalent ---------- */

/**
 * A desktop card counts as "comparable" when its published FP32 compute is
 * within 25% of the console's vendor-stated figure, in either direction.
 */
export const PC_MATCH_BAND = 1.25;
const MAX_CARDS = 3;

export interface PcCard {
  gpu: Gpu;
  /** Card FP32 divided by the console's stated FP32. */
  ratio: number;
}

export type PcEquivalent =
  | {
      status: "none";
      /** no-compute: no vendor-stated TFLOPS. no-family: GPU isn't one desktop generation. no-cards: no cards of that family in our database. */
      reason: "no-compute" | "no-family" | "no-cards";
    }
  | {
      /** ok: at least one same-family card within the band. out-of-range: the nearest same-family card is outside it. */
      status: "ok" | "out-of-range";
      vendor: string;
      family: string;
      consoleGflops: number;
      /** Comparable cards (status ok), or the single nearest card (status out-of-range). Nearest first. */
      cards: PcCard[];
      /** How many cards of this vendor and family the database holds. */
      poolSize: number;
    };

/**
 * Nearest desktop cards from the same vendor and the same GPU architecture
 * family, ranked by published FP32 compute against the console maker's own
 * figure. Returns "none" rather than guessing when either side of that
 * comparison is missing.
 */
export function pcEquivalent(c: GameConsole): PcEquivalent {
  if (c.gpu.tflops == null) return { status: "none", reason: "no-compute" };
  if (!c.gpu.family) return { status: "none", reason: "no-family" };
  const consoleGflops = c.gpu.tflops * 1000;
  const pool = GPUS.filter((g) => g.vendor === c.gpu.vendor && g.architecture === c.gpu.family && g.fp32Gflops)
    .map((g) => ({ gpu: g, ratio: g.fp32Gflops! / consoleGflops }))
    .sort((a, b) => Math.abs(Math.log(a.ratio)) - Math.abs(Math.log(b.ratio)));
  if (!pool.length) return { status: "none", reason: "no-cards" };
  const within = pool.filter((p) => p.ratio <= PC_MATCH_BAND && p.ratio >= 1 / PC_MATCH_BAND).slice(0, MAX_CARDS);
  const base = { vendor: c.gpu.vendor, family: c.gpu.family, consoleGflops, poolSize: pool.length };
  return within.length ? { status: "ok", ...base, cards: within } : { status: "out-of-range", ...base, cards: pool.slice(0, 1) };
}

/** Database cards from the console GPU's vendor and family, for the client comparison's caveat. */
export function sameFamilySlugs(c: GameConsole) {
  if (!c.gpu.family) return [];
  return GPUS.filter((g) => g.vendor === c.gpu.vendor && g.architecture === c.gpu.family).map((g) => g.slug);
}

function pct(ratio: number) {
  return `${Math.round(ratio * 100)}%`;
}

function cardPhrase(c: GameConsole, p: PcCard) {
  return `${p.gpu.fullName} (${gpuTflops(p.gpu)} TFLOPS, ${pct(p.ratio)} of the ${c.shortName}'s figure)`;
}

function joinList(items: string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** One plain sentence describing the PC equivalent result, used in FAQs and summaries. */
export function pcEquivalentSentence(c: GameConsole, eq: PcEquivalent = pcEquivalent(c)) {
  if (eq.status === "none") {
    if (eq.reason === "no-compute")
      return `We don't name a PC equivalent for the ${c.shortName}, because there is no agreed, vendor-published compute figure for its GPU to compare with desktop cards.`;
    if (eq.reason === "no-family")
      return `We don't name a PC equivalent for the ${c.shortName}, because its GPU doesn't belong to a single desktop GPU generation.`;
    return `We don't name a PC equivalent for the ${c.shortName}: its GPU family (${c.gpu.family}) has no desktop cards in our database to compare with.`;
  }
  if (eq.status === "out-of-range") {
    const p = eq.cards[0];
    return `No ${eq.vendor} ${eq.family} desktop card in our database is close to the ${c.shortName}'s ${c.gpu.tflops} TFLOPS. The nearest is the ${cardPhrase(c, p)}, which is too far apart to call equivalent.`;
  }
  return `By published compute alone, the closest ${eq.vendor} ${eq.family} desktop ${eq.cards.length === 1 ? "card is" : "cards are"} the ${joinList(eq.cards.map((p) => cardPhrase(c, p)))}. That is an approximate comparison of peak FP32 compute, not of frame rates.`;
}

/* ---------- Text built from stored fields ---------- */

function stripDot(s: string) {
  return s.replace(/\.$/, "");
}

function article(phrase: string) {
  return /^(8|11|18|[aeiou]|NVIDIA)/i.test(phrase) ? "an" : "a";
}

/** "an 8-core AMD Zen 2 CPU" style phrase, from stored fields only. */
function cpuPhrase(c: GameConsole) {
  const vendor = c.cpu.vendor === "NVIDIA" ? "" : `${c.cpu.vendor} `;
  const p = `${c.cpu.cores ? `${c.cpu.cores}-core ` : ""}${vendor}${c.cpu.architecture} CPU`;
  return `${article(p)} ${p}`;
}

function clockPhrase(c: GameConsole) {
  if (!c.cpu.clockText) return null;
  return `at ${c.cpu.clockText.replace(/^Variable frequency, /, "")}`;
}

/** Plain-English overview. Every clause comes from a stored field; missing figures are named as missing. */
export function consoleSummary(c: GameConsole) {
  const launch = new Date(c.launch + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", timeZone: "UTC" });
  const clock = clockPhrase(c);
  const gpu = c.gpu.tflops != null
    ? `a GPU that ${c.gpu.tflopsSource} rates at ${c.gpu.tflops} TFLOPS${c.gpu.family ? ` (${c.gpu.family} family)` : ""}`
    : `${article(c.gpu.vendor)} ${c.gpu.vendor} GPU with no agreed, vendor-published compute figure`;
  return `The ${c.name} is a ${c.maker} ${c.formFactor.charAt(0).toLowerCase()}${c.formFactor.slice(1)} that launched in ${launch}. It pairs ${cpuPhrase(c)}${clock ? ` running ${clock}` : ""} with ${gpu}, ${c.memory.sizeGB} GB of ${c.memory.type} memory and ${c.storageShort} storage.`;
}

export function consoleFaqs(c: GameConsole): { q: string; a: string }[] {
  const eq = pcEquivalent(c);
  const n = c.shortName;
  const gpuPower = c.gpu.tflops != null
    ? `${c.gpu.tflopsSource} states ${c.gpu.tflops} TFLOPS of peak single-precision (FP32) compute for the ${n}'s GPU.${c.gpu.family ? ` The GPU family is ${c.gpu.family}${c.gpu.familySource === "Wikipedia" ? ", according to Wikipedia" : ""}.` : ""}`
    : stripDot(c.gpu.notes ?? `No vendor-published compute figure is available for the ${n}.`) + ".";
  const clock = clockPhrase(c);
  const cpu = `The ${n} uses ${cpuPhrase(c)}${c.cpu.isa === "ARM" ? " in a custom NVIDIA chip" : ` (${c.cpu.isa})`}${c.cpu.threads ? ` with ${c.cpu.threads} threads` : ""}${clock ? `, running ${clock}` : ""}.${c.cpu.clockGHz == null ? ` We don't list a clock speed because ${c.maker} hasn't published one that our sources agree on.` : ""}`;
  return [
    { q: `What PC graphics card is equivalent to the ${n}?`, a: pcEquivalentSentence(c, eq) },
    { q: `How powerful is the ${n}'s GPU in teraflops?`, a: gpuPower },
    { q: `What CPU does the ${n} use?`, a: cpu },
    { q: `How much RAM does the ${n} have?`, a: `${c.memory.sizeGB} GB of ${c.memory.type}.${c.memory.detail ? ` ${stripDot(c.memory.detail)}.` : ""}${c.memory.notes ? ` ${c.memory.notes}` : ""}` },
    { q: `Does the ${n} have a disc drive?`, a: c.opticalDrive },
  ];
}

/** Title and description for the console's page. */
export function consoleMeta(c: GameConsole) {
  const eq = pcEquivalent(c);
  const tail = eq.status === "ok" ? "Specs and PC Equivalent: CPU, GPU, RAM" : "Specs: CPU, GPU, RAM and PC Comparison";
  const name = `${c.name} ${tail}`.length <= 60 ? c.name : c.shortName;
  const gpu = c.gpu.tflops != null ? `${c.gpu.tflops} TFLOPS ${c.gpu.family ?? c.gpu.vendor} GPU` : `${c.gpu.vendor} GPU`;
  const lead = `${c.name} specs: ${cpuLabel(c)} CPU, ${gpu}, ${memoryLabel(c)}, ${c.storageShort}.`;
  const pc = eq.status === "ok"
    ? `Closest PC card by published compute: ${eq.cards[0].gpu.name}.`
    : eq.status === "out-of-range"
      ? "See why no desktop card is a close match."
      : "See why we don't name a PC equivalent.";
  const extras = [" Compare your own GPU.", " With sources.", " Checked against official specs."];
  let description = `${lead} ${pc}`;
  for (const e of extras) {
    if (description.length >= 140) break;
    if ((description + e).length <= 160) description += e;
  }
  return { title: `${name} ${tail}`, description };
}

/** Other consoles to compare with: same group first, then by launch date, newest first. */
export function otherConsoles(c: GameConsole) {
  return CONSOLES.filter((x) => x.slug !== c.slug).sort(
    (a, b) => Number(b.group === c.group) - Number(a.group === c.group) || b.launch.localeCompare(a.launch),
  );
}
