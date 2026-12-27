// Checks the game data and the rules built on it, for every game. Runs in `prebuild`; by hand: npm run check:games
//   1. minimum never lists fewer cards than recommended, per brand and in total; game pages and GPU pages agree
//   2. the browser verdict is never better for recommended than for minimum, for every card and game
//   3. slugs in the alias list and the "Popular right now" row exist
//   4. every game in data/popular-by-country.json exists, without doubles
//   5. example searches find what they should, and nothing when they shouldn't
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const entry = `
export * from "@/lib/gpuData"; export * from "@/lib/gpuVerdict"; export * from "@/lib/gameAliases";
export * from "@/lib/popularGames"; export * from "@/lib/gameIndex"; export { search } from "@/lib/search"; export * from "@/lib/gpuPick";`;
const res = await build({
  stdin: { contents: entry, resolveDir: root, loader: "ts" }, bundle: true, write: false, format: "esm", platform: "node",
  alias: { "@": root }, logLevel: "error",
});
const m = await import("data:text/javascript;base64," + Buffer.from(res.outputFiles[0].text).toString("base64"));

const errors = [];
const total = (xs) => xs.reduce((n, x) => n + x.gpus.length, 0);

function countProblems(min, rec) {
  const out = [];
  for (const r of rec) {
    const a = min.find((x) => x.vendor === r.vendor);
    if (!a) out.push(`${r.vendor} is counted for recommended (${r.gpus.length}) but not for minimum`);
    else if (r.gpus.some((g) => !a.gpus.includes(g))) out.push(`${r.vendor}: a card meets recommended but not minimum`);
  }
  if (total(min) < total(rec)) out.push(`minimum ${total(min)} cards, recommended ${total(rec)}`);
  return out;
}
const raw = (tier) => Object.entries(m.gpusMeeting(tier)).map(([vendor, x]) => ({ vendor, ...x }));
let rawBad = 0;
for (const g of m.GAMES) {
  const { min, rec } = m.gameMeeting(g);
  for (const p of countProblems(min, rec)) errors.push(`${g.slug}: ${p}`);
  if (countProblems(raw(g.minimum), raw(g.recommended)).length) rawBad++;
}
// The unadjusted lists are known to have the problem, so a check that finds nothing there is broken.
if (!rawBad) errors.push("self-test: the count check finds no problem in the unadjusted lists");

const ref = (t, label, rt, slug) => t && { needsRt: rt, unsupported: m.UNSUPPORTED[slug]?.architectures ?? [], rtxOnly: !!m.UNSUPPORTED[slug]?.rtxOnly, label, ramGB: t.ramGB, vramGB: t.vramGB, refs: m.resolvedReqGpus(t).map((r) => r.gpu) };
const RANK = { unknown: -1, below: 0, borderline: 1, meets: 2 };
let verdicts = 0;
for (const card of m.GPUS.filter((x) => x.fp32Gflops)) {
  if (!card.rt) for (const x of m.gamesForGpu(card)) if (m.needsRt(x.game) && (x.min || x.rec)) errors.push(`${card.slug} / ${x.game.slug}: passes without ray tracing`);
  for (const x of m.gamesForGpu(card)) if (x.rec && !x.min) errors.push(`${card.slug} / ${x.game.slug}: meets recommended but not minimum`);
  for (const g of m.GAMES) {
    const v = m.judgeGame(card, { min: ref(g.minimum, "Minimum", m.needsRt(g), g.slug), rec: ref(g.recommended, "Recommended", m.needsRt(g), g.slug) });
    verdicts++;
    if (m.needsRt(g) && !card.rt && (!v.min?.noRt || v.min.verdict !== "below")) errors.push(`${card.slug} / ${g.slug}: needs ray tracing, got ${v.min?.verdict}`);
    if (v.min && v.rec && RANK[v.rec.verdict] > RANK[v.min.verdict]) errors.push(`${card.slug} / ${g.slug}: verdict ${v.min.verdict} minimum, ${v.rec.verdict} recommended`);
  }
}

for (const s of [...Object.keys(m.GAME_ALIASES), ...m.POPULAR_GAMES]) if (!m.gameBySlug(s)) errors.push(`unknown game slug: ${s}`);

const popular = JSON.parse(fs.readFileSync(path.join(root, "data", "popular-by-country.json"), "utf8"));
for (const [code, { games }] of [["worldwide", { games: popular.worldwide }], ...Object.entries(popular.countries)]) {
  if (games.length < 4 || new Set(games).size !== games.length) errors.push(`popular-by-country ${code}: too few games or doubles`);
  for (const s of games) if (!m.gameBySlug(s) || !popular.games[s]) errors.push(`popular-by-country ${code}: unknown game slug ${s}`);
}

// Ray tracing: the flag finds the games that require it, and the listed cards of those games have it.
for (const s of ["doom-the-dark-ages", "indiana-jones-and-the-great-circle", "gears-of-war-e-day"]) if (!m.needsRt(m.gameBySlug(s))) errors.push(`${s}: ray tracing requirement not found`);
for (const g of m.GAMES.filter(m.needsRt)) for (const x of [...m.gameMeeting(g).min, ...m.gameMeeting(g).rec]) if (x.gpus.some((c) => !c.rt)) errors.push(`${g.slug}: lists a card without ray tracing`);
for (const [s, want] of Object.entries({ "geforce-gtx-1080-ti": false, "geforce-gtx-1660-super": false, "radeon-rx-5700-xt": false, "radeon-rx-vega-64": false, "geforce-rtx-2060": true, "radeon-rx-6600": true })) if (m.gpuBySlug(s).rt !== want) errors.push(`${s}: rt should be ${want}`);

// Officially unsupported card families (Forza Horizon 6).
for (const [s, want] of Object.entries({ "geforce-gtx-970": true, "geforce-gtx-1070": true, "geforce-gtx-1080-ti": true, "radeon-rx-580": true, "radeon-rx-vega-56": true, "geforce-gtx-1650": false, "radeon-rx-5700-xt": false, "radeon-rx-6600": false })) {
  const x = m.gamesForGpu(m.gpuBySlug(s)).find((y) => y.game.slug === "forza-horizon-6");
  if (!x || (x.min === false) !== want) errors.push(`forza-horizon-6 / ${s}: ${want ? "should be ruled out" : "should pass the minimum"}`);
}

for (const s of ["geforce-gtx-1660-super", "geforce-gtx-1080-ti", "radeon-rx-5700-xt"]) {
  const x = m.gamesForGpu(m.gpuBySlug(s)).find((y) => y.game.slug === "final-fantasy-vii-rebirth");
  if (!x || x.min !== false) errors.push(`final-fantasy-vii-rebirth / ${s}: should be ruled out`);
}

// Known orderings of real gaming speed. ">" is faster, "~" is within 10%.
for (const line of [
  "radeon-rx-5700-xt > radeon-rx-vega-64", "radeon-rx-5700 > radeon-rx-vega-56", "radeon-rx-9060-xt < radeon-rx-6800-xt",
  "radeon-rx-9070 > radeon-rx-7800-xt", "geforce-rtx-3060 ~ radeon-rx-6600-xt", "radeon-rx-6800-xt > radeon-rx-6700-xt",
  "radeon-rx-7900-xtx > radeon-rx-9070-xt", "radeon-rx-vega-56 > radeon-rx-580", "geforce-gtx-1080-ti > geforce-gtx-1080",
  "geforce-rtx-2060 > geforce-gtx-1660-super", "geforce-rtx-3060-ti > geforce-rtx-3060", "geforce-rtx-4070 > geforce-rtx-4060-ti",
  "geforce-rtx-5070 > geforce-rtx-4070", "geforce-gtx-1060 > geforce-gtx-1050-ti", "radeon-rx-6600 > geforce-gtx-1660",
  "radeon-rx-7600 ~ geforce-rtx-4060", "radeon-rx-5700 > radeon-rx-580",
]) {
  const [a, op, b] = line.split(" ");
  const r = m.gpuBySlug(a).perf / m.gpuBySlug(b).perf;
  if (!(op === ">" ? r > 1 : op === "<" ? r < 1 : Math.abs(r - 1) <= 0.1)) errors.push(`speed order: ${line} (ratio ${r.toFixed(2)})`);
}

const past = "2020-01-01T00:00:00.000Z", future = "2999-01-01T00:00:00.000Z";
const guides = [
  { slug: "gta-6-guide", title: "GTA 6 on PC", names: ["GTA 6", "Grand Theft Auto VI"], publishAt: past },
  { slug: "secret-guide", title: "Secret", names: ["Secret Sequel 9"], publishAt: future },
];
const index = m.gameIndex(m.GAMES, guides);
const find = (q) => m.findGames(q, index, 6).hits.map((x) => x.slug);
const cases = {
  gta: "grand-theft-auto-v-enhanced|grand-theft-auto-v-legacy|gta-6-guide", "gta 5": "grand-theft-auto-v-enhanced|grand-theft-auto-v-legacy", "gta v": "grand-theft-auto-v-enhanced|grand-theft-auto-v-legacy",
  "gta 6": "gta-6-guide", gta6: "gta-6-guide", "grand theft auto vi": "gta-6-guide", re9: "resident-evil-requiem", "resident evil 9": "resident-evil-requiem",
  cod: "call-of-duty", "cod mw4": "call-of-duty-modern-warfare-4", warzone: "call-of-duty-warzone", bg3: "baldurs-gate-3", "baldurs gate iii": "baldurs-gate-3",
  "baldur's gate 3": "baldurs-gate-3", rdr2: "red-dead-redemption-2", "mh wilds": "monster-hunter-wilds", "wilds monster hunter": "monster-hunter-wilds",
  stalker: "s-t-a-l-k-e-r-2-heart-of-chornobyl", repo: "r-e-p-o", "god of war ragnarok": "god-of-war-ragnar-k", "ragnarök": "god-of-war-ragnar-k", eldenring: "elden-ring",
  cyberpnuk: "cyberpunk-2077", "cyberpunk 20": "cyberpunk-2077", "witcher 3": "the-witcher-3-wild-hunt-remastered", r6: "tom-clancys-rainbow-six-siege",
  spiderman: "marvels-spider-man-remastered", "doom dark ages": "doom-the-dark-ages", "civ 7": "sid-meiers-civilization-vii", poe2: "path-of-exile-2", kcd2: "kingdom-come-deliverance-ii",
  "fc 26": "ea-sports-fc-26", "bf6": "battlefield-6", "clair obscur": "clair-obscur-expedition-33", "schedule 1": "schedule-i", "forza horizon 6": "forza-horizon-6",
};
for (const [q, want] of Object.entries(cases)) {
  const got = find(q);
  if (!want.split("|").includes(got[0])) errors.push(`search "${q}": expected ${want}, got ${got.slice(0, 3).join(", ") || "nothing"}`);
}
for (const q of ["gta 7", "secret sequel 9", "secret sequel", "zzzzqq", "fortnite", "witcher 4", "half life 3"]) if (find(q).length) errors.push(`search "${q}": expected nothing, got ${find(q).join(", ")}`);

const card = (q) => m.findGpus(q, 5).map((g) => g.slug)[0];
for (const [q, want] of Object.entries({ 3060: "geforce-rtx-3060", "rtx3060 ti": "geforce-rtx-3060-ti", "rx 6600 xt": "radeon-rx-6600-xt", "1660 super": "geforce-gtx-1660-super", "gtx 1060": "geforce-gtx-1060", "arc b580": "arc-b580", "nvidia 4070": "geforce-rtx-4070", "4060 laptop": "geforce-rtx-4060" }))
  if (card(q) !== want) errors.push(`card search "${q}": expected ${want}, got ${card(q)}`);
if (card("rx 9999")) errors.push("card search: found a card that does not exist");

if (errors.length) {
  console.error(errors.slice(0, 40).join("\n"));
  throw new Error(`check-games: ${errors.length} problems`);
}
console.log(`check-games: ${m.GAMES.length} games (${rawBad} needed the minimum list completed), ${verdicts} verdicts, ${Object.keys(cases).length} searches: ok`);
