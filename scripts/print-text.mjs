// Prints the generated text of game, GPU or CPU pages without a build, or measures how much of it the pages share.
// Usage: node scripts/print-text.mjs game resident-evil-requiem [more slugs] | node scripts/print-text.mjs game --overlap
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const res = await build({
  stdin: { contents: `export { gameAnalysis } from "@/lib/gameText"; export { gpuAnalysis, cpuAnalysis } from "@/lib/analysis"; export { GAMES, GPUS } from "@/lib/gpuData"; export { CPUS } from "@/lib/cpuData"; export { isIndexable } from "@/lib/indexTier";`, resolveDir: root, loader: "ts" },
  bundle: true, write: false, format: "esm", platform: "node", alias: { "@": root }, logLevel: "error",
});
const m = await import("data:text/javascript;base64," + Buffer.from(res.outputFiles[0].text).toString("base64"));
const [kind = "game", ...args] = process.argv.slice(2);
const all = { game: m.GAMES, gpu: m.GPUS, cpu: m.CPUS }[kind].filter((x) => m.isIndexable(kind, x.slug));
const make = { game: m.gameAnalysis, gpu: m.gpuAnalysis, cpu: m.cpuAnalysis }[kind];
const text = (x) => {
  const a = make(x);
  return [
    ...a.blocks.flatMap((b) => ["## " + b.heading, ...b.paras.map((p) => p.map((y) => (typeof y === "string" ? y : y.t)).join("")), ...(b.table?.rows.map((r) => "| " + r.join(" | ")) ?? [])]),
    ...a.faqs.flatMap((f) => ["Q: " + f.q, "A: " + f.a]),
  ].join("\n");
};
if (args[0] === "--overlap") {
  const S = all.map((x) => { const w = text(x).toLowerCase().replace(/[^a-z0-9% .]+/g, " ").split(/\s+/).filter(Boolean); return new Set(w.slice(4).map((_, i) => w.slice(i, i + 5).join(" "))); });
  let sum = 0, n = 0;
  for (const a of S) for (const b of S) if (a !== b) { let c = 0; for (const s of a) if (b.has(s)) c++; sum += c / a.size; n++; }
  console.log(`${kind}: ${all.length} pages, mean shared 5-grams ${((100 * sum) / n).toFixed(1)}%, mean ${Math.round(S.reduce((t, s) => t + s.size, 0) / S.length)} shingles`);
} else for (const x of all.filter((y) => !args.length || args.includes(y.slug))) console.log(`===== ${x.slug}\n${text(x)}\n`);
