# Deploying the rebuilt inspectmypc.com

The site is a static export (`output: "export"`, `trailingSlash: true`). `npm run build` writes everything to `out/`, including `_redirects`, `_headers` and `_routes.json` for Cloudflare Pages.

## How the live site is hosted today

- Cloudflare Pages project `inspectmypc` (the site also answers on `inspectmypc.pages.dev`).
- `github.com/sudh-202/inspectmypc` (public) holds only an initial commit, so the current site was most likely deployed by direct upload, not from git.
- The `CLOUDFLARE_API_TOKEN` in this machine's environment has no Pages permission (API error 10000), so nothing was deployed from here.

## Option A: direct upload (matches today's setup)

```bash
npm ci
npm run build
npx wrangler login            # or use a token with "Cloudflare Pages: Edit"
npx wrangler pages deploy out --project-name inspectmypc --branch main
```

Try it first as a preview: `--branch rebuild-site` gives a `rebuild-site.inspectmypc.pages.dev` URL without touching production.

## Option B: connect the GitHub repo

Push `rebuild-site` to `sudh-202/inspectmypc`, merge to `main`, then in Cloudflare: Pages → inspectmypc → Settings → Builds → connect the repo.

- Build command: `npm run build`
- Output directory: `out`
- Node version: 20 or newer (`NODE_VERSION` env var)

Note the repo is public, so the source will be public.

## Check after deploying

```bash
curl -sI https://inspectmypc.com/gpu-checker/        # 301 → /gpu-detector/
curl -sI https://inspectmypc.com/gpu-detector        # 308 → /gpu-detector/
curl -s https://inspectmypc.com/sitemap.xml | head
```

To see which requests run a function, start `npx wrangler pages deployment tail --project-name inspectmypc` and open `/about/` and `/cpu/`: neither may appear in it. `/` and `/blog/` do appear while guides are scheduled.

Redirects (all 301, with and without the slash):

| Old URL | New URL |
|---|---|
| /gpu-checker | /gpu-detector/ |
| /battery-health-check | /battery-checker/ |
| /windows-11-check | /windows-11-compatibility-check/ |
| /check-my-pc-health | /check-my-pc/ |
| /device-health-check | /check-my-pc/ |
| /device-report | /check-my-pc-specs/ |
| /internet-connection-check | /internet-speed-analysis/ |

If Cloudflare has a dashboard redirect rule or "Always use HTTPS / trailing slash" rule that fights these, remove it.

## Google Search Console (same day)

1. Sitemaps → resubmit `https://inspectmypc.com/sitemap.xml` (160 URLs).
2. URL Inspection → Request indexing for `/`, `/check-my-pc-specs/`, `/gpu-detector/`, `/ram-checker/`, `/check-my-pc-performance/`, `/browser-checker/`, `/check-my-pc/`, `/gpu/`, `/can-my-gpu-run/`, `/blog/`.
3. In two to four weeks, check Pages → "Not indexed" again. The old duplicates should move to "Page with redirect", which is expected.

## Before applying for AdSense

- EEA/UK/Swiss visitors need a Google-certified consent management platform (Privacy & messaging in AdSense offers one).
- Update `/privacy/` to describe ad cookies once ads are on (it currently says there are no ads).
- Add `ads.txt` to `public/` with the line AdSense gives you.

## Known gaps

- GPU data comes from Wikipedia via voidful/gpu-info-api. It has no Radeon RX 5000, RX 9000 or Vega cards; those show "not in our database" rather than a guess. Laptop GPUs match the desktop card with a "laptop version" flag.
- The old site's language selector was not carried over; the site is English only.
- GA4 per-page data wasn't available to the rebuild (no GA4 property ID set for the analytics tool), so merge decisions used the top-page list only.
- Game requirements were fetched from Steam on 2026-12-05. Re-run `scripts/fetch-game-reqs.py` to refresh or add games.

---

# Scheduled publishing

Guides publish themselves at the edge: no GitHub Actions, no daily rebuild, no manual deploy. See `docs/PUBLISHING.md` for how it works and how to add a guide.

Deploying the site is `npm run build` then `npx wrangler pages deploy out --project-name inspectmypc --branch main` (the `functions/` directory is bundled automatically). Run it from the repo root, and always build first: the build writes `out/_routes.json`, the short list of addresses that run a function. Everything else is a free static request. Deploy once more after the last scheduled guide is out, so that the list shrinks to one address. The optional IndexNow/Google pinger is a separate Worker, `workers/scheduler/`.
