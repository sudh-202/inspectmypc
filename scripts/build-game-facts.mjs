// Reads the raw Steam appdetails cache and writes a compact data/game-facts.json (facts only, no store text).
// Usage: node scripts/build-game-facts.mjs [cacheDir]   (cache: <appid>.json files, default on the external drive)
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2] ?? "/Volumes/External Storage/Downloads/inspectmypc-data/games";
const curated = new Set(JSON.parse(fs.readFileSync("data/curated-games.json", "utf8")));
const games = JSON.parse(fs.readFileSync("data/games.json", "utf8")).filter((g) => curated.has(g.slug));
const clean = (n) => n.replace(/\s*\([^)]*\)/g, "").replace(/[?!\s]+$/, "").trim();
const out = {};
for (const g of games) {
  const f = path.join(dir, `${g.steamAppId}.json`);
  if (!fs.existsSync(f)) continue;
  const raw = JSON.parse(fs.readFileSync(f, "utf8"))[String(g.steamAppId)];
  const d = raw?.success ? raw.data : null;
  if (!d) continue;
  const cats = (d.categories ?? []).map((c) => c.description);
  const has = (re) => cats.some((c) => re.test(c));
  out[g.slug] = {
    genres: (d.genres ?? []).map((x) => x.description).slice(0, 4),
    dev: (d.developers ?? []).map(clean).slice(0, 2),
    pub: (d.publishers ?? []).map(clean).slice(0, 2),
    released: d.release_date?.date ?? null,
    free: !!d.is_free,
    priceUsd: d.price_overview?.currency === "USD" ? d.price_overview.initial / 100 : null,
    platforms: ["windows", "mac", "linux"].filter((p) => d.platforms?.[p]),
    single: has(/^Single-player$/),
    multi: has(/^(Multi-player|Online PvP|Online Co-op|PvP|Co-op)$/i),
    coop: has(/co-op/i),
    controller: d.controller_support ?? null,
    langs: d.supported_languages ? d.supported_languages.split(",").length : null,
    achievements: d.achievements?.total ?? null,
  };
}
fs.writeFileSync("data/game-facts.json", JSON.stringify(out));
console.log(Object.keys(out).length, "of", games.length, "games,", fs.statSync("data/game-facts.json").size, "bytes");
