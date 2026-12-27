import { GAME_ALIASES } from "@/lib/gameAliases";
import { prepare, search, type Prepared } from "@/lib/search";

export interface GameOption { slug: string; name: string }
/** A guide that answers a search for a game (frontmatter `searchNames`). */
export interface GuideOption { slug: string; title: string; names: string[]; publishAt: string }
export interface Hit { kind: "game" | "guide"; slug: string; name: string; sub?: string; href: string; publishAt?: string }
export type GameIndex = { item: Hit; names: Prepared[] }[];

export function gameIndex(games: GameOption[], guides: GuideOption[]): GameIndex {
  return [
    ...guides.map((g) => ({
      item: { kind: "guide" as const, slug: g.slug, name: g.names[0], sub: g.title, href: `/blog/${g.slug}/`, publishAt: g.publishAt },
      names: g.names.map(prepare),
    })),
    ...games.map((g) => ({
      item: { kind: "game" as const, slug: g.slug, name: g.name, href: `/can-my-gpu-run/${g.slug}/` },
      names: [g.name, ...(GAME_ALIASES[g.slug] ?? [])].map(prepare),
    })),
  ];
}

/** Call in the browser only: a guide that is still scheduled is left out by the visitor's clock. */
export function findGames(q: string, index: GameIndex, max: number) {
  const now = Date.now();
  return search(q, index.filter(({ item }) => !item.publishAt || Date.parse(item.publishAt) <= now), max);
}
