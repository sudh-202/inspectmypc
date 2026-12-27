/**
 * Forgiving name matching for the game search and the graphics card picker. Both sides go through the same steps, so
 * accents, apostrophes, punctuation, word order, roman numerals and common abbreviations don't matter:
 * "botw", "GTA V", "gta5" and "Grand Theft Auto V" all end up as comparable words.
 */

const ROMAN: Record<string, string> = {
  i: "1", ii: "2", iii: "3", iv: "4", v: "5", vi: "6", vii: "7", viii: "8", ix: "9", x: "10", xi: "11", xii: "12",
  xiii: "13", xiv: "14", xv: "15", xvi: "16",
};

/** Series short forms. A name that contains the long form also answers to the short one, and the other way round. */
const SHORT: [string, string][] = [
  ["gta", "grand theft auto"], ["re", "resident evil"], ["cod", "call of duty"], ["mw", "modern warfare"],
  ["bg", "baldurs gate"], ["rdr", "red dead redemption"], ["mh", "monster hunter"], ["ff", "final fantasy"],
  ["ac", "assassins creed"], ["bf", "battlefield"], ["bl", "borderlands"], ["kcd", "kingdom come deliverance"],
  ["mgs", "metal gear solid"], ["nfs", "need for speed"], ["poe", "path of exile"], ["fh", "forza horizon"],
  ["gow", "god of war"], ["tlou", "the last of us"], ["dmc", "devil may cry"], ["msfs", "microsoft flight simulator"],
  ["ets", "euro truck simulator"], ["ats", "american truck simulator"], ["eso", "the elder scrolls online"],
  ["tes", "the elder scrolls"], ["civ", "civilization"], ["tw", "total war"], ["wh", "warhammer"],
  ["ds", "dark souls"], ["er", "elden ring"], ["cp", "cyberpunk"], ["drg", "deep rock galactic"],
  ["fs", "farming simulator"], ["acc", "assetto corsa competizione"], ["sf", "street fighter"], ["ow", "overwatch"],
  ["dd", "dragons dogma"], ["sh", "silent hill"], ["jwe", "jurassic world evolution"], ["fnaf", "five nights at freddys"],
  ["nms", "no mans sky"], ["zzz", "zenless zone zero"], ["swtor", "star wars the old republic"],
  ["botw", "breath of the wild"], ["totk", "tears of the kingdom"], ["tw", "the witcher"],
];

/** Lower-case words without accents, apostrophes or punctuation; letters and digits are split ("rtx3060" = "rtx 3060"). */
export function words(s: string): string[] {
  return s
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[®™©]|\((?:r|tm)\)/g, "")
    .replace(/['’‘`´]/g, "")
    .replace(/&/g, " and ")
    .replace(/\b[a-z](?:\.[a-z]\b){2,}\.?/g, (m) => m.replace(/[^a-z]/g, "")) // S.T.A.L.K.E.R., R.E.P.O.
    .replace(/([a-z])(?=\d)/g, "$1 ").replace(/(\d)(?=[a-z])/g, "$1 ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim().split(" ").filter(Boolean);
}

const arabic = (w: string) => ROMAN[w] ?? w;
const SHORT_WORDS = SHORT.map(([s, l]) => ({ short: s, long: l.split(" ") }));

export interface Prepared { words: string[]; joined: string; extra: string[] }

export function prepare(name: string): Prepared {
  const w = words(name);
  const text = ` ${w.join(" ")} `;
  const extra: string[] = [];
  for (const { short, long } of SHORT_WORDS) {
    if (text.includes(` ${long.join(" ")} `)) extra.push(short);
    else if (w.includes(short)) extra.push(...long);
  }
  return { words: w, joined: w.join(""), extra };
}

/** Does query word `q` stand for name word `n`? A word may be cut short while typing; a number may not ("6" is not "60"). */
function hit(q: string, n: string, last: boolean) {
  if (q === n || arabic(q) === arabic(n)) return 2;
  if (!last || !n.startsWith(q)) return 0;
  return /^\d+$/.test(q) && q.length < 2 ? 0 : 1;
}

/** One typo: a wrong, missing, extra or swapped letter. */
function nearly(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1 || a.length < 5 || a[0] !== b[0] || /\d/.test(a)) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const ra = a.slice(i), rb = b.slice(i);
  return ra.slice(1) === rb.slice(1) || ra.slice(1) === rb || ra === rb.slice(1) || (ra[0] === rb[1] && ra[1] === rb[0] && ra.slice(2) === rb.slice(2));
}

/** How well a query fits a prepared name; 0 = not at all. Higher is better. */
export function score(query: string[], name: Prepared, typos = false): number {
  if (!query.length) return 0;
  const joined = query.join("");
  let total = 0;
  for (let i = 0; i < query.length; i++) {
    const last = i === query.length - 1;
    let best = 0;
    name.words.forEach((n, k) => { const h = hit(query[i], n, last); if (h) best = Math.max(best, h * 10 + (k === i ? 5 : 0)); });
    for (const n of name.extra) if (query[i] === n) best = Math.max(best, 18);
    if (!best && typos && name.words.some((n) => nearly(query[i], n))) best = 4;
    if (!best) {
      total = 0;
      break;
    }
    total += best;
  }
  if (!total) {
    // Words run together: "eldenring", "spiderman".
    if (joined.length < 4 || /^\d+$/.test(joined)) return 0;
    const at = name.joined.indexOf(joined);
    if (at < 0) return 0;
    total = at === 0 ? 14 : 8;
  }
  if (joined === name.joined) total += 100;
  // Between equal fits the shorter name is the closer one.
  return total + 5 / (1 + name.words.length);
}

/** Best matches first; ties keep the order of `items`. When nothing fits exactly, tries again allowing one typo per word. */
export function search<T>(q: string, items: { item: T; names: Prepared[] }[], max: number): { hits: T[]; fuzzy: boolean } {
  const query = words(q);
  for (const typos of [false, true]) {
    const hits = items
      .map(({ item, names }) => ({ item, s: Math.max(0, ...names.map((n) => score(query, n, typos))) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, max)
      .map((x) => x.item);
    if (hits.length) return { hits, fuzzy: typos };
  }
  return { hits: [], fuzzy: false };
}
