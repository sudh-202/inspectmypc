# Publishing guides

Every guide in `content/blog/` ships in every build, with a publish time. Until that time it does not exist
for visitors or search engines; at that time it appears by itself. Nothing rebuilds or redeploys.

## How it works

- `publishAt` (ISO UTC, e.g. `2026-12-13T05:30:00.000Z`) is in each guide's frontmatter. `publishDate`
  (YYYY-MM-DD) must be the same day. A guide without `publishAt` counts as published at 00:00 UTC on its date.
- The build renders all guides. Anything that could mention a not-yet-live guide is marked in the HTML
  (`data-publish-at`, `data-publish-link-at`, `data-guide-count`; see `components/Scheduled.tsx`).
- `npm run build` also writes `functions/_schedule.generated.ts` (slug, title, cover, publishAt for each guide).
  It is committed, and used only by the Cloudflare Pages Functions, never served.
- `functions/_middleware.ts` runs on every request with the current time. For guides whose time has not come
  it returns a real 404 (page, RSC payload and cover image), removes their cards and links from listings,
  home, related lists and tool pages, and drops them from `/sitemap.xml` and `/feed.xml`. After the time it does
  nothing, so the guide is simply there.
- `functions/feed/latest-guides.json.ts` serves `/feed/latest-guides.json?limit=6` (released guides only).
- `workers/scheduler/` is an hourly cron Worker that pings IndexNow (and optionally Google) for guides
  published in the last 70 minutes. Deploy it once (see its README). The key file is `public/<key>.txt`.

Client components that show guide lists apply the same time rule on their first render, so React hydrates
cleanly against the edge-modified HTML. Any new list or counter of guides must do the same: use
`slots()`, `GuideLinks` or `GuideCount` from `components/Scheduled.tsx`.

## Adding a guide

1. Write `content/blog/<slug>.md` with frontmatter (`title`, `description`, `publishDate`, `order`, `category`,
   `tools`, ...). Do not set `publishAt` by hand unless you want a specific time.
2. `node scripts/schedule-posts.mjs --start YYYY-MM-DD` assigns `publishAt` (3 a day at 05:30, 13:30, 17:00 UTC)
   to every guide that has none and is not already live, in `order` order. Add `--dry-run` to preview.
3. `npm run build`, commit (including `functions/_schedule.generated.ts`), then deploy once:
   `npx wrangler pages deploy out --project-name inspectmypc --branch main`.

The guide goes live at its `publishAt`. To change a time, edit `publishAt` and `publishDate` and deploy again.
To pull a guide before its time, set `publishAt` to the future and deploy.

## Testing a date locally

```sh
npx wrangler pages dev out --port 8788 --binding SCHEDULE_NOW=2026-12-14T06:00:00Z
```

`SCHEDULE_NOW` overrides the clock (local testing only; do not set it in production).
