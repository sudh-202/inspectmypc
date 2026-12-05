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

export const VENDOR_ORDER = ["NVIDIA", "AMD", "Intel"];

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
export function gpusMeeting(tier: ReqTier | null) {
  const out: Record<string, { reference: Gpu; gpus: Gpu[] }> = {};
  for (const r of resolvedReqGpus(tier)) {
    const ref = r.gpu;
    if (out[ref.vendor] && (out[ref.vendor].reference.fp32Gflops ?? 0) <= (ref.fp32Gflops ?? 0)) continue;
    out[ref.vendor] = {
      reference: ref,
      gpus: GPUS.filter((g) => g.vendor === ref.vendor && (g.fp32Gflops ?? 0) >= (ref.fp32Gflops ?? Infinity) && (!ref.memoryGB || !g.memoryGB || g.memoryGB >= ref.memoryGB))
        .sort((a, b) => (a.fp32Gflops ?? 0) - (b.fp32Gflops ?? 0)),
    };
  }
  return out;
}

/** Games whose minimum (and recommended) GPU this card meets, same-vendor comparison only. */
export function gamesForGpu(g: Gpu) {
  const meets = (tier: ReqTier | null) => {
    const refs = resolvedReqGpus(tier).filter((r) => r.gpu.vendor === g.vendor);
    if (!refs.length || !g.fp32Gflops) return null;
    const ref = refs.reduce((a, b) => ((a.gpu.fp32Gflops ?? 0) <= (b.gpu.fp32Gflops ?? 0) ? a : b));
    const vramOk = !ref.gpu.memoryGB || !g.memoryGB || g.memoryGB >= ref.gpu.memoryGB;
    return g.fp32Gflops >= (ref.gpu.fp32Gflops ?? Infinity) && vramOk;
  };
  return GAMES.map((game) => ({ game, min: meets(game.minimum), rec: meets(game.recommended) })).filter((x) => x.min !== null);
}

export function similarGpus(g: Gpu, n = 6) {
  if (!g.fp32Gflops) return [];
  return GPUS.filter((x) => x.slug !== g.slug && x.fp32Gflops)
    .sort((a, b) => Math.abs(Math.log(a.fp32Gflops! / g.fp32Gflops!)) - Math.abs(Math.log(b.fp32Gflops! / g.fp32Gflops!)))
    .slice(0, n);
}
