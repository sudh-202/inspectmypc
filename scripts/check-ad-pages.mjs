// Counts, per page type in the built site: pages with the AdSense script, ad slots, pages with a noindex, and sitemap
// entries. Runs in `postbuild`; by hand: node scripts/check-ad-pages.mjs [outDir] [--count]. Without --count it fails
// when a page that Google may not index (lib/indexTier.ts) loads the script, has a slot or is in the sitemap, when a
// template page that Google may index lacks the script, or when it finds no pages of either sort to look at.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const countOnly = args.includes("--count");
const out = path.resolve(args.find((a) => !a.startsWith("--")) ?? path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "out"));
const listed = new Set([...fs.readFileSync(path.join(out, "sitemap.xml"), "utf8").matchAll(/<loc>https:\/\/inspectmypc\.com([^<]*)<\/loc>/g)].map((m) => m[1]));

const TYPES = [["game", /^\/can-my-gpu-run\/./], ["CPU", /^\/cpu\/./], ["GPU", /^\/gpu\/./], ["CPU pair", /^\/compare\/cpu\/./], ["GPU pair", /^\/compare\/gpu\/./], ["console", /^\/consoles\/./], ["guide", /^\/blog\/./], ["other", /^/]];
const rows = Object.fromEntries(TYPES.map(([t]) => [t, { pages: 0, script: 0, "pages with slots": 0, slots: 0, "noindex Googlebot": 0, "noindex all": 0, sitemap: 0 }]));
const errors = [];
for (const file of fs.readdirSync(out, { recursive: true }).map(String)) {
  if (!file.endsWith(".html")) continue;
  const url = "/" + file.split(path.sep).join("/").replace(/index\.html$/, "");
  // The page data that Next puts in inline scripts repeats tags as text, so only real markup counts.
  const html = fs.readFileSync(path.join(out, file), "utf8").replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, "$1");
  const type = TYPES.find(([, re]) => re.test(url))[0];
  const script = /<script\b[^>]*src="[^"]*adsbygoogle\.js/.test(html);
  const slots = (html.match(/<ins\b[^>]*adsbygoogle/g) ?? []).length;
  const robots = (name) => new RegExp(`<meta name="${name}" content="[^"]*noindex`).test(html);
  const forGoogle = robots("googlebot"), forAll = robots("robots");
  const r = rows[type];
  r.pages++; r.slots += slots;
  if (script) r.script++;
  if (slots) r["pages with slots"]++;
  if (forGoogle) r["noindex Googlebot"]++;
  if (forAll) r["noindex all"]++;
  if (listed.has(url)) r.sitemap++;
  if (forGoogle && script) errors.push(`${url} is noindex for Googlebot but loads the AdSense script`);
  if (forGoogle && slots) errors.push(`${url} is noindex for Googlebot but has ${slots} ad slots`);
  if ((forGoogle || forAll) && listed.has(url)) errors.push(`${url} is noindex but in the sitemap`);
  if (!forGoogle && !forAll && !script) errors.push(`${url} may be indexed but has no AdSense script`);
}
console.table(rows);
if (countOnly) process.exit(0);
const sum = (k) => Object.values(rows).reduce((n, r) => n + r[k], 0);
if (!sum("noindex Googlebot") || !sum("script") || !sum("slots")) errors.push("found no noindex pages, scripts or slots at all: this check no longer reads the pages correctly");
if (errors.length) {
  console.error(`check-ad-pages: ${errors.length} problems\n` + errors.slice(0, 20).join("\n"));
  process.exit(1);
}
console.log("check-ad-pages: OK");
