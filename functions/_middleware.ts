/**
 * Scheduled publishing at the edge. The site is a static export that contains EVERY guide; this middleware
 * makes the ones whose publishAt is still in the future invisible, and they appear by themselves when the
 * time passes. No rebuild or deploy is involved.
 *
 *  1. Requests for a scheduled guide (/blog/<slug>/..., incl. RSC .txt and __next* files) get a real 404 with
 *     Cache-Control: no-store. Cover images are NOT hidden: their addresses are in the page data of every list that
 *     will show them, Googlebot requests what it reads there, and the 404s made up most of its crawl errors.
 *  2. HTML pages are streamed through HTMLRewriter:
 *       [data-publish-at]       removed while in the future. Optional list window on top of that:
 *                                 data-publish-group="g"  items of one list (released ones are counted in order)
 *                                 data-publish-skip="n"   drop the first n released ones
 *                                 data-publish-max="m"    keep at most m after the skip
 *                                 data-publish-fold="f"   released ones past the first f get the `hidden` attribute
 *       a[data-publish-link-at] unwrapped (text kept, link dropped) while in the future
 *       link[rel=preload]       removed when it preloads the cover of a scheduled guide
 *       [data-guide-count]      text replaced by the released count ("" = all guides, otherwise a category)
 *     components/Scheduled.tsx applies the SAME rules on the client so React hydrates cleanly.
 *  3. XML (sitemap.xml, feed.xml, any other feed) loses its <url>/<item>/<entry> blocks for scheduled guides.
 *  Anything else is passed through untouched.
 *
 * It only runs for the addresses in out/_routes.json, which scripts/gen-routes.mjs writes after each build: every run
 * counts against the account's free daily allowance. Something new that depends on the clock must be added there too.
 */
import { SCHEDULE } from "./_schedule.generated";
import { SITE, clock, isScheduled, type Env } from "./_shared";

const CATEGORY_TOTALS = new Map<string, number[]>();
for (const g of SCHEDULE) {
  const arr = CATEGORY_TOTALS.get(g.category) ?? [];
  arr.push(Date.parse(g.publishAt));
  CATEGORY_TOTALS.set(g.category, arr);
}

/** Slug of the guide a path belongs to (page, RSC payload, prefetch segment or cover image), if any. The cover
 *  case is for preload links in rewritten HTML. */
function guideSlug(pathname: string): string | null {
  let p = pathname;
  try { p = decodeURIComponent(p); } catch { /* keep raw */ }
  const m = p.replace(/\/{2,}/g, "/").match(/^\/(?:images\/)?blog\/([^/]+)/i);
  return m ? m[1].toLowerCase().replace(/\.[a-z0-9]+$/, "") : null;
}

async function notFound(env: Env, url: URL, request: Request): Promise<Response> {
  const headers = new Headers({ "Cache-Control": "no-store", "Content-Type": "text/plain; charset=utf-8" });
  const wantsHtml = /text\/html/.test(request.headers.get("accept") ?? "") || /\/$|\.html$/.test(url.pathname);
  if (wantsHtml) {
    try {
      const page = await env.ASSETS.fetch(new Request(new URL("/404.html", url), { headers: { accept: "text/html" } }));
      if (page.ok) {
        headers.set("Content-Type", "text/html; charset=utf-8");
        return new Response(request.method === "HEAD" ? null : await page.text(), { status: 404, headers });
      }
    } catch { /* fall through */ }
  }
  return new Response(request.method === "HEAD" ? null : "Not found", { status: 404, headers });
}

function rewriteHtml(res: Response, now: number): Response {
  const groups = new Map<string, number>();
  const rewriter = new HTMLRewriter()
    .on("[data-publish-at]", {
      element(el) {
        const at = Date.parse(el.getAttribute("data-publish-at") ?? "");
        if (at > now) return void el.remove();
        const group = el.getAttribute("data-publish-group");
        if (!group) return;
        const i = groups.get(group) ?? 0;
        groups.set(group, i + 1);
        const skip = Number(el.getAttribute("data-publish-skip") ?? 0);
        const max = Number(el.getAttribute("data-publish-max") ?? Infinity);
        if (i < skip || i >= skip + max) return void el.remove();
        const fold = el.getAttribute("data-publish-fold");
        if (fold !== null && i - skip >= Number(fold)) el.setAttribute("hidden", "");
      },
    })
    .on("a[data-publish-link-at]", {
      element(el) {
        if (Date.parse(el.getAttribute("data-publish-link-at") ?? "") > now) el.removeAndKeepContent();
      },
    })
    // React hoists <link rel="preload" as="image"> for eager <img>s, including covers of cards removed above.
    .on('link[rel="preload"]', {
      element(el) {
        let slug: string | null = null;
        try { slug = guideSlug(new URL(el.getAttribute("href") ?? "", SITE).pathname); } catch { /* not a URL */ }
        if (slug && isScheduled(slug, now)) el.remove();
      },
    })
    .on("[data-guide-count]", {
      element(el) {
        const cat = el.getAttribute("data-guide-count") ?? "";
        const times = cat ? CATEGORY_TOTALS.get(cat) ?? [] : SCHEDULE.map((g) => Date.parse(g.publishAt));
        el.setInnerContent(String(times.filter((t) => t <= now).length));
      },
    });
  return rewriter.transform(res);
}

function filterXml(xml: string, now: number): string {
  return xml.replace(/<(url|item|entry)\b[^>]*>[\s\S]*?<\/\1>\s*/g, (block) => {
    const m = block.match(/\/blog\/([a-z0-9-]+)\/?(?=["<\s])/);
    return m && isScheduled(m[1], now) ? "" : block;
  });
}

function fresh(res: Response, body: BodyInit | null): Response {
  const headers = new Headers(res.headers);
  for (const h of ["etag", "last-modified", "content-length", "content-encoding"]) headers.delete(h);
  headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  return new Response(body, { status: res.status, statusText: res.statusText, headers });
}

export const onRequest: PagesFunction<Env> = async ({ request, env, next }) => {
  const url = new URL(request.url);
  const now = clock(env);

  // Private build artefacts are never public, even if one ended up in the output by mistake.
  if (/^\/(schedule\.json|_schedule\.generated)/i.test(url.pathname)) return notFound(env, url, request);

  const slug = /^\/+images\//i.test(url.pathname) ? null : guideSlug(url.pathname);
  if (slug && isScheduled(slug, now)) return notFound(env, url, request);

  if (request.method !== "GET" && request.method !== "HEAD") return next();

  // Rewritten responses depend on the clock, so never let a conditional request revalidate a stale rewrite.
  const plain = new Headers(request.headers);
  plain.delete("if-none-match");
  plain.delete("if-modified-since");
  const res = await next(new Request(request, { headers: plain }));
  const type = res.headers.get("content-type") ?? "";

  if (res.status >= 300 && res.status < 400) return res;
  if (type.includes("text/html")) return fresh(res, rewriteHtml(res, now).body);
  if (/xml/.test(type)) return fresh(res, request.method === "HEAD" ? null : filterXml(await res.text(), now));
  return res;
};
