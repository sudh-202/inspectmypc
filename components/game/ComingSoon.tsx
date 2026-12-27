"use client";

import Link from "@/components/Link";
import { pending, slots } from "@/components/Scheduled";

interface Guide { slug: string; title: string; names: string[]; publishAt: string; image: string }

/** Guides about games without a requirements page yet, newest first. Not there at all while none is published. */
export default function ComingSoon({ guides }: { guides: Guide[] }) {
  const rows = slots(guides, "coming-soon", 0, 6);
  if (!rows.length) return null;
  const first = guides.reduce((a, b) => (a.publishAt <= b.publishAt ? a : b)).publishAt;
  return (
    <section className="mt-10" data-publish-at={pending(first)}>
      <h2 className="text-2xl leading-tight sm:text-3xl">Coming soon and just announced</h2>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {rows.map(({ item: g, attrs }) => (
          <li key={g.slug} className="min-w-0" {...attrs}>
            <Link href={`/blog/${g.slug}/`} className="group block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.image} alt="" width={1600} height={900} loading="lazy" className="aspect-[460/215] w-full rounded-xl border border-line object-cover transition-transform group-hover:-translate-y-0.5" />
              <span className="mt-1.5 block break-words text-sm leading-snug font-medium group-hover:text-accent">{g.names[0]}</span>
              <span className="mt-0.5 line-clamp-2 block text-xs text-muted">{g.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
