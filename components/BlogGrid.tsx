"use client";

import { useId, useMemo, useState } from "react";
import Link from "@/components/Link";
import { prepare, score, words } from "@/lib/search";
import { slots, released, pending, PRERENDER, type Timed } from "@/components/Scheduled";

export interface GridPost extends Timed {
  slug: string; title: string; description: string; image: string; imageAlt: string;
  category: string; dateLabel: string; date: string; minutes: number;
  /** Texts the search looks in: the title, the game names, and everything together (keywords and description). */
  find: string[];
}

const STEP = 12;
const ALL = "All";
/** Words people type around the thing they want ("how do I check my gpu"). */
const FILLER = new Set("a an and are at be can do does for from get have how i in is it me my of on or run should that the to what which will with you your pc computer".split(" "));

const strip = (text: string) => words(text).filter((w) => !FILLER.has(w)).join(" ");

/**
 * Search and categories first, then the newest guide as a lead story, then a grid that grows 12 at a time.
 * Scheduled guides are in the pre-rendered HTML but removed at the edge until their publishAt, and this
 * component applies the same rule on its first render (and to every search, filter and "show more"), so a hidden
 * guide can never come back through them. Released cards beyond the first page, and those a search or category
 * leaves out, stay in the HTML (hidden, not removed), so their links remain crawlable.
 */
export default function BlogGrid({ posts, cats }: { posts: GridPost[]; cats: string[] }) {
  const id = useId();
  const [active, setActive] = useState(ALL);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(STEP);
  const index = useMemo(() => new Map(posts.map((p) => [p.slug, p.find.map((t) => prepare(strip(t)))])), [posts]);
  const live = released(posts);
  const terms = words(strip(query));
  const searching = terms.length > 0;

  /** Released guides that fit the search, best first. A typo is only forgiven when nothing fits as typed. */
  const find = () => {
    for (const typos of [false, true]) {
      const hits = live
        .map((p) => ({ p, s: Math.max(...index.get(p.slug)!.map((n, i, all) => (i === all.length - 1 ? 1 : 100) * score(terms, n, typos))) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s)
        .map((x) => x.p);
      if (hits.length) return hits;
    }
    return [];
  };
  const found = searching ? find() : live;
  const inCat = active === ALL ? found : found.filter((p) => p.category === active);
  const browsing = !searching && active === ALL;
  const list = browsing ? inCat.slice(1) : inCat; // the newest guide is the lead story
  const place = new Map(list.slice(0, limit).map((p, i) => [p.slug, i]));
  const count = (c: string) => (c === ALL ? found.length : found.filter((p) => p.category === c).length);

  const lead = slots(posts, "blog-lead", 0, 1);
  const grid = slots(posts, "blog-grid", 1, Infinity, STEP);
  // The lead story also needs a card of its own once a search or category is on.
  const cards = PRERENDER || browsing ? grid : slots(posts, "blog-grid");
  // Best match first in the document too, so the Tab key follows what is on screen.
  if (searching) cards.sort((a, b) => (place.get(a.item.slug) ?? Infinity) - (place.get(b.item.slug) ?? Infinity) || 0);
  const tabs = [ALL, ...cats].map((c) => ({ c, at: c === ALL ? undefined : posts.filter((p) => p.category === c).map((p) => p.publishAt).sort()[0] }));
  // The pager only exists once there are more released guides than fit on the first page (lead + STEP): that is
  // the moment the (STEP + 2)th oldest guide is released.
  const moreAt = posts.map((p) => p.publishAt).sort()[STEP + 1];
  const counting = (c: string) => posts.some((p) => (c === ALL || p.category === c) && pending(p.publishAt));
  const hasLive = (c: string) => c === ALL || PRERENDER || live.some((p) => p.category === c);
  const pick = (c: string) => { setActive(c); setLimit(STEP); };
  const reset = () => { setQuery(""); pick(ALL); };

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="relative max-w-2xl">
        <label htmlFor={id} className="sr-only">Search the guides</label>
        <input
          id={id}
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setLimit(STEP); }}
          placeholder="Search guides: GTA 6, VRAM, battery…"
          autoComplete="off"
          className="w-full rounded-md border border-line bg-surface px-4 py-3.5 text-lg text-ink placeholder:text-muted hover:border-ink"
        />
      </form>

      <div role="group" aria-label="Guide categories" className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
        {tabs.filter(({ c }) => hasLive(c)).map(({ c, at }) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => pick(c)}
            data-publish-at={pending(at)}
            className={`border-b-[3px] py-2 font-semibold transition-colors ${active === c ? "border-signal text-ink" : "border-transparent text-muted hover:text-ink"}`}
          >
            {c} <span className="text-sm font-normal text-muted" data-guide-count={!counting(c) ? undefined : c === ALL ? "" : c}>{count(c)}</span>
          </button>
        ))}
      </div>

      <p role="status" className={searching && inCat.length ? "mt-6 text-muted" : "sr-only"}>
        {searching && inCat.length > 0 && `${inCat.length} ${inCat.length === 1 ? "guide" : "guides"} for “${query.trim()}”${active === ALL ? "" : ` in ${active}`}`}
        {searching && !inCat.length && `No guides for “${query.trim()}”`}
      </p>
      {searching && !inCat.length && (
        <div className="mt-8 max-w-xl border-l-[3px] border-signal pl-5">
          <p className="font-display text-xl font-bold">No guide matches “{query.trim()}”{active === ALL ? "" : ` in ${active}`}.</p>
          <p className="mt-1.5 text-muted">
            Try one word, such as a part or a game. For system requirements, look the game up in the{" "}
            <Link href="/can-my-gpu-run/" className="text-accent underline">game list</Link>.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {active !== ALL && found.length > 0 && <button type="button" onClick={() => pick(ALL)} className="rounded-md border border-line bg-surface px-4 py-2 font-semibold hover:border-ink">Search all categories ({found.length})</button>}
            <button type="button" onClick={reset} className="rounded-md border border-line bg-surface px-4 py-2 font-semibold hover:border-ink">Show all guides</button>
          </div>
        </div>
      )}

      {lead.map(({ item: p, attrs }) => (
        <Link key={p.slug} href={`/blog/${p.slug}/`} hidden={!browsing} className="group mt-10 items-center gap-x-10 gap-y-5 md:grid-cols-12 [&:not([hidden])]:grid" {...attrs}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.imageAlt} width={1600} height={900} className="aspect-video w-full rounded-md object-cover md:col-span-7" />
          <div className="md:col-span-5">
            <h2 className="text-3xl leading-[1.08] decoration-signal decoration-[3px] underline-offset-4 group-hover:underline sm:text-4xl">{p.title}</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{p.description}</p>
            <p className="mt-4 text-sm text-muted">{p.category}, <time dateTime={p.date}>{p.dateLabel}</time>, {p.minutes} min read</p>
          </div>
        </Link>
      ))}
      <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ item: p, attrs, hidden }) => (
          <li
            key={p.slug}
            hidden={PRERENDER ? hidden : !place.has(p.slug)}
            data-cat={p.category}
            {...attrs}
          >
            <Link href={`/blog/${p.slug}/`} className="group block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.imageAlt} width={1600} height={900} loading="lazy" className="aspect-video w-full rounded-md object-cover" />
              <h3 className="mt-3.5 text-xl leading-snug decoration-signal decoration-[3px] underline-offset-4 group-hover:underline">{p.title}</h3>
              <p className="mt-1.5 line-clamp-2 leading-relaxed text-muted">{p.description}</p>
              <p className="mt-2 text-sm text-muted">{p.category}, <time dateTime={p.date}>{p.dateLabel}</time>, {p.minutes} min read</p>
            </Link>
          </li>
        ))}
      </ul>
      {moreAt && (PRERENDER || limit < list.length) && (
        <div className="mt-10 flex justify-center" data-publish-at={pending(moreAt)}>
          <button type="button" onClick={() => setLimit(limit + STEP)} className="rounded-md border border-line bg-surface px-6 py-3 font-semibold hover:border-ink">
            Show more guides
          </button>
        </div>
      )}
    </div>
  );
}
