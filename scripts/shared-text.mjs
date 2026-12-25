// Measures how much visible text is shared between template pages of one kind (word 5-gram shingles).
// Usage: node scripts/shared-text.mjs [outDir=out] [samples=5] [seed=1]
// For each kind: pick N random pages from the indexable set and N from the thin set (thin = no analysis section,
// so it stands in for the template before enrichment). Reports the mean share of a page's shingles that also
// appear in another sampled page of the same kind (all ordered pairs).
import fs from "node:fs";
import path from "node:path";

const out = process.argv[2] ?? "out";
const N = Number(process.argv[3] ?? 5);
let seed = Number(process.argv[4] ?? 1);
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const pick = (xs, n) => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
};

const sitemap = fs.readFileSync(path.join(out, "sitemap.xml"), "utf8");
const inMap = (u) => sitemap.includes(`<loc>https://${u}`) || sitemap.includes(u);
const kinds = { game: "can-my-gpu-run", gpu: "gpu", cpu: "cpu" };

function text(file) {
  let h = fs.readFileSync(file, "utf8");
  const m = h.match(/<main[\s\S]*?<\/main>/);
  if (m) h = m[0];
  h = h.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ");
  return h.toLowerCase().replace(/[^a-z0-9% .]+/g, " ").split(/\s+/).filter(Boolean);
}
function shingles(words) {
  const s = new Set();
  for (let i = 0; i + 5 <= words.length; i++) s.add(words.slice(i, i + 5).join(" "));
  return s;
}
function shared(files) {
  const S = files.map((f) => shingles(text(f)));
  let tot = 0, n = 0;
  for (let i = 0; i < S.length; i++) for (let j = 0; j < S.length; j++) {
    if (i === j || !S[i].size) continue;
    let c = 0;
    for (const x of S[i]) if (S[j].has(x)) c++;
    tot += c / S[i].size; n++;
  }
  return n ? tot / n : 0;
}

for (const [kind, dir] of Object.entries(kinds)) {
  const slugs = fs.readdirSync(path.join(out, dir), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  const ok = [], thin = [];
  for (const s of slugs) {
    const f = path.join(out, dir, s, "index.html");
    if (!fs.existsSync(f)) continue;
    (sitemap.includes(`/${dir}/${s}/</loc>`) ? ok : thin).push(f);
  }
  const a = shared(pick(ok, N)), b = shared(pick(thin, N));
  console.log(`${kind}: indexable ${ok.length}, thin ${thin.length}; shared text indexable pages ${(a * 100).toFixed(0)}%, thin/template-only pages ${(b * 100).toFixed(0)}%`);
}
