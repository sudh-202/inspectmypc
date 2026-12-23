"use client";

import Link from "@/components/Link";
import { slots, type Timed } from "@/components/Scheduled";

export interface HomeGuide extends Timed { slug: string; title: string; description: string; image: string; category: string }

/** Lead story, two side stories and three more underneath: the six newest released guides. Every cell is filled. */
export function HomeFeature({ posts }: { posts: HomeGuide[] }) {
  const lead = slots(posts, "home-lead", 0, 1);
  const side = slots(posts, "home-side", 1, 2);
  const rest = slots(posts, "home-rest", 3, 3);
  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-12">
      {lead.map(({ item: p, attrs }) => (
        <Link key={p.slug} href={`/blog/${p.slug}/`} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface lg:col-span-7" {...attrs}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt="" width={1600} height={900} loading="lazy" className="aspect-[16/9] w-full object-cover" />
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="text-sm font-semibold text-accent">{p.category}</p>
            <h3 className="mt-1 text-2xl font-extrabold leading-tight group-hover:text-accent sm:text-3xl">{p.title}</h3>
            <p className="mt-2 line-clamp-3 text-muted">{p.description}</p>
          </div>
        </Link>
      ))}
      <div className="grid gap-5 lg:col-span-5 lg:grid-rows-2">
        {side.map(({ item: p, attrs }) => (
          <Link key={p.slug} href={`/blog/${p.slug}/`} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface sm:flex-row lg:flex-col xl:flex-row" {...attrs}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" width={1600} height={900} loading="lazy" className="aspect-[16/9] w-full object-cover sm:w-2/5 sm:aspect-auto lg:aspect-[16/9] lg:w-full xl:aspect-auto xl:w-2/5" />
            <div className="flex flex-1 flex-col justify-center p-5">
              <p className="text-sm font-semibold text-accent">{p.category}</p>
              <h3 className="mt-1 text-lg font-bold leading-snug group-hover:text-accent">{p.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-sm text-muted">{p.description}</p>
            </div>
          </Link>
        ))}
      </div>
      {rest.map(({ item: p, attrs }) => (
        <Link key={p.slug} href={`/blog/${p.slug}/`} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface lg:col-span-4" {...attrs}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt="" width={1600} height={900} loading="lazy" className="aspect-[16/9] w-full object-cover" />
          <div className="flex flex-1 flex-col p-5">
            <p className="text-sm font-semibold text-accent">{p.category}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug group-hover:text-accent">{p.title}</h3>
            <p className="mt-1.5 line-clamp-2 text-sm text-muted">{p.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** Sidebar list of the five newest released guides. */
export function HomeAside({ posts }: { posts: HomeGuide[] }) {
  return (
    <ul className="mt-3 divide-y divide-line">
      {slots(posts, "home-aside", 0, 5).map(({ item: p, attrs }) => (
        <li key={p.slug} {...attrs}>
          <Link href={`/blog/${p.slug}/`} className="group flex items-center gap-3 py-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" width={160} height={90} loading="lazy" className="aspect-[16/9] w-20 shrink-0 rounded-lg object-cover" />
            <span className="text-sm font-medium leading-snug group-hover:text-accent">{p.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
