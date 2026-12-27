import gpusRaw from "@/data/gpus.json";
import gamesRaw from "@/data/games.json";

export interface Gpu {
  slug: string;
  name: string;
  vendor: string;
  fullName: string;
  launch: string | null;
  codename: string | null;
  architecture: string | null;
  process: string | null;
  memoryGB: number | null;
  memoryOptionsGB?: number[];
  memoryType: string | null;
  busWidth: number | null;
  bandwidthGBs: number | null;
  tdpW: number | null;
  fp32Gflops: number | null;
  /** Relative gaming speed, comparable across brands and generations (scripts/add-perf.py). */
  perf: number | null;
  /** Has ray tracing hardware. */
  rt: boolean;
  coreConfig: string | null;
  coreConfigFormat: string | null;
  msrpUsd: number | null;
  sourceUrl: string;
  aliases: string[];
}

export interface ReqGpu { vendor: string; name: string; gpuSlug: string | null }
export interface ReqTier { text: string[]; ramGB: number | null; vramGB: number | null; gpus: ReqGpu[] }
export interface Game {
  slug: string;
  name: string;
  steamAppId: number;
  sourceUrl: string;
  fetched: string;
  minimum: ReqTier;
  recommended: ReqTier | null;
}

export const GPUS = gpusRaw as unknown as Gpu[];
export const GAMES = (gamesRaw as unknown as Game[]).slice().sort((a, b) => a.name.localeCompare(b.name));

export function gpuBySlug(slug: string | null | undefined) {
  return slug ? GPUS.find((g) => g.slug === slug) : undefined;
}

const GAME_BY_SLUG = new Map(GAMES.map((g) => [g.slug, g]));
export function gameBySlug(slug: string) {
  return GAME_BY_SLUG.get(slug);
}

export const VENDOR_ORDER = ["NVIDIA", "AMD", "Intel"];

/** True when the publisher requires ray tracing hardware for the minimum, not merely for the ray tracing option. */
export function needsRt(game: Game) {
  return game.minimum.text.some((l) => /ray.?tracing.?capable|ray.?tracing required|ray.?tracing capable gpu is required/i.test(l));
}

export function launchYear(g: Gpu) {
  return g.launch ? g.launch.slice(0, 4) : null;
}

export function tflops(g: { fp32Gflops: number | null }) {
  return g.fp32Gflops ? (g.fp32Gflops / 1000).toFixed(g.fp32Gflops >= 10000 ? 1 : 2) : null;
}

/** Requirement GPUs from a tier that exist in our database, with their compute figure. */
export function resolvedReqGpus(tier: ReqTier | null) {
  if (!tier) return [];
  return tier.gpus
    .map((r) => ({ ...r, gpu: gpuBySlug(r.gpuSlug) }))
    .filter((r): r is ReqGpu & { gpu: Gpu } => !!r.gpu && !!r.gpu.fp32Gflops);
}

/**
 * GPUs in our database that should meet a requirement tier, judged only
 * against a listed card from the same vendor (cross-vendor FP32 comparisons
 * are unreliable, so we don't make them here).
 */
export function gpusMeeting(tier: ReqTier | null, rt = false) {
  const out: Record<string, { reference: Gpu; gpus: Gpu[] }> = {};
  for (const r of resolvedReqGpus(tier)) {
    const ref = r.gpu;
    if (out[ref.vendor] && (out[ref.vendor].reference.perf ?? 0) <= (ref.perf ?? 0)) continue;
    out[ref.vendor] = {
      reference: ref,
      gpus: GPUS.filter((g) => g.vendor === ref.vendor && (!rt || g.rt) && (g.perf ?? 0) >= (ref.perf ?? Infinity) && (!ref.memoryGB || !g.memoryGB || g.memoryGB >= ref.memoryGB))
        .sort((a, b) => (a.perf ?? 0) - (b.perf ?? 0)),
    };
  }
  return out;
}

export interface MeetGroup {
  vendor: string;
  /** The weakest listed card of this brand that is in our data: the bar the cards below clear. */
  reference: Gpu;
  gpus: Gpu[];
  /**
   * Minimum only. We have no data for the minimum card of this brand (or none is named), so the count holds the cards
   * that reach the recommended one. Those certainly meet the minimum; weaker ones may too, and we can't tell which.
   */
  fromRecommended?: { listed: string[] };
}
export interface GameMeeting { min: MeetGroup[]; rec: MeetGroup[] }

const byVendor = (a: { vendor: string }, b: { vendor: string }) => {
  const at = (v: string) => (VENDOR_ORDER.indexOf(v) + 1 || 99);
  return at(a.vendor) - at(b.vendor);
};
const meetingCache = new Map<string, GameMeeting>();

/**
 * Cards that meet the minimum and the recommended requirement of a game, per brand. A card that meets the recommended
 * requirement always meets the minimum, so the minimum list is never the shorter one, for a brand or in total.
 * scripts/check-games.mjs checks that for every game.
 */
export function gameMeeting(game: Game): GameMeeting {
  const cached = meetingCache.get(game.slug);
  if (cached) return cached;
  const rt = needsRt(game);
  const m = gpusMeeting(game.minimum, rt), r = gpusMeeting(game.recommended, rt);
  const rec = Object.entries(r).map(([vendor, x]) => ({ vendor, ...x })).sort(byVendor);
  const min: MeetGroup[] = Object.entries(m).map(([vendor, x]) => {
    const more = (r[vendor]?.gpus ?? []).filter((g) => !x.gpus.includes(g));
    return { vendor, reference: x.reference, gpus: more.length ? [...x.gpus, ...more].sort((a, b) => (a.perf ?? 0) - (b.perf ?? 0)) : x.gpus };
  });
  for (const x of rec) {
    if (m[x.vendor]) continue;
    min.push({ ...x, fromRecommended: { listed: game.minimum.gpus.filter((g) => g.vendor === x.vendor).map((g) => g.name) } });
  }
  const out = { min: min.sort(byVendor), rec };
  meetingCache.set(game.slug, out);
  return out;
}

/**
 * Games this card can be judged against, same-brand comparison only. `min` is null when the card misses the
 * recommended requirement and we have no data for the minimum card of its brand.
 */
export function gamesForGpu(g: Gpu): { game: Game; min: boolean | null; rec: boolean | null }[] {
  if (!g.fp32Gflops) return [];
  return GAMES.flatMap((game) => {
    const { min, rec } = gameMeeting(game);
    if (needsRt(game) && !g.rt) return [{ game, min: false, rec: game.recommended ? false : null }];
    const a = min.find((x) => x.vendor === g.vendor), b = rec.find((x) => x.vendor === g.vendor);
    if (!a) return [];
    const inMin = a.gpus.includes(g);
    return [{ game, min: inMin ? true : a.fromRecommended ? null : false, rec: b ? b.gpus.includes(g) : null }];
  });
}

export function similarGpus(g: Gpu, n = 6) {
  if (!g.fp32Gflops) return [];
  return GPUS.filter((x) => x.slug !== g.slug && x.fp32Gflops)
    .sort((a, b) => Math.abs(Math.log(a.perf! / g.perf!)) - Math.abs(Math.log(b.perf! / g.perf!)))
    .slice(0, n);
}
