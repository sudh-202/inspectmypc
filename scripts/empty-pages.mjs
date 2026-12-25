// Scans out/**/index.html for template pages (game, gpu, cpu, compare, console) with no <h1> or under 3 KB.
import fs from "node:fs";
import path from "node:path";
const out = process.argv[2] ?? "out";
const dirs = ["can-my-gpu-run", "gpu", "cpu", "compare/cpu", "compare/gpu", "consoles"];
let n = 0, bad = 0;
for (const d of dirs) {
  const base = path.join(out, d);
  if (!fs.existsSync(base)) continue;
  for (const e of fs.readdirSync(base, { withFileTypes: true })) {
    const f = path.join(base, e.name, "index.html");
    if (!e.isDirectory() || !fs.existsSync(f)) continue;
    n++;
    const html = fs.readFileSync(f, "utf8");
    const size = fs.statSync(f).size;
    if (!/<h1[\s>]/.test(html) || size < 3072) { bad++; console.log("EMPTY?", f, size, "bytes", /<h1[\s>]/.test(html) ? "" : "no h1"); }
  }
}
console.log(`scanned ${n} template pages, ${bad} suspicious`);
