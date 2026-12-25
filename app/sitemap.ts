import type { MetadataRoute } from "next";
import { TOOLS, abs } from "@/lib/site";
import { getPosts } from "@/lib/blog";
import { GPUS, GAMES } from "@/lib/gpuData";
import { CPUS, CPU_PAIRS, gpuPairs } from "@/lib/cpuData";
import { CONSOLES, consolePath } from "@/lib/consoleData";
import { isIndexable } from "@/lib/indexTier";

export const dynamic = "force-static";

// Every URL here is a final 200 URL with a trailing slash, matching its canonical.
// Thin template pages (lib/indexTier.ts) are noindex for Googlebot and left out. Every guide is listed here; functions/_middleware.ts drops the ones whose publishAt is still in the future. /report/ is noindex and left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-06");
  const posts = getPosts();
  const entry = (path: string, priority: number, lastModified: Date = now) => ({ url: abs(path), lastModified, priority });
  return [
    entry("/", 1),
    ...TOOLS.map((t) => entry(t.path, 0.9)),
    entry("/gpu/", 0.7),
    ...GPUS.filter((g) => isIndexable("gpu", g.slug)).map((g) => entry(`/gpu/${g.slug}/`, 0.5)),
    entry("/benchmarks/", 0.8),
    entry("/cpu/", 0.7),
    ...CPUS.filter((c) => isIndexable("cpu", c.slug)).map((c) => entry(`/cpu/${c.slug}/`, 0.5)),
    entry("/compare/", 0.7),
    ...CPU_PAIRS.map((p) => entry(`/compare/cpu/${p.slug}/`, 0.5)),
    ...gpuPairs(GPUS).map((p) => entry(`/compare/gpu/${p.slug}/`, 0.5)),
    entry("/consoles/", 0.7),
    ...CONSOLES.map((c) => entry(consolePath(c), 0.6)),
    entry("/can-my-gpu-run/", 0.7),
    ...GAMES.filter((g) => isIndexable("game", g.slug)).map((g) => entry(`/can-my-gpu-run/${g.slug}/`, 0.5, new Date(g.fetched))),
    entry("/blog/", 0.7),
    ...posts.map((p) => entry(`/blog/${p.slug}/`, 0.7, new Date(p.updated ?? p.publishAt))),
    ...["/about/", "/contact/", "/privacy/", "/terms/"].map((p) => entry(p, 0.2)),
  ];
}
