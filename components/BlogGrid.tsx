"use client";

import { useState } from "react";
import Link from "next/link";

export interface GridPost {
  slug: string; title: string; description: string; image: string; imageAlt: string;
  category: string; dateLabel: string; date: string; minutes: number; scheduled: boolean;
}

const STEP = 12;

/** Category filter plus a uniform card grid that grows 12 at a time. Every card stays in the HTML (hidden, not removed) so all guide links remain crawlable. */
export default function BlogGrid({ posts, cats }: { posts: GridPost[]; cats: string[] }) {
  const [active, setActive] = useState("All");
  const [limit, setLimit] = useState(STEP);
  const list = active === "All" ? posts : posts.filter((p) => p.category === active);
  const visible = new Set(list.slice(0, limit).map((p) => p.slug));
  const count = (c: string) => (c === "All" ? posts.length : posts.filter((p) => p.category === c).length);
  return (
    <div>
      <div role="tablist" aria-label="Guide categories" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {["All", ...cats].map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => { setActive(c); setLimit(STEP); }}
            className={`min-w-0 truncate rounded-full border px-4 py-2 text-sm font-semibold transition ${
              active === c ? "border-signal bg-signal text-signal-ink" : "border-line bg-surface text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {c} <span className="opacity-60">{count(c)}</span>
          </button>
        ))}
      </div>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <li key={p.slug} hidden={!visible.has(p.slug)}>
            <Link href={`/blog/${p.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition hover:-translate-y-0.5 hover:border-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.imageAlt} width={1600} height={900} loading="lazy" className="aspect-video w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm font-semibold text-accent">{p.category}</p>
                <h3 className="mt-1 text-lg font-bold leading-snug group-hover:text-accent">{p.title}</h3>
                <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <p className="mt-4 text-xs text-muted">
                  {p.scheduled ? <span className="text-warn">Scheduled for {p.dateLabel}</span> : <time dateTime={p.date}>{p.dateLabel}</time>}
                  <span className="mx-1.5">/</span>{p.minutes} min read
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {limit < list.length && (
        <div className="mt-8 flex justify-center">
          <button onClick={() => setLimit(limit + STEP)} className="rounded-xl border border-line bg-surface px-6 py-3 font-semibold hover:border-ink">
            Show more guides ({list.length - limit} left)
          </button>
        </div>
      )}
    </div>
  );
}
