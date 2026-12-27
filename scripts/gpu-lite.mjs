// Builds data/gpus-lite.json (small client-side lookup) from data/gpus.json.
import fs from "node:fs";
const src = JSON.parse(fs.readFileSync(new URL("../data/gpus.json", import.meta.url)));
const lite = src.map((g) => ({
  slug: g.slug, name: g.name, vendor: g.vendor, fp32Gflops: g.fp32Gflops ?? null,
  memoryGB: g.memoryGB ?? null, perf: g.perf, rt: g.rt, architecture: g.architecture, aliases: g.aliases ?? [],
}));
fs.writeFileSync(new URL("../data/gpus-lite.json", import.meta.url), JSON.stringify(lite));
console.log(`gpus-lite.json: ${lite.length} GPUs`);
