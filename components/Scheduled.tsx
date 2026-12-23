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
 * On the server (the static build) anything still scheduled at build time is rendered with a marker and the edge
 * does the removing; what is already settled by then is rendered without one. In `next dev` there is no edge, so the server filters too.
 */
import Link from "@/components/Link";
import type { ReactNode } from "react";

export interface Timed { publishAt: string }

/** True while pre-rendering at build time: nothing is filtered, the edge does it. */
export const PRERENDER = typeof window === "undefined" && process.env.NODE_ENV === "production";

/**
 * Build time only: the value of a data-publish-* attribute, or undefined when `at` has already passed. A page that
 * ends up with no marker at all can never change, so scripts/gen-routes.mjs lets Cloudflare serve it as a plain file.
 */
export function pending(at: string | undefined, value = at): string | undefined {
  return PRERENDER && at && Date.parse(at) > Date.now() ? value : undefined;
}

/** Items that are released right now (all of them while pre-rendering at build time). */
export function released<T extends Timed>(items: T[]): T[] {
  if (PRERENDER) return items;
  const now = Date.now();
  return items.filter((i) => Date.parse(i.publishAt) <= now);
}

export interface Slot<T> { item: T; attrs: Record<string, string | undefined>; hidden: boolean }

/**
 * A window onto an ordered list: the released items from index `skip`, at most `max` of them.
 * `fold` marks released items beyond that many as `hidden` (a "show more" pager).
 *
 * Pre-rendering emits what the window can still need. Once `skip + max` guides are released, nothing further down
 * the list can ever move into it, so the rest is left out. If everything up to there is released, the window is
 * final and is written out plainly; otherwise every item carries data-publish-* attributes and the edge applies
 * the same window at request time.
 */
export function slots<T extends Timed>(items: T[], group: string, skip = 0, max = Infinity, fold = Infinity): Slot<T>[] {
  if (PRERENDER) {
    const live = (i: T) => !pending(i.publishAt);
    let n = 0;
    const last = items.findIndex((i) => live(i) && ++n === skip + max);
    const reach = last < 0 ? items : items.slice(0, last + 1);
    if (!reach.every(live)) {
      return reach.map((item) => ({
        item,
        attrs: {
          "data-publish-at": item.publishAt,
          "data-publish-group": group,
          "data-publish-skip": skip ? String(skip) : undefined,
          "data-publish-max": Number.isFinite(max) ? String(max) : undefined,
          "data-publish-fold": Number.isFinite(fold) ? String(fold) : undefined,
        },
        hidden: false,
      }));
    }
  }
  return released(items)
    .slice(skip, Number.isFinite(max) ? skip + max : undefined)
    .map((item, k) => ({ item, attrs: {}, hidden: k >= fold }));
}

/** Number of released guides (optionally in one category). The edge overwrites the text with the same number. */
export function GuideCount({ items, category }: { items: (Timed & { category?: string })[]; category?: string }) {
  const mine = items.filter((i) => !category || i.category === category);
  return <span data-guide-count={mine.some((i) => pending(i.publishAt)) ? category ?? "" : undefined}>{released(mine).length}</span>;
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
    <Tag className={wrapperClass} data-publish-at={pending(first)}>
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
