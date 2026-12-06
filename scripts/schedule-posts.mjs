// Assigns publishDate to unscheduled posts (publishDate "2099-01-01"), ordered by their `order`
// frontmatter. Usage: node scripts/schedule-posts.mjs --start 2026-12-10 --per-day 3 [--dry-run]
// Posts that already have a real date are left alone.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const start = arg("--start");
const perDay = Number(arg("--per-day", "3"));
const dry = process.argv.includes("--dry-run");
if (!/^\d{4}-\d{2}-\d{2}$/.test(start ?? "") || !(perDay >= 1)) {
  console.error("Usage: node scripts/schedule-posts.mjs --start YYYY-MM-DD --per-day 3 [--dry-run]");
  process.exit(1);
}
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "content", "blog");
const posts = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
  const src = fs.readFileSync(path.join(dir, f), "utf8");
  return { f, src, date: src.match(/^publishDate:\s*"?([\d-]+)"?/m)?.[1], order: Number(src.match(/^order:\s*(\d+)/m)?.[1] ?? 9999) };
}).filter((p) => p.date === "2099-01-01").sort((a, b) => a.order - b.order || a.f.localeCompare(b.f));

const d0 = new Date(start + "T00:00:00Z");
posts.forEach((p, i) => {
  const d = new Date(d0.getTime() + Math.floor(i / perDay) * 86400000).toISOString().slice(0, 10);
  console.log(d, p.f);
  if (!dry) fs.writeFileSync(path.join(dir, p.f), p.src.replace(/^publishDate:.*$/m, `publishDate: "${d}"`));
});
console.log(`${posts.length} posts ${dry ? "would be" : ""} scheduled, ${perDay}/day from ${start}`);
