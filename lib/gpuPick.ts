import { allGpus, type LiteGpu } from "@/lib/gpuMatch";
import { prepare, search } from "@/lib/search";

/** Every card a visitor can pick: the ones we have a speed figure for, by brand, newest numbering first. */
const ORDER = ["NVIDIA", "AMD", "Intel"];
export const PICKABLE: LiteGpu[] = allGpus()
  .filter((g) => g.fp32Gflops)
  .sort((a, b) => ORDER.indexOf(a.vendor) - ORDER.indexOf(b.vendor) || b.name.localeCompare(a.name, "en", { numeric: true }));

const INDEX = PICKABLE.map((g) => ({ item: g, names: [prepare(`${g.vendor} ${g.name}`), prepare(g.name)] }));

/** Finds cards by any part of the name. Words that aren't part of a card's name ("laptop", "graphics") are ignored. */
export function findGpus(q: string, max = 100): LiteGpu[] {
  const clean = q.replace(/\b(laptop|mobile|max-?q|notebook|graphics|card|gpu|desktop)\b/gi, " ");
  if (!clean.trim()) return PICKABLE.slice(0, max);
  const { hits, fuzzy } = search(clean, INDEX, max);
  return fuzzy ? [] : hits;
}
