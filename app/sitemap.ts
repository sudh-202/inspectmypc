import type { MetadataRoute } from "next";
import pageDates from "@/data/page-dates.json";
import { TOOLS, abs } from "@/lib/site";
import { getPosts } from "@/lib/blog";
import { GPUS, GAMES } from "@/lib/gpuData";
import { CPUS, CPU_PAIRS, CPU_SOURCE, gpuPairs } from "@/lib/cpuData";
import { CONSOLES, consolePath } from "@/lib/consoleData";
import { isIndexable } from "@/lib/indexTier";

export const dynamic = "force-static";

const PAGES: Record<string, string> = pageDates.pages;
const DATA = pageDates.data;
const latest = (...days: string[]) => days.reduce((a, b) => (a > b ? a : b));

/** The day a page's own files last changed (scripts/gen-page-dates.mjs). */
function pageDate(route: string) {
  const day = PAGES[route];
  if (!day) throw new Error(`sitemap: no date for ${route}; run node scripts/gen-page-dates.mjs`);
  return day;
}

// Every URL here is a final 200 URL with a trailing slash, matching its canonical.
// Thin template pages (lib/indexTier.ts) are noindex for Googlebot and left out. Every guide is listed here; functions/_middleware.ts drops the ones whose publishAt is still in the future. /report/ is noindex and left out.
// Dates are real ones: chips and games have the day their data was fetched or edited, guides their own date, and every
// other page the last change of its own files, or of the data it lists if that is later.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const entry = (path: string, priority: number, day: string = pageDate(path)) => ({ url: abs(path), lastModified: day, priority });
  const guideDay = (p: (typeof posts)[number]) => p.updated ?? p.date;
  const now = new Date().toISOString();
  const lastGuide = latest(...posts.filter((p) => p.publishAt <= now).map(guideDay));
  const cpuPair = latest(pageDate("/compare/cpu/[pair]/"), DATA.cpus);
  const gpuPair = latest(pageDate("/compare/gpu/[pair]/"), DATA.gpus);
  return [
    entry("/", 1),
    ...TOOLS.map((t) => entry(t.path, 0.9)),
    entry("/gpu/", 0.7, latest(pageDate("/gpu/"), DATA.gpus)),
    ...GPUS.filter((g) => isIndexable("gpu", g.slug)).map((g) => entry(`/gpu/${g.slug}/`, 0.5, DATA.gpus)),
    entry("/benchmarks/", 0.8),
    entry("/cpu/", 0.7, latest(pageDate("/cpu/"), DATA.cpus)),
    ...CPUS.filter((c) => isIndexable("cpu", c.slug)).map((c) => entry(`/cpu/${c.slug}/`, 0.5, latest(CPU_SOURCE.fetched, DATA.cpus))),
    entry("/compare/", 0.7, latest(pageDate("/compare/"), DATA.cpus, DATA.gpus)),
    ...CPU_PAIRS.filter((p) => isIndexable("compare", p.slug)).map((p) => entry(`/compare/cpu/${p.slug}/`, 0.5, cpuPair)),
    ...gpuPairs(GPUS).filter((p) => isIndexable("compare", p.slug)).map((p) => entry(`/compare/gpu/${p.slug}/`, 0.5, gpuPair)),
    entry("/consoles/", 0.7, latest(pageDate("/consoles/"), DATA.consoles)),
    ...CONSOLES.map((c) => entry(consolePath(c), 0.6, DATA.consoles)),
    entry("/can-my-gpu-run/", 0.7, latest(pageDate("/can-my-gpu-run/"), DATA.games)),
    ...GAMES.filter((g) => isIndexable("game", g.slug)).map((g) => entry(`/can-my-gpu-run/${g.slug}/`, 0.5, g.fetched)),
    entry("/blog/", 0.7, latest(pageDate("/blog/"), lastGuide)),
    ...posts.map((p) => entry(`/blog/${p.slug}/`, 0.7, guideDay(p))),
    ...["/about/", "/contact/", "/editorial-policy/", "/privacy/", "/terms/"].map((p) => entry(p, 0.2)),
  ];
}
