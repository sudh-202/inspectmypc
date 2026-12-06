import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

export interface TocItem { id: string; text: string }

export interface Post {
  slug: string;
  title: string;
  description: string;
  /** ISO date (YYYY-MM-DD, UTC). The post goes live on the first build on or after this date. */
  date: string;
  updated?: string;
  category: string;
  tools: string[];
  keywords: string[];
  related: string[];
  image: string;
  imageAlt: string;
  body: string; // markdown
  html: string;
  toc: TocItem[];
  faqs: { q: string; a: string }[];
  words: number;
  /** True when the publish date is still in the future (only built in preview mode). */
  scheduled: boolean;
}

const DIR = path.join(process.cwd(), "content", "blog");

/**
 * Publishing clock. Production builds include only posts whose publishDate is on or
 * before today (UTC). BUILD_DATE=YYYY-MM-DD overrides "today" (handy for testing a
 * schedule). SHOW_SCHEDULED=1 builds future posts too, marked as scheduled and noindexed:
 * use it only for preview deploys, never for production.
 */
export const TODAY = process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10);
export const SHOW_SCHEDULED = process.env.SHOW_SCHEDULED === "1";

function parseFrontmatter(src: string): { data: Record<string, unknown>; body: string } {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: src };
  const data: Record<string, unknown> = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (!kv) continue;
    const raw = kv[2].trim();
    try {
      data[kv[1]] = JSON.parse(raw);
    } catch {
      data[kv[1]] = raw.replace(/^["']|["']$/g, "");
    }
  }
  return { data, body: m[2] };
}

function slugify(s: string) {
  return s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function plain(md: string) {
  return md
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_]{1,2}([^*_]+)[*_]{1,2}/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function extractFaqs(body: string) {
  const idx = body.search(/^## (FAQ|Frequently asked questions)\s*$/im);
  if (idx < 0) return [];
  const section = body.slice(idx).split(/\n## /)[0];
  const out: { q: string; a: string }[] = [];
  const parts = section.split(/^### /m).slice(1);
  for (const p of parts) {
    const [q, ...rest] = p.split("\n");
    const a = plain(rest.join("\n"));
    if (q.trim() && a) out.push({ q: q.trim(), a });
  }
  return out;
}

function makeMarked(toc: TocItem[], visible: Set<string>) {
  const used = new Set<string>();
  return new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        let id = slugify(text) || "section";
        while (used.has(id)) id += "-2";
        used.add(id);
        if (depth === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, "") });
        return `<h${depth} id="${id}">${text}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        // A link to a guide that isn't live yet (or doesn't exist) becomes plain text, so a scheduled
        // post can never link to a 404 on the day it publishes.
        const m = href.match(/^\/blog\/([a-z0-9-]+)\/?$/);
        if (m && !visible.has(m[1])) return text;
        const external = /^https?:\/\//.test(href) && !href.startsWith("https://inspectmypc.com");
        const t = title ? ` title="${title}"` : "";
        return external
          ? `<a href="${href}"${t} rel="noopener" target="_blank">${text}</a>`
          : `<a href="${href}"${t}>${text}</a>`;
      },
      image({ href, title, text }) {
        // Only local images are allowed in posts (no hotlinking). Captions go on the next line in italics.
        if (!href.startsWith("/")) throw new Error(`Blog image must be local, got ${href}`);
        const t = title ? ` title="${title}"` : "";
        return `<img src="${href}" alt="${text}"${t} loading="lazy" decoding="async" width="1600" height="900">`;
      },
      table(token) {
        const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join("");
        const rows = token.rows.map((r) => `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`).join("\n");
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
    },
  });
}

/** Wrap a "### Pros" list followed by a "### Cons" list in a two-column box. */
function prosCons(html: string) {
  return html.replace(
    /<h3 id="(pros[^"]*)">([^<]*)<\/h3>\s*(<ul>[\s\S]*?<\/ul>)\s*<h3 id="(cons[^"]*)">([^<]*)<\/h3>\s*(<ul>[\s\S]*?<\/ul>)/g,
    (_m, pid, ptext, plist, cid, ctext, clist) =>
      `<div class="pros-cons"><div class="pros"><h3 id="${pid}">${ptext}</h3>${plist}</div><div class="cons"><h3 id="${cid}">${ctext}</h3>${clist}</div></div>`,
  );
}

function arr(v: unknown) {
  return Array.isArray(v) ? (v as unknown[]).map(String) : [];
}

let cache: Post[] | null = null;

function loadAll(): Post[] {
  if (cache) return cache;
  if (!fs.existsSync(DIR)) return (cache = []);
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".md"));
  const visible = new Set(
    files
      .filter((f) => {
        const d = fs.readFileSync(path.join(DIR, f), "utf8").match(/^(?:publishDate|date):\s*"?(\d{4}-\d{2}-\d{2})/m)?.[1] ?? "";
        return SHOW_SCHEDULED || (d !== "" && d <= TODAY);
      })
      .map((f) => f.replace(/\.md$/, "")),
  );
  const posts = files
    .map((f) => {
      const slug = f.replace(/\.md$/, "");
      const src = fs.readFileSync(path.join(DIR, f), "utf8");
      const { data, body } = parseFrontmatter(src);
      const date = String(data.publishDate ?? data.date ?? "");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`${f}: publishDate must be YYYY-MM-DD`);
      const toc: TocItem[] = [];
      const html = prosCons(makeMarked(toc, visible).parse(body) as string);
      const cover = `/images/blog/${slug}.webp?v=3`;
      return {
        slug,
        title: String(data.title ?? slug),
        description: String(data.description ?? ""),
        date,
        updated: data.updated ? String(data.updated) : undefined,
        category: String(data.category ?? "How-to"),
        tools: arr(data.tools),
        keywords: arr(data.keywords),
        related: arr(data.related),
        image: String(data.image ?? cover),
        imageAlt: String(data.imageAlt ?? `${data.title ?? slug}: InspectMyPC guide cover`),
        body,
        html,
        toc: toc.filter((t) => !/^(faq|frequently asked questions)$/i.test(t.text)),
        faqs: extractFaqs(body),
        words: plain(body).split(" ").length,
        scheduled: date > TODAY,
      } satisfies Post;
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
  return (cache = posts);
}

/** Posts that should exist in this build (published ones, plus scheduled ones in preview mode). */
export function getPosts(): Post[] {
  return loadAll().filter((p) => !p.scheduled || SHOW_SCHEDULED);
}

/** Published posts only: use for sitemap, feed and anything search engines read. */
export function getPublishedPosts(): Post[] {
  return loadAll().filter((p) => !p.scheduled);
}

/** Every post including future ones (for scripts and schedule checks). */
export function getAllPosts(): Post[] {
  return loadAll();
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug);
}

export function postsForTool(toolPath: string) {
  return getPublishedPosts().filter((p) => p.tools.includes(toolPath));
}

export function relatedPosts(p: Post, n = 4) {
  const pool = getPublishedPosts().filter((x) => x.slug !== p.slug);
  const picked = p.related.map((s) => pool.find((x) => x.slug === s)).filter(Boolean) as Post[];
  const score = (x: Post) => x.tools.filter((t) => p.tools.includes(t)).length * 2 + (x.category === p.category ? 1 : 0);
  const rest = pool.filter((x) => !picked.includes(x)).sort((a, b) => score(b) - score(a));
  return [...picked, ...rest].slice(0, n);
}

export const CATEGORIES = ["How-to", "Gaming", "Consoles", "Troubleshooting", "Hardware explained"];

export function formatDate(d: string) {
  return new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
