# Publishing guides

Every guide in `content/blog/` ships in every build, with a publish time. Until that time it does not exist
for visitors or search engines; at that time it appears by itself. Nothing rebuilds or redeploys.

## How it works

- `publishAt` (ISO UTC, e.g. `2026-12-13T05:30:00.000Z`) is in each guide's frontmatter. `publishDate`
  (YYYY-MM-DD) must be the same day. A guide without `publishAt` counts as published at 00:00 UTC on its date.
- The build renders all guides. Anything that could mention a not-yet-live guide is marked in the HTML
  (`data-publish-at`, `data-publish-link-at`, `data-guide-count`; see `components/Scheduled.tsx`). Lists that can no
  longer change, because every guide they can show is already out at build time, are written without markers.
- `npm run build` also writes `functions/_schedule.generated.ts` (slug, title, cover, publishAt for each guide).
  It is committed, and used only by the Cloudflare Pages Functions, never served.
- `scripts/gen-routes.mjs` runs at the end of `npm run build` and writes `out/_routes.json`: the addresses for which
  Cloudflare runs the middleware (see "Which requests run a function" below).
- `functions/_middleware.ts` runs on those requests with the current time. For guides whose time has not come
  it returns a real 404 (page and RSC payload), removes their cards and links from listings,
  home, related lists and tool pages, and drops them from `/sitemap.xml` and `/feed.xml`. After the time it does
  nothing, so the guide is simply there.
- `functions/feed/latest-guides.json.ts` serves `/feed/latest-guides.json?limit=6` (released guides only).
- `workers/scheduler/` is an hourly cron Worker that pings IndexNow (and optionally Google) for guides
  published in the last 70 minutes. Deploy it once (see its README). The key file is `public/<key>.txt`.

Client components that show guide lists apply the same time rule on their first render, so React hydrates
cleanly against the edge-modified HTML. Any new list or counter of guides must do the same: use
`slots()`, `GuideLinks` or `GuideCount` from `components/Scheduled.tsx`. The build fails if a page without markers
links to a guide that is still scheduled.

## Which requests run a function

Plain files are free and unlimited. Requests that run a Pages Function count against 100,000 a day, shared by every
site and Worker in the Cloudflare account. So the middleware must only see the addresses that need it:

- the page and RSC files of each guide that was still scheduled when the site was built
- pages whose HTML has a schedule marker (home, `/blog/`, and the tool pages and guides that will list or link to a
  scheduled guide)
- `/sitemap.xml` and `/feed.xml` while any guide is scheduled, and `/feed/latest-guides.json`
- addresses with a `%` escape or a double slash, so an odd spelling cannot get around the list

`npm run build` prints how many rules that takes. Cloudflare allows 100 rules of 100 characters. If the exact list is
longer, the script uses one rule for all of `/blog/`; that is still correct, but guide requests then count. The
build fails if even that does not fit.

Cover images are public before their guide is. Their addresses are in the page data of every list that will show
them, and Googlebot requested them and got 404s.

The list is fixed when the site is built. Guides still appear by themselves, but the pages they touched keep running
the middleware until the next deploy. Once a batch of guides is out, build and deploy once more: with nothing
scheduled, only `/feed/latest-guides.json` runs a function.

Do not add `public/_routes.json`. Use `components/Link.tsx` for links, not `next/link`: prefetching sends a request to
the page behind every visible link.

## Adding a guide

1. Write `content/blog/<slug>.md` with frontmatter (`title`, `description`, `publishDate`, `order`, `category`,
   `tools`, ...). Do not set `publishAt` by hand unless you want a specific time.
   Two optional fields connect a guide to the game pages:
   - `searchNames: ["GTA 6", "Grand Theft Auto VI"]`: the game search offers the guide for these names, and the guide
     is listed under "Coming soon and just announced" on `/can-my-gpu-run/`.
   - `games: ["resident-evil-requiem"]`: slugs from `data/games.json`. That game page links to the guide and the guide
     shows a card for the game page. An unknown slug stops the build.
   Both follow `publishAt` like every other mention of a guide.
   The guide shows under its frontmatter `category`, unless `data/guide-categories.json` puts its slug elsewhere (new
   game guides: add the slug there under "Upcoming games", and move it to "Can my PC run it" once the game is out).
2. `node scripts/schedule-posts.mjs --start YYYY-MM-DD` assigns `publishAt` (3 a day at 05:30, 13:30, 17:00 UTC)
   to every guide that has none and is not already live, in `order` order. Add `--dry-run` to preview.
3. `npm run build`, commit (including `functions/_schedule.generated.ts`), then deploy once:
   `npx wrangler pages deploy out --project-name inspectmypc --branch main`. Always deploy a fresh build: it holds the
   list of addresses that hide the new guides.

The guide goes live at its `publishAt`. To change a time, edit `publishAt` and `publishDate` and deploy again.
To pull a guide before its time, set `publishAt` to the future and deploy.

## Testing a date locally

```sh
npx wrangler pages dev out --port 8788 --binding SCHEDULE_NOW=2026-12-14T06:00:00Z
```

`SCHEDULE_NOW` overrides the clock (local testing only; do not set it in production).
