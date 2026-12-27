// Writes data/page-dates.json: the day each page's own files last changed in git, for app/sitemap.ts. Runs in `prebuild`.
//   pages: one entry per app/**/page.tsx, keyed by its route ("/about/", "/compare/cpu/[pair]/"). "Its own files" are the
//          page itself and the tool and home components it imports directly, not the shared header, footer or styles.
//   data:  the data files whose rows carry no date of their own.
// A file that is not committed yet counts as changed today. The result is committed: without git, or in a shallow
// clone where every file seems to be from the last commit, the committed dates are kept.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = path.join(root, "data", "page-dates.json");
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", env: { ...process.env, TZ: "UTC" }, stdio: ["ignore", "pipe", "ignore"] }).trim();

let usable = false;
try { usable = git("rev-parse", "--is-shallow-repository") === "false"; } catch { /* no git here */ }
if (!usable) {
  if (!fs.existsSync(target)) throw new Error("gen-page-dates: no full git history and no data/page-dates.json");
  console.log("gen-page-dates: no full git history, kept the committed dates");
  process.exit(0);
}

const today = new Date().toISOString().slice(0, 10);
const dirty = new Set(git("status", "--porcelain", "-uall", "-z").split("\0").filter(Boolean).map((l) => l.replace(/^[ MADRCU?!]{1,2} /, "")));
function lastChange(files) {
  if (files.some((f) => dirty.has(f))) return today;
  const day = git("log", "-1", "--date=format-local:%Y-%m-%d", "--format=%cd", "--", ...files);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new Error(`gen-page-dates: no date for ${files.join(", ")}`);
  return day;
}

const pages = {};
for (const file of fs.readdirSync(path.join(root, "app"), { recursive: true }).map(String).sort()) {
  if (path.basename(file) !== "page.tsx") continue;
  const src = fs.readFileSync(path.join(root, "app", file), "utf8");
  const own = [...src.matchAll(/from "@\/(components\/(?:tools|home)\/[^"]+)"/g)]
    .map((m) => [".tsx", ".ts"].map((x) => m[1] + x).find((f) => fs.existsSync(path.join(root, f))))
    .filter(Boolean);
  const dir = path.dirname(file).split(path.sep).join("/");
  pages[dir === "." ? "/" : `/${dir}/`] = lastChange([`app/${file.split(path.sep).join("/")}`, ...own]);
}
const data = Object.fromEntries(["cpus", "gpus", "consoles", "games"].map((n) => [n, lastChange([`data/${n}.json`])]));

fs.writeFileSync(target, JSON.stringify({ pages, data }, null, 1) + "\n");
console.log(`gen-page-dates: ${Object.keys(pages).length} pages`);
