// Writes out/_routes.json: the list of addresses for which Cloudflare runs functions/_middleware.ts. Every other
// request is served as a plain file, which is free and unlimited; each listed one counts against the 100,000 Pages
// Functions requests a day that the whole Cloudflare account shares. Runs in `postbuild`, on the finished output:
//
//   - every guide still scheduled now: its page, its RSC files and its cover (404 until its time)
//   - every page whose HTML still carries a schedule marker (see components/Scheduled.tsx)
//   - sitemap.xml and feed.xml while any guide is scheduled
//   - /feed/latest-guides.json, which is a function
//   - any address with a %-escape or a double slash, so an odd spelling of a listed address is not a way around it
//
// Cloudflare allows 100 rules of 100 characters each. When the exact list is too long, covers and then guides are
// collapsed into one rule each. The build fails if it still does not fit, or if a hidden guide could be seen.
// If out/_routes.json is missing, Cloudflare runs the middleware for everything: safe, but costly.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MAX_RULES = 100;
const MAX_LENGTH = 100;

// Cloudflare decodes %-escapes and merges double slashes when it looks up a file, but not when it matches a rule.
// The last one ends in ** because a rule that ends in /* also matches without that ending, here every address.
const ODD = ["/*%*", "//*", "/*//**"];

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");
const fail = (msg) => { throw new Error(`gen-routes: ${msg}`); };

const generated = fs.readFileSync(path.join(root, "functions", "_schedule.generated.ts"), "utf8");
const schedule = JSON.parse(generated.slice(generated.indexOf("= [") + 2, generated.lastIndexOf("]") + 1));
const scheduled = schedule.filter((g) => Date.parse(g.publishAt) > Date.now()).map((g) => g.slug);

const MARKER = /\sdata-(?:publish-at|publish-link-at|guide-count)="/;
const LINK = /(?:href|src)="(?:https:\/\/inspectmypc\.com)?\/(?:images\/)?blog\/([a-z0-9-]+)/g;
const hidden = new Set(scheduled);
const pages = [];
for (const file of fs.readdirSync(out, { recursive: true }).map(String)) {
  const name = path.basename(file);
  if (/^(schedule\.json|_schedule\.generated)/i.test(name)) fail(`private file in the output: out/${file}`);
  if (!name.endsWith(".html")) continue;
  const html = fs.readFileSync(path.join(out, file), "utf8");
  const url = "/" + file.split(path.sep).join("/").replace(/index\.html$/, "");
  if (MARKER.test(html)) {
    // 404.html answers for any missing address, so no list of addresses could cover it.
    if (!url.endsWith("/")) fail(`out/${file} lists scheduled guides but has no address of its own`);
    pages.push(url);
  } else if (!hidden.has(url.split("/")[2])) {
    const leak = [...html.matchAll(LINK)].find((m) => hidden.has(m[1]));
    if (leak) fail(`${url} shows the scheduled guide "${leak[1]}" without a marker; use components/Scheduled.tsx`);
  }
}

const isGuide = (p) => /^\/blog\/./.test(p);
const guides = [...scheduled.map((s) => `/blog/${s}*`), ...pages.filter((p) => isGuide(p) && !hidden.has(p.split("/")[2]))];
const covers = scheduled.map((s) => `/images/blog/${s}.*`);
const base = [
  "/feed/latest-guides.json",
  ...(scheduled.length ? ["/sitemap.xml", "/feed.xml"] : []),
  ...(scheduled.length || pages.length ? ODD : []),
  ...pages.filter((p) => !isGuide(p)).sort(),
];
const exclude = ["/_next/*"];
const fits = (include) => include.length + exclude.length <= MAX_RULES;

const include = [
  [...base, ...guides, ...covers],
  [...base, ...guides, "/images/blog/*"],
  [...base.filter((p) => p !== "/blog/"), "/blog/*", "/images/blog/*"],
].find(fits) ?? fail(`more than ${MAX_RULES} rules even with guides and covers collapsed (${base.length} other addresses)`);

const long = include.find((r) => r.length > MAX_LENGTH);
if (long) fail(`rule longer than ${MAX_LENGTH} characters, shorten the slug: ${long}`);

fs.writeFileSync(path.join(out, "_routes.json"), JSON.stringify({ version: 1, include, exclude }, null, 2) + "\n");
console.log(`gen-routes: ${include.length + exclude.length} of ${MAX_RULES} rules, ${pages.length} pages with scheduled content, ${scheduled.length} scheduled guides`);
