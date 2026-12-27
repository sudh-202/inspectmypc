import Link from "@/components/Link";
import GameArt from "@/components/GameArt";
import { gameBySlug } from "@/lib/gpuData";

/** On a guide: a card for each game page named in its `games` frontmatter. A slug we don't have stops the build. */
export default function GuideGames({ slugs, guide }: { slugs: string[]; guide: string }) {
  if (!slugs.length) return null;
  const games = slugs.map((s) => {
    const g = gameBySlug(s);
    if (!g) throw new Error(`content/blog/${guide}.md: games lists "${s}", which is not a slug in data/games.json`);
    return g;
  });
  return (
    <ul className="mt-8 divide-y divide-line border-y border-line">
      {games.map((g) => (
        <li key={g.slug}>
          <Link href={`/can-my-gpu-run/${g.slug}/`} className="group flex items-center gap-4 py-4">
            <GameArt appId={g.steamAppId} slug={g.slug} title={g.name} className="w-28 shrink-0 rounded-md sm:w-40" />
            <span className="min-w-0">
              <span className="block break-words font-display font-bold leading-snug decoration-signal decoration-[3px] underline-offset-4 group-hover:underline">Can I run {g.name}?</span>
              <span className="mt-1 block text-sm text-muted">Check your graphics card against the official requirements.</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
