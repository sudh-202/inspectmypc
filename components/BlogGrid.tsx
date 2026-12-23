"use client";

import { useState } from "react";
import Link from "@/components/Link";
import { slots, released, pending, PRERENDER, type Timed } from "@/components/Scheduled";

export interface GridPost extends Timed {
  slug: string; title: string; description: string; image: string; imageAlt: string;
  category: string; dateLabel: string; date: string; minutes: number;
}

const STEP = 12;

/**
 * Lead story, category filter and a uniform card grid that grows 12 at a time, for the released guides only.
 * Scheduled guides are in the pre-rendered HTML but removed at the edge until their publishAt, and this
 * component applies the same rule on its first render (and on every "show more"), so a hidden guide can never
 * come back through the pager. Released cards beyond the first page stay in the HTML (hidden, not removed) so
 * their links remain crawlable.
 */
export default function BlogGrid({ posts, cats }: { posts: GridPost[]; cats: string[] }) {
  const [active, setActive] = useState("All");
  const [limit, setLimit] = useState(STEP);
  const live = released(posts);
  const rest = live.slice(1); // live[0] is the lead story
  const list = active === "All" ? rest : rest.filter((p) => p.category === active);
  const visible = new Set(list.slice(0, limit).map((p) => p.slug));
  const count = (c: string) => (c === "All" ? live.length : live.filter((p) => p.category === c).length);
  const lead = slots(posts, "blog-lead", 0, 1);
  const grid = slots(posts, "blog-grid", 1, Infinity, STEP);
  const tabs = ["All", ...cats].map((c) => ({ c, at: c === "All" ? undefined : posts.filter((p) => p.category === c).map((p) => p.publishAt).sort()[0] }));
  // The pager only exists once there are more released guides than fit on the first page (lead + STEP): that is
  // the moment the (STEP + 2)th oldest guide is released.
  const moreAt = posts.map((p) => p.publishAt).sort()[STEP + 1];
  const counting = (c: string) => posts.some((p) => (c === "All" || p.category === c) && pending(p.publishAt));
  const hasLive = (c: string) => c === "All" || PRERENDER || count(c) > 0;
  return (
    <div>
      {lead.map(({ item: p, attrs }) => (
        <Link key={p.slug} href={`/blog/${p.slug}/`} className="group mb-12 grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-[1.15fr_1fr]" {...attrs}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.imageAlt} width={1600} height={900} className="aspect-video h-full w-full object-cover" />
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="text-sm font-semibold text-accent">{p.category}</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight group-hover:text-accent sm:text-4xl">{p.title}</h2>
            <p className="mt-3 text-muted">{p.description}</p>
            <p className="mt-5 text-sm text-muted"><time dateTime={p.date}>{p.dateLabel}</time><span className="mx-1.5">/</span>{p.minutes} min read</p>
          </div>
        </Link>
      ))}
      <div role="tablist" aria-label="Guide categories" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {tabs.filter(({ c }) => hasLive(c)).map(({ c, at }) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => { setActive(c); setLimit(STEP); }}
            data-publish-at={pending(at)}
            className={`min-w-0 truncate rounded-full border px-4 py-2 text-sm font-semibold transition ${
              active === c ? "border-signal bg-signal text-signal-ink" : "border-line bg-surface text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {c} <span className="opacity-60" data-guide-count={!counting(c) ? undefined : c === "All" ? "" : c}>{count(c)}</span>
          </button>
        ))}
      </div>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {grid.map(({ item: p, attrs, hidden }) => (
          <li key={p.slug} hidden={PRERENDER ? hidden : !visible.has(p.slug)} data-cat={p.category} {...attrs}>
            <Link href={`/blog/${p.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.imageAlt} width={1600} height={900} loading="lazy" className="aspect-video w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm font-semibold text-accent">{p.category}</p>
                <h3 className="mt-1 text-lg font-bold leading-snug group-hover:text-accent">{p.title}</h3>
                <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <p className="mt-4 text-xs text-muted">
                  <time dateTime={p.date}>{p.dateLabel}</time>
                  <span className="mx-1.5">/</span>{p.minutes} min read
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {moreAt && (PRERENDER || limit < list.length) && (
        <div className="mt-8 flex justify-center" data-publish-at={pending(moreAt)}>
          <button onClick={() => setLimit(limit + STEP)} className="rounded-xl border border-line bg-surface px-6 py-3 font-semibold hover:border-ink">
            Show more guides
          </button>
        </div>
      )}
    </div>
  );
}
