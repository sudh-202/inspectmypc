# Other languages: findings and plan (27 December 2026)

Status: proposal. Nothing is built; the owner has not decided yet.

**Order:** AdSense approval of the English site first, then a Japanese pilot, then German. The site was refused for "low value content" and had 39 of about 970 pages indexed, so more templated pages now would probably hurt.

**Today:** the site is English only (`lang="en"` in `app/layout.tsx`, no hreflang, no `/ja/` etc.). Floorin3D has a reusable language setup (`src/i18n/config.ts`, `scripts/check-dictionaries.mjs`), except for its redirect proxy.

| Language | Steam share, Nov 2026 | Ad price per click (weak source) | Verdict |
|---|---|---|---|
| Japanese | 2.27% | $0.14 | First; game checkers there are weak |
| German | 2.89% | $0.22-0.45 | Second; strong competition |
| Portuguese (Brazil), Spanish, French | 2.4-5.5% | $0.12-0.19 | Later |
| Korean | 1.30% | $0.10 | Later; Google 65%, Naver 21% |
| Swedish, Danish, Finnish, Norwegian, Dutch | 0.12-0.27% each | $0.26-0.45 | Later; pays well, very few people |
| Czech, Hungarian, Greek, Romanian, Hebrew and similar | up to 0.59% | $0.06-0.34 | Skip for now |
| Simplified Chinese | 21.90% | $0.11 | Skip: needs a Chinese licence and an Enterprise plan |
| Russian | 10.22% | $0.15 | Skip: Google paused ads to users in Russia |

Sources: Steam Hardware Survey (November 2026), worldpopulationreview.com CPC table (2023-24, contradicts itself on Germany), StatCounter. Verdicts are judgement from a few searches per language, not keyword volumes.

**Pilot:** 15 Japanese pages at `/ja/...`: ten tools, the games hub and four games (Monster Hunter Wilds, Elden Ring, FF VII Rebirth, PUBG). AI draft, fixed glossary, and a native Japanese reader approves every page; without that reader, do not publish. hreflang only where both versions exist; no automatic redirect.

**Limit:** Cloudflare Pages free plan allows 20,000 files and the site has about 9,700. One full extra language nearly fills it, so translate chosen pages, not everything.

**Judge after 6 weeks:** at least 10 of 15 indexed, rising impressions for Japanese searches, first clicks. Fewer than 5 indexed: stop.

**Check first:** which countries already visit (Analytics, not reachable from the coordinator's tools), and whether Naver Search Advisor is really registered (no sign of it on the site).
