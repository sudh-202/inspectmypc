// Writes data/popular-by-country.json: which of our games sell best on Steam in each country, from Steam's public
// weekly top sellers (no key needed). By hand, about once a week, then build and deploy:
//   node scripts/fetch-popular-by-country.mjs
// Steam closes a week on Tuesday. The pages say "this week" only while the data is fresh (lib/region.ts).
//
// Only games in data/games.json count, matched by Steam app id. Games that Valve marks as adult are left out.
// A country with fewer than MIN_MATCHES of our games gets the worldwide list, marked `"list": "worldwide"`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const COUNTRIES = (
  "US CA GB IE AU NZ IN PK PH ID MY SG TH VN KR JP CN TW HK DE AT CH FR BE NL ES PT IT SE NO DK FI PL CZ RO UA TR " +
  "AE SA ZA BR MX AR CL CO"
).split(" ");
/** Names that need "the" in a sentence: "popular in the United States". */
const WITH_THE = new Set(["US", "GB", "PH", "NL", "AE"]);
const NAMES = { HK: "Hong Kong", TR: "Türkiye" };

const MAX_GAMES = 12;
const MIN_MATCHES = 4;
const RANKS = 100;
const PAUSE_MS = 2500;
/** Steam content descriptors: 3 = adult-only sexual content, 4 = frequent nudity or sexual content. */
const ADULT = [3, 4];

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ours = new Map(JSON.parse(fs.readFileSync(path.join(root, "data", "games.json"), "utf8")).map((g) => [g.steamAppId, g]));
const displayName = new Intl.DisplayNames("en", { type: "region" });
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

/** The weekly list of one country, or of the whole world without a code. Null when Steam has none. */
async function topSellers(code) {
  const input = { ...(code && { country_code: code }), page_count: RANKS, context: { language: "english", country_code: code || "US" } };
  const url = "https://api.steampowered.com/IStoreTopSellersService/GetWeeklyTopSellers/v1/?input_json=" + encodeURIComponent(JSON.stringify(input));
  for (let attempt = 1; ; attempt++) {
    await sleep(PAUSE_MS * attempt);
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; weekly-top-sellers-reader/1.0)" }, signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { response } = await res.json();
      if (response?.ranks?.length) return response;
      if (attempt >= 3) return null;
    } catch (e) {
      // An outage must not turn into "no list for this country", so it stops the script and the old file stays.
      if (attempt >= 3) throw new Error(`Steam did not answer for ${code || "worldwide"}: ${e.message}`);
    }
  }
}

function pick(list) {
  const slugs = [];
  for (const r of list?.ranks ?? []) {
    const game = ours.get(r.appid);
    if (!game || slugs.includes(game.slug)) continue;
    if ((r.item?.content_descriptorids ?? []).some((d) => ADULT.includes(d))) { console.log(`  left out as adult: ${game.name}`); continue; }
    slugs.push(game.slug);
  }
  return slugs.slice(0, MAX_GAMES);
}

const world = await topSellers("");
const worldwide = pick(world);
if (worldwide.length < MAX_GAMES) throw new Error(`only ${worldwide.length} of our games in the worldwide list`);

const countries = {};
for (const code of COUNTRIES) {
  const list = await topSellers(code);
  if (list && list.start_date !== world.start_date) throw new Error(`${code}: another week than the worldwide list, run again later`);
  const games = pick(list);
  const own = games.length >= MIN_MATCHES;
  const name = NAMES[code] ?? displayName.of(code);
  countries[code] = { name, inText: WITH_THE.has(code) ? `the ${name}` : name, matches: games.length, list: own ? "country" : "worldwide", games: own ? games : worldwide };
  console.log(`${code} ${name}: ${games.length} matches${list ? "" : ", Steam has no list"}${own ? "" : ", using the worldwide list"}`);
}

const used = new Set([...worldwide, ...Object.values(countries).flatMap((c) => c.games)]);
const games = Object.fromEntries([...ours.values()].filter((g) => used.has(g.slug)).map((g) => [g.slug, { name: g.name, steamAppId: g.steamAppId }]));
const data = {
  source: "Steam weekly top sellers, IStoreTopSellersService/GetWeeklyTopSellers",
  weekStart: new Date(world.start_date * 1000).toISOString().slice(0, 10),
  fetched: new Date().toISOString().slice(0, 10),
  worldwide, games, countries,
};
// One line per game and per country keeps the weekly diff readable.
const rows = (o) => "{\n" + Object.entries(o).map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n  }";
const json = `{\n${Object.entries(data).map(([k, v]) => `  ${JSON.stringify(k)}: ${k === "games" || k === "countries" ? rows(v) : JSON.stringify(v)}`).join(",\n")}\n}\n`;
JSON.parse(json);
fs.writeFileSync(path.join(root, "data", "popular-by-country.json"), json);
console.log(`week of ${data.weekStart}: ${Object.keys(countries).length} countries, ${used.size} games`);
