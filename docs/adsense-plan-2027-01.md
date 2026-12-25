# AdSense plan to 31 January 2027

Written 25 Dec 2026. Site: https://inspectmypc.com. Publisher id: `ca-pub-6831464091213653`.

Google refused the site on 21 Dec 2026 with "Low value content". The goal is a site that is ready, and a new
review request sent by **31 Jan 2027**. We promise the *submission*. We cannot promise that Google approves.
The review click, and every publish or deploy, needs the owner's yes.

**Calendar note.** The brief said weeks start Mon 29 Dec and Fridays are 2, 9, 16, 23, 30 Jan. The calendar says
25 Dec 2026 is a Friday. So the Mondays are 28 Dec, 4, 11, 18, 25 Jan, and the Fridays are 1, 8, 15, 22, 29 Jan.
31 Jan is a Sunday. This plan uses the real dates.

How this was checked (25 Dec): Google pages read as text (links below); the live site fetched with plain HTTP
requests; all 952 sitemap URLs fetched once each (status, `<h1>`, text size inside `<main>`). No ads were clicked.
Google Analytics, Search Console and Bing numbers: see part 3.

---

## 1. Google's rules, and where we stand

| # | Rule (page read) | What it asks | inspectmypc.com today |
|---|---|---|---|
| 1 | [AdSense eligibility](https://support.google.com/adsense/answer/9724) | Content must be "high-quality, original, and attract an audience". You must reach the site's HTML. Follow the Program policies. Age 18+. | **Partly.** Tools, about 60 guides and the data pages are real. About 760 template pages are near-copies (see 2). |
| 2 | [AdSense Program policies](https://support.google.com/adsense/answer/48182) | No ads on pages without content or built only to show ads. No asking for clicks. Ads must not look like navigation. Site must be easy to navigate. | **Partly.** Ad units are labelled "Advertisement", none are near buttons. But 413 pages (can-my-gpu-run) carry no ad unit while 248 CPU, 95 GPU and 70 compare pages do, and those are the thin ones. |
| 3 | [Content guidance (minimum content)](https://support.google.com/adsense/answer/10015918) | The page I read does not use the words "low value content". It asks for "enough unique content", no pages with little or no content, no doorway or keyword pages, no duplicate content within or across pages, clear navigation by topic. Fixes it names: add original material, expand or merge thin pages, shorten repeated text. | **Fix.** This is the page that explains our refusal. Template pages share 23–69% of their text. Branch `adsense-quality` addresses it. |
| 4 | [Google Publisher Policies: valuable inventory](https://support.google.com/publisherpolicies/answer/11112688) | No Google ads on screens without publisher content, with low-value content, unfinished pages, dead ends such as error screens, or "auto-generated content without manual review or curation". | **Fix.** Same pages as row 3. Also: guides and data pages must show a human reviewed them (part 2, item 9). |
| 5 | [Scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies) (Search spam policies) | "Large volumes of unoriginal, low-value content, however it's created". If you host it, exclude it from Search. Doorway pages (many similar pages funnelling to a few) and thin affiliate-style pages are listed too. | **Fix.** 758 near-copy pages built from Wikipedia and Steam tables is the pattern the page describes. Plan: Googlebot-only noindex and sitemap removal for the thin ones (branch `adsense-quality`). |
| 6 | [ads.txt](https://support.google.com/adsense/answer/9335564) | Do not serve Google ads on a domain that has ads.txt unless you are listed as an authorized seller. (That page does not give the line format; the owner's AdSense account shows it.) | **OK.** `/ads.txt` answers 200 `text/plain`, one line: `google.com, pub-6831464091213653, DIRECT, f08c47fec0942fa0`. Matches the owner's brief. |
| 7 | [EU/UK/Swiss consent](https://support.google.com/adsense/answer/13554116) | Publishers need a Google-certified consent platform (TCF) for personalised ads. Required for EEA and UK since 16 Jan 2024, Switzerland since 31 Jul 2024. Google's own "Privacy & messaging" European regulations message counts. Without a certified one, only non-personalised or limited ads. | **OK.** Google's own EU regulations message is published in AdSense (12 Dec 2026, 32 languages) and showed on the live site with `?fc=alwaysshow` (checked 25 Dec). Do not build a separate banner. |
| 8 | [How Google uses data in ads](https://policies.google.com/technologies/ads) | Background: Google ad systems use cookies and identifiers. Little publisher duty stated on this page. | Context only. Our privacy page must describe this truthfully (item 6). |

Not found in the pages I read: a minimum word count or minimum traffic. Google gives neither, so no number below is a "pass mark".

---

## 2. Site checklist

Status: **OK**, **Fix** (work item exists or is needed), **Owner** (only the owner can do it).

| # | Point | Finding (25 Dec) | Status | Fixed by |
|---|---|---|---|---|
| 1 | Original, useful content | Strong: 45 tool pages (median 846 words), 60 live guides (1,490–2,221 words, median 1,840), home 2,636 words. Weak: 758 template pages from public tables. | **Fix** | `adsense-quality` (kept pages get page-specific data) |
| 2 | Near-copy pages open to Google | can-my-gpu-run 412 pages, cpu 248, gpu 95, compare 70, consoles 10 (plus their index pages). All are open to Google and in the sitemap. Share of repeated text 23–69% (coordinator's figure). | **Fix** | `adsense-quality`: Googlebot-only noindex + sitemap removal for thin ones; keep ~127 games, ~half the GPUs, ~90 CPUs, all 71 compares, 11 consoles with added data |
| 3 | Clear menu | Header menu groups the 45 tools in 7 groups plus Compare, Games, Guides. Footer repeats it. Works, but it is long. | **OK** | — |
| 4 | About / Contact / Privacy / Terms exist, are linked in the footer, are real text | All four answer 200, all linked in the footer on every page. Real text, no placeholder: About 240 words, Contact 91 words, Privacy 505, Terms 243. Weak points: About names no person or team and does not say where the data comes from; Contact is only an email. | **Fix (small)** | Worker, same release as `adsense-quality`: add who runs the site, data sources (Wikipedia, Steam), how often they are updated, and a way to report a wrong spec |
| 5 | Empty or broken pages | 952 of 952 sitemap URLs answer 200 and have an `<h1>` and at least 329 words of main text (lowest: can-my-gpu-run/dota-2 329, cpu/fx-8350 467, gpu/arc-b570 550). **The two "empty" cpu/gpu pages the coordinator saw could not be found.** Nothing is empty by text or status. Most likely candidates are the sparsest records in `data/`: cpu `snapdragon-x2-plus-x2p-64-100`, `snapdragon-x-x1-26-100`, `snapdragon-x-elite-x1e-78-100`, `snapdragon-x-plus-x1p-64-100` (18 fields filled), gpu `radeon-rx-460`, `radeon-rx-540`, `radeon-rx-560`, `radeon-rx-590` (17 fields). They show "Not listed in source" for gaps. 13 requests timed out once and passed on retry (slow, not broken). | **Coordinator: send the two URLs** | Worker: sparse records either get filled or leave the sitemap |
| 6 | Privacy page truthful | **The live privacy page contradicts itself.** It has an "Advertising" section saying we show Google AdSense ads, and a second "Advertising" section saying "The site doesn't show ads at the moment." | **Fix (quick)** | Worker, same release. Delete the second section. |
| 7 | Cookie / consent message for EU/UK, covers ads | **OK.** Google's certified consent message is served by the AdSense tag; the dialog appeared on the live home page with `?fc=alwaysshow`. Analytics still loads before consent: optional later improvement. The privacy page contradicted itself (ads / no ads, promised prompt): fixed on branch `adsense-quality`. | **OK / Worker** | Check once more from an EEA IP after release. |
| 8 | ads.txt correct | Exact expected line, 200, plain text. | **OK** | — |
| 9 | Guides reviewed by a person | 70 guide files exist; 60 are live, 10 appear by 28 Dec. They look substantial, but I did not read them. Google's wording is about "auto-generated content without manual review or curation". | **Fix (check)** | Verifier: read 10 guides at random for repeated phrasing and wrong facts. Owner: say whether a person reviewed them. |
| 10 | Ads on pages without content | Ad units are in the HTML of tool, guide, cpu, gpu, compare and index pages (cpu 248, gpu 95, compare 70). Home and consoles have none. The loader script is on every page, so **Auto ads could still place ads on any page** if switched on in the account. | **Fix + Owner** | `adsense-quality`: no ad unit on the thin pages and (best) no loader there. Owner: check Auto ads and page exclusions in AdSense (needs sign-in). |
| 11 | robots / crawling | `robots.txt` allows all crawlers. Blocks AI-training bots, `Google-Extended` and `GoogleOther` only. Googlebot and the AdSense crawler are not blocked. Sitemap listed. | **OK** | — |
| 12 | Source credit for reused data | Data pages say they are built from a Wikipedia table (and Steam). Wikipedia text and tables carry a share-alike licence; check each page credits and links its source. | **Fix (check)** | Verifier |
| 13 | Guide schedule | 10 guides are still hidden today and appear by Mon 28 Dec. After that nothing is scheduled. | **Fix** | Worker: new genuine guides (part 4) |

---

## 3. Traffic baseline and target

### Baseline today

GA4 property 539980820, 28 days, 27 Nov – 24 Dec 2026. The Google Analytics tool in this session had no property id
set, so I could not re-run the queries. The numbers below are the coordinator's. Rows marked "to fill" need a re-pull.

| Measure | Value |
|---|---|
| Page views | 18,773 (about 670 a day) |
| Users | 8,724 |
| Top 5 pages | check-my-pc-specs 4,280; home 3,400; check-my-pc 2,303; check-my-pc-performance 2,033; gpu-detector 656. Together 12,672, which is 67.5% of all views |
| Template pages | game pages 94 pages, 588 views; gpu 29 pages, 163; compare 13 pages, 87; cpu 6 pages, 36. Together 874 views, 4.7% |
| Guides | 41 pages seen, 319 views |
| Main source | Bing (said by the coordinator). Split by channel: **to fill** (Coordinator, GA4: Sessions by default channel group) |

| Source | Status |
|---|---|
| Search Console | **Owner step.** The Claude browser pane is signed in to a Google account that has no access to `sc-domain:inspectmypc.com` ("Oops, you don't have access"). Sign in with the account that owns the property at https://search.google.com/search-console?resource_id=sc-domain%3Ainspectmypc.com, or share: 28-day clicks and impressions, and the Pages report (indexed / not indexed counts). |
| Bing Webmaster Tools | **Owner step.** Not signed in. Sign in at https://www.bing.com/webmasters/home, or share 28-day clicks, impressions and indexed pages. |

### Target for the 28 days ending Fri 29 Jan (reported Sat 30 Jan)

**22,000 page views in GA4 (about 790 a day, +17%).** Floor: do not fall below 18,773. Stretch: 25,000.

Why this size. We need about 4,100 more views, because the thin pages we hide lose up to about 870 (4.7%).

| Source of the gain | Views | Reason |
|---|---|---|
| Better titles and descriptions on the top 5 pages, plus a fix for pages with many impressions and few clicks | +1,000 | 12,672 views sit on five pages; 8% there is 1,000. |
| Guides get found: 60–70 live and indexed in Google, links from the check-my-pc pages and tool pages | +1,200 | Guides get 319 views now. Four times that is a normal result when pages start to be indexed. |
| Kept data pages indexed in Google after the clean-up | +900 | Few template pages are indexed or visited today; kept pages with real data should start. |
| Links from the top pages to related tools and guides (more pages per visit) | +1,000 | Top pages bring the visits; today most visits end there. |

What the number **is**: our own traffic goal, measured in GA4, to see whether the site is becoming more useful and
easier to find. What it is **not**: a Google rule. Google publishes no traffic minimum for AdSense, and a higher
number does not make approval more likely. It is not a promise. The late-December baseline may be low because of the
holidays (not measured). No bought or fake traffic, no link schemes, no mass-made pages.

Secondary targets, to be set once Search Console numbers are shared in week 1: Google clicks, Bing clicks, pages indexed
in Google (aim: most of the ~465 kept URLs indexed or at least crawled).

### Work items that raise it honestly

1. Submit the cleaned sitemap in Search Console and Bing after the release (Owner, with sign-in). IndexNow already runs for new guides.
2. Links from the check-my-pc, specs, performance and gpu-detector pages to the matching guides and tools (Worker).
3. New titles and meta descriptions for the top 10 pages, chosen from the queries in Search Console (Worker, after the numbers arrive).
4. New genuine guides: the schedule ends 28 Dec, so write about 6 more (two a week in weeks 2–4), each based on a real test or data. The owner approves each batch.
5. Merge or improve any page with impressions but under 1% clicks.

---

## 4. Plan by week

People: **W** worker, **V** verifier (a separate agent), **C** coordinator, **O** owner. Status: todo / doing / done / blocked.
Full tests, typecheck, lint and build run on GitHub Actions only; the Mac runs quick checks.

### Week 1, Mon 28 Dec: near-copy pages and the quick fixes

| Step | Who | Done when | Status |
|---|---|---|---|
| Thin template pages: Googlebot-only noindex, out of the sitemap, no ads; kept pages get page-specific data | W (`adsense-quality`) | Branch pushed; sample of 20 thin and 20 kept URLs shows the right meta tag, sitemap entry and ad markup | doing |
| Fix the privacy page contradiction; add data sources and owner info to About; make Contact useful | W (new small branch, not `adsense-quality`, or after it merges) | Live privacy text has one Advertising section; About names the data sources | todo |
| Find and fix the two "empty" cpu/gpu pages | C sends URLs, W fixes | Both URLs show full specs or leave the sitemap | blocked on URLs |
| GitHub Actions run: tests, typecheck, lint, build | V | All green on the final commit | todo |
| Independent check of the branch (counts, noindex, ads, links, sitemap total) | V | Written PASS with a repeatable script | todo |
| Approve the release | **O** | Owner says yes in chat | todo |
| Release, then sample 20 live URLs | C/V | Live pages match the branch | todo |

### Week 2, Mon 4 Jan: consent, indexing, kept pages

| Step | Who | Done when | Status |
|---|---|---|---|
| Submit the new sitemap in Search Console and Bing | **O** | Sitemap "Last read" date is after the release; discovered URLs about 465 | todo |
| Auto ads: paste the thin-page exclusion list (493 URLs) into AdSense Excluded pages; consent message already published | **O** | Thin URLs listed under Excluded pages; consent dialog shows with `?fc=alwaysshow` | todo |
| (Optional) Analytics waits for consent in EEA/UK/CH | W, V | No analytics call before consent for an EU visitor | optional |
| Search Console and Bing numbers shared; fill the baseline | O, C | Baseline table has no "to fill" rows | todo |
| Check 10 guides for human review quality | V | Notes on 10 guides, fixes listed | todo |
| Internal links from top pages to guides and tools | W | Each top-5 page links 3+ related guides/tools | todo |

### Week 3, Mon 11 Jan: better pages, more guides, traffic work

| Step | Who | Done when | Status |
|---|---|---|---|
| New titles and descriptions for the top 10 pages | W | Live titles changed; Search Console CTR watched from here | todo |
| 2 new genuine guides; owner approves | W, **O** | Both live, in sitemap, IndexNow sent | todo |
| Improve or merge pages with impressions but few clicks | W | List cleared | todo |
| Source credit and licence check on data pages | V | Every data page links its source | todo |

### Week 4, Mon 18 Jan: full check, earliest review request

| Step | Who | Done when | Status |
|---|---|---|---|
| 2 more guides (as week 3) | W, **O** | Live | todo |
| Full check by a separate verifier: all 952 → ~465 URLs status, one `<h1>`, text size, no ads on thin pages, consent message, ads.txt, About/Contact/Privacy/Terms, share of repeated text on kept pages | V | PASS written; fails go back to W | todo |
| Check Google has re-crawled (see below) | C | All three signs true | todo |
| **Request review in AdSense** (earliest) | **O** | Click done once; date written here | todo |

Signs that Google has seen the changes: (1) Search Console → URL Inspection on 10 sampled thin URLs shows "Excluded by
noindex" with a *last crawl* date after the release; (2) Pages report: the "Excluded by 'noindex' tag" count has risen and
the sitemap's discovered URLs fell to about 465; (3) `site:inspectmypc.com/cpu/` and `/can-my-gpu-run/` counts have
dropped. If not all three are true, wait; do not request early.

### Week 5, Mon 25 Jan: buffer and last date

| Step | Who | Done when | Status |
|---|---|---|---|
| Fix anything the full check or Google's crawl showed | W, V | Re-check PASS | todo |
| **Request review** if not done in week 4 (latest Fri 30 Jan) | **O** | Click done once. Not repeated: after a request, wait for Google's answer | todo |
| Final update and report | C | Friday table filled, message to owner | todo |

---

## Friday update (fill in each Friday; final one Sun 31 Jan)

| Date | Views, 28 days | Google clicks | Bing clicks | Indexed pages (Google) | Status line |
|---|---|---|---|---|---|
| Baseline (24 Dec) | 18,773 | owner to share | owner to share | owner to share | Refused 21 Dec, "Low value content" |
| Fri 1 Jan | | | | | |
| Fri 8 Jan | | | | | |
| Fri 15 Jan | | | | | |
| Fri 22 Jan | | | | | |
| Fri 29 Jan | | | | | |
| Sun 31 Jan (final) | | | | | |

---

## Owner steps

| By | Step | Why only the owner |
|---|---|---|
| Wed 30 Dec | Sign in to Search Console with the account that owns inspectmypc.com (the browser pane has a different account) or share the 28-day numbers | Sign-in |
| Wed 30 Dec | Sign in to Bing Webmaster Tools, or share its 28-day numbers | Sign-in |
| Fri 1 Jan | Say yes to publishing the `adsense-quality` release (after green GitHub Actions and a verifier PASS) | Publishing |
| Mon 4 Jan | Submit the new sitemap in Search Console and Bing after the release | Sign-in |
| Fri 8 Jan | In AdSense, paste the 493 thin URLs into Auto ads > Excluded pages (list file from the coordinator); keep Auto ads on | Account settings |
| Mon 11 Jan | Approve each batch of new guides before they go live (2 a week) | Publishing |
| Mon 18 Jan | Click "Request review" in AdSense once the full check passes (latest Fri 30 Jan) | Only the owner can click it |
