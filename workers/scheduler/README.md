# inspectmypc-scheduler

Hourly cron Worker (`0 * * * *`). Guides publish themselves at the edge (see `docs/PUBLISHING.md`); this Worker
only tells search engines. Each run it reads `https://inspectmypc.com/feed/latest-guides.json?limit=20`, takes the
guides published in the last 70 minutes and submits them (plus `/blog/` and `/sitemap.xml`) to IndexNow.
Optional: set the secret `GOOGLE_SERVICE_ACCOUNT_JSON` to also call the Google Indexing API.

```sh
cd workers/scheduler
npx wrangler deploy            # one-time; no secrets needed
npx wrangler deploy --dry-run  # bundle check only
# optional Google Indexing API:
npx wrangler secret put GOOGLE_SERVICE_ACCOUNT_JSON
```

The IndexNow key comes from `lib/indexnow.ts` and must match `public/<key>.txt`.
