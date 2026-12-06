# Deploying the rebuilt inspectmypc.com

The site is a static export (`output: "export"`, `trailingSlash: true`). `npm run build` writes everything to `out/`, including `_redirects` and `_headers` for Cloudflare Pages.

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

# Scheduled publishing (phase 2)

Every post in `content/blog/` has a `publishDate`. A production build includes only posts whose date is today (UTC) or earlier, and future posts never appear in the sitemap, feed, listings, related links or search. Because the site is a static export, a post only goes live when the site is rebuilt and redeployed, so a daily job does that.

## How it works

1. `npm run build` runs `scripts/blog-covers.mjs` (makes any missing cover image), builds the site, and writes `out/sitemap.xml`.
2. The workflow (stored at `ops/publish.workflow.yml` until installed, see step 0 below) runs every day at 00:10 UTC (and on demand). It builds from `main`, compares the new sitemap with the live one, and deploys with `wrangler pages deploy out --project-name inspectmypc --branch main` only when URLs changed.
3. After deploying it sends the new URLs to IndexNow (Bing, Yandex), so Bing hears about them straight away.

Posts dated today go live at 00:10 UTC (about 5:40 AM India time, 7:10 PM US Eastern the day before, 11:10 AM Australian Eastern).

Dates are assigned with `node scripts/schedule-posts.mjs --start YYYY-MM-DD --per-day 3` (add `--dry-run` to preview). It only touches posts still dated `2099-01-01`.

## What the owner must set up (once)

I can't create credentials. These take about ten minutes.

0. **Install the workflow file.** GitHub refuses pushes that add `.github/workflows/` unless the token has the `workflow` scope, and the token used to push this branch doesn't have it. The file is therefore kept at `ops/publish.workflow.yml`. Either run `gh auth refresh -h github.com -s workflow` once (it opens a browser to approve), then `mkdir -p .github/workflows && git mv ops/publish.workflow.yml .github/workflows/publish.yml`, commit and push; or add the file in the GitHub web UI (Add file > Create new file, path `.github/workflows/publish.yml`, paste the contents).

1. **Cloudflare API token.** Cloudflare dashboard → My Profile → API Tokens → Create Token → Create Custom Token. Permission: Account / Cloudflare Pages / Edit. Account resources: include your account. Copy the token once.
2. **Account ID.** Cloudflare dashboard → Workers & Pages → the right-hand sidebar shows "Account ID".
3. **IndexNow key (optional but recommended).** Any 32 random hex characters, for example from `openssl rand -hex 16`. IndexNow has no sign-up; the key just has to match the file the build publishes at `https://inspectmypc.com/<key>.txt`.
4. **Add them to GitHub.** Repo `sudh-202/inspectmypc` → Settings → Secrets and variables → Actions → New repository secret: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, and `INDEXNOW_KEY`.
5. **Turn the schedule on.** Same page → Variables tab → New repository variable: `AUTO_PUBLISH` = `true`. Until this exists the daily job does nothing, so merging the code doesn't start publishing by accident.
6. **Test it once.** Actions tab → "Publish scheduled posts" → Run workflow. It should build, deploy and print the new URLs.

To pause publishing: delete the `AUTO_PUBLISH` variable (or set it to anything other than `true`).

## Alternative without GitHub Actions

Connect the Pages project to the GitHub repo (Pages → Settings → Builds), set build command `npm run build` and output `out`, then create a Deploy Hook and call it daily from any scheduler (a cron-job.org job is enough). The IndexNow step wouldn't run in that setup.
