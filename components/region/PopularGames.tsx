"use client";

import { useSyncExternalStore } from "react";
import GameArt from "@/components/GameArt";
import Link from "@/components/Link";
import { isThisWeek, languagePage, saveRegionChoice, usePopular } from "@/lib/region";

export interface GameCard { slug: string; name: string; steamAppId: number }

const LOOK = {
  // The home page: large cards under the section's own heading.
  home: {
    Heading: "h3", heading: "text-xl leading-tight sm:text-2xl", list: "mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4",
    art: "rounded-md", name: "mt-2.5 line-clamp-3 min-h-[3lh] font-semibold leading-snug group-hover:text-accent max-[22rem]:line-clamp-4 max-[22rem]:min-h-[4lh] xl:line-clamp-2 xl:min-h-[2lh]", suffix: " system requirements",
  },
  // The game list: small cards.
  hub: {
    Heading: "h2", heading: "text-2xl leading-tight sm:text-3xl", list: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6",
    art: "rounded-md", name: "mt-1.5 line-clamp-2 min-h-[2lh] break-words text-sm leading-snug font-semibold decoration-signal decoration-[3px] underline-offset-4 group-hover:underline", suffix: "",
  },
} as const;

const never = () => () => {};
let page: ReturnType<typeof languagePage> | undefined;
const languageLink = () => (page === undefined ? (page = languagePage()) : page);

/**
 * A row of games: our own picks for everyone, or what sells best on Steam in the visitor's country once they said yes.
 * Both have the same number of cards, and the heading, the note and the names keep room for the longest text, so the
 * swap does not move the page. The country control is always there, which also lets people choose without being asked.
 */
export default function PopularGames({ look, title, note, games, countries }: { look: keyof typeof LOOK; title: string; note: string; games: GameCard[]; countries: { code: string; name: string }[] }) {
  const l = LOOK[look];
  const region = usePopular();
  const language = useSyncExternalStore(never, languageLink, () => null);
  let cards = games;
  if (region) {
    const { data, country } = region;
    const own = country.games.flatMap((slug) => (data.games[slug] ? [{ slug, ...data.games[slug] }] : []));
    cards = [...own, ...games.filter((g) => !own.some((o) => o.slug === g.slug))].slice(0, games.length);
    const local = country.list === "country";
    const week = new Date(data.weekStart).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
    title = `Popular ${local ? `in ${country.inText}` : "worldwide"}${isThisWeek(data) ? " this week" : ""}`;
    note = local ? `Best sellers on Steam there, week of ${week}.` : `No Steam list for ${country.inText}, so this is the worldwide one.`;
  }
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0 basis-full lg:basis-0 lg:grow">
          <l.Heading className={`flex min-h-[2lh] items-end sm:min-h-0 ${l.heading}`}>{title}</l.Heading>
          <p className="mt-1.5 min-h-[2lh] text-sm text-muted sm:min-h-0">{note}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <label className="flex items-center gap-2">
            <span className="text-muted">Popular in</span>
            <select
              value={region?.code ?? ""}
              onChange={(e) => saveRegionChoice({ country: e.target.value || null, on: !!e.target.value })}
              className="max-w-48 rounded-xl border border-line bg-surface px-3 py-2 font-semibold hover:border-ink"
            >
              <option value="">Worldwide</option>
              {countries.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
            </select>
          </label>
          {language && <Link href={language.href} hrefLang={language.lang} lang={language.lang} className="font-semibold text-accent underline underline-offset-4">{language.label}</Link>}
        </div>
      </div>
      <ul className={l.list}>
        {cards.map((g) => (
          <li key={g.slug} className="min-w-0">
            <Link href={`/can-my-gpu-run/${g.slug}/`} className="group block">
              <GameArt appId={g.steamAppId} slug={g.slug} title={g.name} className={l.art} />
              <span className={l.name}>{g.name}{l.suffix}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
