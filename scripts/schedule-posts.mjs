// Assigns publishAt (a full UTC datetime) to every guide that is not live yet, so it publishes itself.
//
//   node scripts/schedule-posts.mjs --start 2026-12-13 [--slots 05:30,13:30,17:00] [--dry-run]
//
// - Guides are taken in their `order` frontmatter order (then filename).
// - "Live" guides (already in https://inspectmypc.com/sitemap.xml, or listed via --live a,b,c / --live-file f)
//   are never touched.
// - Guides that already have a publishAt are left alone unless --reschedule is given.
// - Only the frontmatter publishDate/publishAt lines are written; bodies are never modified.
// - Slots are UTC times, one guide per slot, so --slots 05:30,13:30,17:00 means 3 guides a day.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const flag = (k) => process.argv.includes(k);
const start = arg("--start");
const slots = arg("--slots", "05:30,13:30,17:00").split(",").map((s) => s.trim());
const dry = flag("--dry-run");
const SITE = "https://inspectmypc.com";
if (!/^\d{4}-\d{2}-\d{2}$/.test(start ?? "") || !slots.length || slots.some((s) => !/^\d{2}:\d{2}$/.test(s))) {
  console.error("Usage: node scripts/schedule-posts.mjs --start YYYY-MM-DD [--slots 05:30,13:30,17:00] [--dry-run] [--reschedule] [--live a,b | --live-file f]");
  process.exit(1);
}

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "content", "blog");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));

async function liveSlugs() {
  if (arg("--live")) return new Set(arg("--live").split(",").filter(Boolean));
  if (arg("--live-file")) return new Set(fs.readFileSync(arg("--live-file"), "utf8").split(/\s+/).filter(Boolean));
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`Could not read the live sitemap (HTTP ${res.status}); pass --live or --live-file`);
  return new Set([...(await res.text()).matchAll(/<loc>[^<]*\/blog\/([a-z0-9-]+)\/<\/loc>/g)].map((m) => m[1]));
}
const live = await liveSlugs();

const posts = files
  .map((f) => {
    const src = fs.readFileSync(path.join(dir, f), "utf8");
    return {
      f,
      slug: f.replace(/\.md$/, ""),
      src,
      publishAt: src.match(/^publishAt:\s*"?([^"\n]+)"?/m)?.[1],
      order: Number(src.match(/^order:\s*(\d+)/m)?.[1] ?? 9999),
    };
  })
  .filter((p) => !live.has(p.slug) && (flag("--reschedule") || !p.publishAt))
  .sort((a, b) => a.order - b.order || a.f.localeCompare(b.f));

const d0 = Date.parse(start + "T00:00:00Z");
const rows = [];
posts.forEach((p, i) => {
  const day = new Date(d0 + Math.floor(i / slots.length) * 86400000).toISOString().slice(0, 10);
  const at = `${day}T${slots[i % slots.length]}:00.000Z`;
  rows.push([day, slots[i % slots.length], p.slug]);
  if (dry) return;
  let src = p.src;
  const head = src.match(/^---\n([\s\S]*?)\n---/)[1];
  let nh = head.replace(/^publishAt:.*\n?/m, "");
  nh = /^publishDate:/m.test(nh) ? nh.replace(/^publishDate:.*$/m, `publishDate: "${day}"\npublishAt: "${at}"`) : nh.replace(/^date:.*$/m, `date: "${day}"\npublishAt: "${at}"`);
  if (!/^publishAt:/m.test(nh)) throw new Error(`${p.f}: no publishDate/date line to anchor publishAt`);
  fs.writeFileSync(path.join(dir, p.f), src.replace(head, nh));
});

console.log("date        UTC    slug");
for (const [d, t, s] of rows) console.log(`${d}  ${t}  ${s}`);
console.log(`${rows.length} guide(s) ${dry ? "would be " : ""}scheduled (${live.size} already live, untouched), ${slots.length}/day from ${start}`);
