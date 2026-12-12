"use client";

/**
 * Scheduled guides, client side.
 *
 * Every guide is in every build. At runtime functions/_middleware.ts rewrites the HTML so that guides whose
 * publishAt is in the future disappear (see that file for the attribute contract). React hydrates against
 * that rewritten HTML, so every list and counter that can contain a scheduled guide MUST be a client
 * component that applies exactly the same rule on its first render: keep items with publishAt <= Date.now().
 * Otherwise hydration would fail and React would re-render the hidden guides back in.
 *
 * On the server (the static build) there is no clock to trust, so everything is rendered and the edge does
 * the removing. In `next dev` there is no edge, so the server filters too.
 */
import Link from "next/link";
import type { ReactNode } from "react";

export interface Timed { publishAt: string }

/** True while pre-rendering at build time: nothing is filtered, the edge does it. */
export const PRERENDER = typeof window === "undefined" && process.env.NODE_ENV === "production";

/** Items that are released right now (all of them while pre-rendering at build time). */
export function released<T extends Timed>(items: T[]): T[] {
  if (PRERENDER) return items;
  const now = Date.now();
  return items.filter((i) => Date.parse(i.publishAt) <= now);
}

export interface Slot<T> { item: T; attrs: Record<string, string | undefined>; hidden: boolean }

/**
 * A window onto a newest-first list: the released items from index `skip`, at most `max` of them.
 * Pre-rendering emits every item with data-publish-* attributes so the edge can apply the same window;
 * `fold` marks released items beyond that many as `hidden` (a "show more" pager).
 */
export function slots<T extends Timed>(items: T[], group: string, skip = 0, max = Infinity, fold = Infinity): Slot<T>[] {
  const common = (i: T) => ({
    "data-publish-at": i.publishAt,
    "data-publish-group": group,
    "data-publish-skip": skip ? String(skip) : undefined,
    "data-publish-max": Number.isFinite(max) ? String(max) : undefined,
    "data-publish-fold": Number.isFinite(fold) ? String(fold) : undefined,
  });
  if (PRERENDER) return items.map((item) => ({ item, attrs: common(item), hidden: false }));
  return released(items)
    .slice(skip, Number.isFinite(max) ? skip + max : undefined)
    .map((item, k) => ({ item, attrs: common(item), hidden: k >= fold }));
}

/** Number of released guides (optionally in one category). The edge overwrites the text with the same number. */
export function GuideCount({ items, category }: { items: (Timed & { category?: string })[]; category?: string }) {
  const n = released(items).filter((i) => !category || i.category === category).length;
  return <span data-guide-count={category ?? ""}>{n}</span>;
}

export interface LinkItem extends Timed { slug: string; title: string }

/** A titled list of guide links showing the first `max` released ones. Renders nothing when none are released yet. */
export function GuideLinks({
  items, max, group, heading, as: Tag = "div", wrapperClass, headingClass, ulClass, liClass, linkClass, after,
}: {
  items: LinkItem[]; max: number; group: string; heading: string; as?: "div" | "section";
  wrapperClass?: string; headingClass?: string; ulClass?: string; liClass?: string; linkClass?: string; after?: ReactNode;
}) {
  const rows = slots(items, group, 0, max);
  if (!rows.length) return null;
  // The wrapper goes away with its last guide: it is released when the earliest of its guides is.
  const first = items.reduce((a, b) => (a.publishAt <= b.publishAt ? a : b)).publishAt;
  return (
    <Tag className={wrapperClass} data-publish-at={first}>
      <p className={headingClass}>{heading}</p>
      <ul className={ulClass}>
        {rows.map(({ item, attrs }) => (
          <li key={item.slug} className={liClass} {...attrs}>
            <Link href={`/blog/${item.slug}/`} className={linkClass}>{item.title}</Link>
          </li>
        ))}
      </ul>
      {after}
    </Tag>
  );
}
