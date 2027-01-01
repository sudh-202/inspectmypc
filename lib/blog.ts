import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import coverPhotos from "@/data/cover-photos.json";
import guideCategories from "@/data/guide-categories.json";

export interface TocItem { id: string; text: string }

interface CoverPhoto { alt: string; credits?: { author: string; licence: string; page: string }[] }
const COVERS = coverPhotos as Record<string, CoverPhoto>;

export interface Post {
  slug: string;
  title: string;
  description: string;
  /** ISO date (YYYY-MM-DD, UTC) of the publish day; always equals publishAt's date. */
  date: string;
  /** Full ISO UTC datetime when the guide goes live. Every guide ships in every build; the edge hides it until then. */
  publishAt: string;
  updated?: string;
  category: string;
  tools: string[];
  keywords: string[];
  related: string[];
  /** Game names this guide answers a search for, e.g. ["GTA 6", "Grand Theft Auto VI"]. Optional. */
  searchNames: string[];
  /** Slugs of the /can-my-gpu-run/ pages this guide belongs to; the two then link to each other. Optional. */
  games: string[];
  image: string;
  imageAlt: string;
  /** Photographers to name under the cover, where the licence asks for it (data/cover-photos.json). */
  imageCredits?: CoverPhoto["credits"];
  body: string; // markdown
  html: string;
  toc: TocItem[];
  faqs: { q: string; a: string }[];
  words: number;
}

const DIR = path.join(process.cwd(), "content", "blog");

/**
 * Scheduled publishing. Every guide is built into every deploy. Its publishAt decides when it becomes
 * visible: functions/_middleware.ts 404s it, drops it from listings, sitemap and feeds, and unwraps links
 * to it until that moment. Elements that must disappear carry data-publish-at / data-publish-link-at
 * (see components/Scheduled.tsx). A guide that is already out when the build runs needs no marker.
 */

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

function makeMarked(toc: TocItem[], publishAts: Map<string, string>) {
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
        // A link to a guide that doesn't exist becomes plain text. A link to a guide that is still
        // scheduled is marked with its publish time: the edge unwraps it until then, so no page ever
        // links to a 404.
        const m = href.match(/^\/blog\/([a-z0-9-]+)\/?$/);
        if (m) {
          const at = publishAts.get(m[1]);
          if (!at) return text;
          const t = title ? ` title="${title}"` : "";
          const marker = Date.parse(at) > Date.now() ? ` data-publish-link-at="${at}"` : "";
          return `<a href="${href}"${t}${marker}>${text}</a>`;
        }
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

function readFrontmatterDate(src: string) {
  const { data } = parseFrontmatter(src);
  const date = String(data.publishDate ?? data.date ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const at = data.publishAt ? String(data.publishAt) : `${date}T00:00:00.000Z`;
  return { date, at };
}

function loadAll(): Post[] {
  if (cache) return cache;
  if (!fs.existsSync(DIR)) return (cache = []);
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".md"));
  const publishAts = new Map<string, string>();
  for (const f of files) {
    const d = readFrontmatterDate(fs.readFileSync(path.join(DIR, f), "utf8"));
    if (!d) throw new Error(`${f}: publishDate must be YYYY-MM-DD`);
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/.test(d.at) || Number.isNaN(Date.parse(d.at))) throw new Error(`${f}: publishAt must be an ISO UTC datetime like 2026-12-13T05:30:00.000Z`);
    if (d.at.slice(0, 10) !== d.date) throw new Error(`${f}: publishAt (${d.at}) must fall on publishDate (${d.date})`);
    publishAts.set(f.replace(/\.md$/, ""), new Date(d.at).toISOString());
  }
  const posts = files
    .map((f) => {
      const slug = f.replace(/\.md$/, "");
      const src = fs.readFileSync(path.join(DIR, f), "utf8");
      const { data, body } = parseFrontmatter(src);
      const date = String(data.publishDate ?? data.date);
      const toc: TocItem[] = [];
      const html = prosCons(makeMarked(toc, publishAts).parse(body) as string);
      const cover = `/images/blog/${slug}.webp?v=4`;
      return {
        slug,
        title: String(data.title ?? slug),
        description: String(data.description ?? ""),
        date,
        publishAt: publishAts.get(slug)!,
        updated: data.updated ? String(data.updated) : undefined,
        category: guideCategory(slug, String(data.category ?? "How-to")),
        tools: arr(data.tools),
        keywords: arr(data.keywords),
        related: arr(data.related),
        searchNames: arr(data.searchNames),
        games: arr(data.games),
        image: String(data.image ?? cover),
        imageAlt: String(COVERS[slug]?.alt ?? data.imageAlt ?? `${data.title ?? slug}: InspectMyPC guide cover`),
        imageCredits: COVERS[slug]?.credits,
        body,
        html,
        toc: toc.filter((t) => !/^(faq|frequently asked questions)$/i.test(t.text)),
        faqs: extractFaqs(body),
        words: plain(body).split(" ").length,
      } satisfies Post;
    })
    .sort((a, b) => (a.publishAt < b.publishAt ? 1 : a.publishAt > b.publishAt ? -1 : a.title.localeCompare(b.title)));
  return (cache = posts);
}

/** Every guide in the build, newest publishAt first. Which ones are visible is decided at runtime by the edge. */
export function getPosts(): Post[] {
  return loadAll();
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug);
}

/** Guides that answer a game search, for GameSearch and the "Coming soon" row. Filter them by publishAt on the client. */
export function searchableGuides() {
  return getPosts()
    .filter((p) => p.searchNames.length)
    .map((p) => ({ slug: p.slug, title: p.title, names: p.searchNames, publishAt: p.publishAt, image: p.image }));
}

export function postsForGame(gameSlug: string) {
  return getPosts().filter((p) => p.games.includes(gameSlug));
}

export function postsForTool(toolPath: string) {
  return getPosts().filter((p) => p.tools.includes(toolPath));
}

/**
 * Related guides in order of preference. Returns many candidates (not just 4) because some may still be
 * scheduled: the page shows the first few that are released at view time (see GuideLinks).
 */
export function relatedPosts(p: Post, n = 30) {
  const pool = getPosts().filter((x) => x.slug !== p.slug);
  const picked = p.related.map((s) => pool.find((x) => x.slug === s)).filter(Boolean) as Post[];
  const score = (x: Post) => x.tools.filter((t) => p.tools.includes(t)).length * 2 + (x.category === p.category ? 1 : 0);
  const rest = pool.filter((x) => !picked.includes(x)).sort((a, b) => score(b) - score(a));
  return [...picked, ...rest].slice(0, n);
}

/**
 * The other guides of p's category, starting with the next older one and wrapping round. The first few released ones
 * are shown under the guide, so every guide is linked from its neighbours, not only from /blog/.
 */
export function categoryNeighbours(p: Post) {
  const same = getPosts().filter((x) => x.category === p.category);
  const i = same.findIndex((x) => x.slug === p.slug);
  return [...same.slice(i + 1), ...same.slice(0, i)].filter((x) => !p.related.includes(x.slug));
}

/** In the order the guides page shows them. */
export const CATEGORIES: string[] = guideCategories.order;

/** The category a guide is shown in: data/guide-categories.json first, then its frontmatter. */
function guideCategory(slug: string, frontmatter: string): string {
  const { bySlug, byFrontmatter } = guideCategories as { bySlug: Record<string, string>; byFrontmatter: Record<string, string> };
  const c = bySlug[slug] ?? byFrontmatter[frontmatter] ?? frontmatter;
  if (!CATEGORIES.includes(c)) throw new Error(`${slug}: unknown category "${c}" (see data/guide-categories.json)`);
  return c;
}

export function formatDate(d: string) {
  return new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
