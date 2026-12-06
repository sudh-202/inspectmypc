// Tells IndexNow (Bing, Yandex, Seznam, Naver) about URLs that are new in this build.
// Usage: node scripts/indexnow.mjs <previous-sitemap.xml> <new-sitemap.xml>
// Needs INDEXNOW_KEY. Run only AFTER the new build is live, so the key file and pages exist.
import fs from "node:fs";

const HOST = "inspectmypc.com";
const key = process.env.INDEXNOW_KEY;
const [prevFile, nextFile] = process.argv.slice(2);
const locs = (f) => (f && fs.existsSync(f) ? [...fs.readFileSync(f, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]) : []);
const prev = new Set(locs(prevFile));
const fresh = locs(nextFile).filter((u) => !prev.has(u) && u.startsWith(`https://${HOST}/`));

if (!fresh.length) { console.log("indexnow: no new URLs"); process.exit(0); }
console.log(`indexnow: ${fresh.length} new URL(s)\n` + fresh.join("\n"));
if (!key) { console.log("indexnow: INDEXNOW_KEY not set, skipping submit"); process.exit(0); }
if (prev.size === 0) { console.log("indexnow: no previous sitemap to compare with, skipping submit"); process.exit(0); }

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: fresh.slice(0, 10000) }),
});
console.log(`indexnow: HTTP ${res.status}`);
if (res.status >= 400) process.exitCode = 1;
