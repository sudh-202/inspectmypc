import curatedGames from "@/data/curated-games.json";
import featuredPairs from "@/data/featured-pairs.json";
import { GAMES, GPUS } from "@/lib/gpuData";
import { CPUS, CPU_PAIRS, blenderCpu, gpuPairs } from "@/lib/cpuData";

/**
 * Which template pages Google should index. Google refused the site for "low value content" because most
 * of its URLs are near-identical template pages, so the thin ones stay for visitors (and for Bing) but
 * are marked noindex for Googlebot only, left out of the sitemap and carry no ads at all (components/Ads.tsx).
 * Rules are objective (no traffic data): see each branch. Compare pairs are a hand-picked list with reasons
 * (data/featured-pairs.json). Hubs, consoles and guides are always indexable.
 */
export type TierKind = "game" | "gpu" | "cpu" | "compare" | "console";

/** Games from the original hand-curated library (before the 412-game Steam expansion). */
const CURATED = new Set<string>(curatedGames as string[]);

/** A GPU listed by at least this many curated games' requirements counts as a mainstream card. */
const GPU_MIN_GAMES = 12;
/** GPUs launched on or after this date count as current hardware. */
const GPU_RECENT_FROM = "2022-12-25";
/** CPUs from this year on (desktop/laptop, with a Blender score) count as current hardware. */
const CPU_RECENT_YEAR = 2024;

const gpuIndexable = (() => {
  const refs = new Map<string, number>();
  for (const g of GAMES) {
    if (!CURATED.has(g.slug)) continue;
    for (const t of [g.minimum, g.recommended]) for (const r of t?.gpus ?? []) if (r.gpuSlug) refs.set(r.gpuSlug, (refs.get(r.gpuSlug) ?? 0) + 1);
  }
  const inPair = new Set(gpuPairs(GPUS).flatMap((p) => [p.a, p.b]));
  const s = new Set<string>();
  for (const g of GPUS) {
    const known = ["NVIDIA", "AMD", "Intel"].includes(g.vendor);
    if ((refs.get(g.slug) ?? 0) >= GPU_MIN_GAMES || inPair.has(g.slug) || (known && !!g.launch && g.launch >= GPU_RECENT_FROM)) s.add(g.slug);
  }
  return s;
})();

const cpuIndexable = (() => {
  const s = new Set<string>();
  for (const p of CPU_PAIRS) { s.add(p.a); s.add(p.b); }
  const best = new Map<string, { slug: string; median: number }>();
  for (const c of CPUS) {
    const b = blenderCpu(c.slug, undefined, 0); // any number of runs: this only sorts pages, it is not shown
    if (!b || c.segment === "soc") continue;
    if ((c.year ?? 0) >= CPU_RECENT_YEAR) s.add(c.slug);
    const key = `${c.vendor}|${c.family}`;
    const cur = best.get(key);
    if (!cur || b.median > cur.median) best.set(key, { slug: c.slug, median: b.median });
  }
  for (const b of best.values()) s.add(b.slug);
  return s;
})();

/** Both kinds in one set: a pair's address names its two chips, so CPU and GPU pairs never share one. */
const pairIndexable = (() => {
  const real = new Set([...CPU_PAIRS, ...gpuPairs(GPUS)].map((p) => p.slug));
  const s = new Set([...featuredPairs.cpu, ...featuredPairs.gpu].map((p) => p.slug));
  for (const slug of s) if (!real.has(slug)) throw new Error(`data/featured-pairs.json: no comparison page "${slug}"`);
  return s;
})();

export function isIndexable(kind: TierKind, slug: string): boolean {
  switch (kind) {
    case "game": return CURATED.has(slug);
    case "gpu": return gpuIndexable.has(slug);
    case "cpu": return cpuIndexable.has(slug);
    case "compare": return pairIndexable.has(slug);
    default: return true;
  }
}

/** Counts per kind, for the report script. */
export function tierCounts() {
  const n = (all: { slug: string }[], k: TierKind) => ({ indexable: all.filter((x) => isIndexable(k, x.slug)).length, total: all.length });
  return { game: n(GAMES, "game"), gpu: n(GPUS, "gpu"), cpu: n(CPUS, "cpu") };
}
