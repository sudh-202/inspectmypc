import { getPosts } from "@/lib/blog";
import { SITE_URL, abs } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS feed of every guide; functions/_middleware.ts drops the items whose publishAt is still in the future. */
export function GET() {
  const posts = getPosts();
  const items = posts
    .map(
      (p) => `<item><title>${esc(p.title)}</title><link>${abs(`/blog/${p.slug}/`)}</link><guid isPermaLink="true">${abs(`/blog/${p.slug}/`)}</guid><pubDate>${new Date(p.publishAt).toUTCString()}</pubDate><category>${esc(p.category)}</category><description>${esc(p.description)}</description></item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>InspectMyPC guides</title><link>${abs("/blog/")}</link><description>Guides to checking, testing and upgrading PC hardware.</description><language>en</language>
<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
