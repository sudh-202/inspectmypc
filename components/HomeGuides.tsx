"use client";

import Link from "@/components/Link";
import { slots, type Timed } from "@/components/Scheduled";
import { usePopular } from "@/lib/region";

export interface HomeGuide extends Timed { slug: string; title: string; description: string; image: string; category: string; games: string[] }

/**
 * Lead story, three side stories and three more underneath: the seven newest released guides. Every cell is filled.
 * For a visitor who asked for their country's picks, guides about the games popular there come first.
 */
export function HomeFeature({ posts: newest }: { posts: HomeGuide[] }) {
  const popular = usePopular()?.country.games;
  const local = (p: HomeGuide) => p.games.some((g) => popular?.includes(g));
  const posts = popular ? [...newest.filter(local), ...newest.filter((p) => !local(p))] : newest;
  const lead = slots(posts, "home-lead", 0, 1);
  const side = slots(posts, "home-side", 1, 3);
  const rest = slots(posts, "home-rest", 4, 3);
  return (
    <div className="mt-8 grid gap-x-8 gap-y-10 lg:grid-cols-12">
      {lead.map(({ item: p, attrs }) => (
        <Link key={p.slug} href={`/blog/${p.slug}/`} className="group block lg:col-span-7" {...attrs}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt="" width={1600} height={900} loading="lazy" className="aspect-video w-full rounded-md object-cover" />
          <div className="mt-4">
            <p className="text-sm font-semibold text-accent">{p.category}</p>
            <h3 className="mt-1 text-2xl font-extrabold leading-tight decoration-signal decoration-[3px] underline-offset-4 group-hover:underline sm:text-3xl">{p.title}</h3>
            <p className="mt-2 line-clamp-3 text-muted">{p.description}</p>
          </div>
        </Link>
      ))}
      <div className="grid content-start gap-8 lg:col-span-5">
        {side.map(({ item: p, attrs }) => (
          <Link key={p.slug} href={`/blog/${p.slug}/`} className="group grid gap-3 sm:grid-cols-[2fr_3fr] sm:gap-5 lg:grid-cols-1 lg:gap-3 xl:grid-cols-2 xl:gap-5" {...attrs}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt="" width={1600} height={900} loading="lazy" className="aspect-video w-full rounded-md object-cover" />
            <div className="self-start">
              <p className="text-sm font-semibold text-accent">{p.category}</p>
              <h3 className="mt-1 text-lg font-bold leading-snug decoration-signal decoration-[3px] underline-offset-4 group-hover:underline">{p.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-sm text-muted">{p.description}</p>
            </div>
          </Link>
        ))}
      </div>
      {rest.map(({ item: p, attrs }) => (
        <Link key={p.slug} href={`/blog/${p.slug}/`} className="group block lg:col-span-4" {...attrs}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt="" width={1600} height={900} loading="lazy" className="aspect-video w-full rounded-md object-cover" />
          <div className="mt-3">
            <p className="text-sm font-semibold text-accent">{p.category}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug decoration-signal decoration-[3px] underline-offset-4 group-hover:underline">{p.title}</h3>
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
            <img src={p.image} alt="" width={160} height={90} loading="lazy" className="aspect-[16/9] w-20 shrink-0 rounded-md object-cover" />
            <span className="text-sm font-medium leading-snug group-hover:text-accent">{p.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
