import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tools: string[];
  body: string; // markdown
  html: string;
  faqs: { q: string; a: string }[];
  words: number;
}

const DIR = path.join(process.cwd(), "content", "blog");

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
  return s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function plain(md: string) {
  return md
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_]{1,2}([^*_]+)[*_]{1,2}/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function extractFaqs(body: string) {
  const idx = body.search(/^## FAQ\s*$/m);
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

const marked = new Marked({
  gfm: true,
  renderer: {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      return `<h${depth} id="${slugify(text)}">${text}</h${depth}>\n`;
    },
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href) && !href.startsWith("https://inspectmypc.com");
      const t = title ? ` title="${title}"` : "";
      return external
        ? `<a href="${href}"${t} rel="noopener" target="_blank">${text}</a>`
        : `<a href="${href}"${t}>${text}</a>`;
    },
  },
});

let cache: Post[] | null = null;

export function getPosts(): Post[] {
  if (cache) return cache;
  if (!fs.existsSync(DIR)) return (cache = []);
  const posts = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const src = fs.readFileSync(path.join(DIR, f), "utf8");
      const { data, body } = parseFrontmatter(src);
      return {
        slug: f.replace(/\.md$/, ""),
        title: String(data.title ?? f),
        description: String(data.description ?? ""),
        date: String(data.date ?? "2026-12-05"),
        updated: data.updated ? String(data.updated) : undefined,
        tools: Array.isArray(data.tools) ? (data.tools as string[]) : [],
        body,
        html: marked.parse(body) as string,
        faqs: extractFaqs(body),
        words: plain(body).split(" ").length,
      } satisfies Post;
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
  return (cache = posts);
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug);
}

export function postsForTool(toolPath: string) {
  return getPosts().filter((p) => p.tools.includes(toolPath));
}
