// Renders an original 1600x900 feature image for every post in content/blog to public/images/blog/<slug>.webp.
// Each cover is a different illustration from components/art, picked by the post's topic, on a background
// colour, pattern and layout chosen from the slug. No stock or hotlinked images, and no title text (the page
// shows the title next to the image). Run: npx tsx scripts/blog-covers.tsx [--force]
import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import SpotArt, { type SpotName } from "../components/art/SpotArt";
import Pip, { type PipMood } from "../components/art/Pip";
import BenchScene from "../components/art/BenchScene";
import GameCover from "../components/art/GameCover";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const dir = path.join(root, "content", "blog");
const out = path.join(root, "public", "images", "blog");
fs.mkdirSync(out, { recursive: true });
const force = process.argv.includes("--force");

const LIGHT: Record<string, string> = { bg: "#e8e9ec", surface: "#f6f6f8", "surface-2": "#d9dbe0", ink: "#15161b", muted: "#555862", line: "#c6c9d0", accent: "#8a5700", signal: "#f5a800", "signal-ink": "#1c1300", ok: "#0a7a52", warn: "#b04a08", bad: "#b3261e" };
const DARK: Record<string, string> = { bg: "#111113", surface: "#19191d", "surface-2": "#222327", ink: "#ededf0", muted: "#9b9da6", line: "#2e2f35", accent: "#ffb81f", signal: "#ffb81f", "signal-ink": "#1c1300", ok: "#4fcf9b", warn: "#ff9a55", bad: "#ff7d70" };

type Bg = { fill: string; dark: boolean; pattern: string };
const BGS: Bg[] = [
  { fill: "#f5a800", dark: false, pattern: "#1c130022" },
  { fill: "#15161b", dark: true, pattern: "#ffffff14" },
  { fill: "#e8e9ec", dark: false, pattern: "#15161b14" },
  { fill: "#f0a58f", dark: false, pattern: "#15161b1a" },
  { fill: "#2a2c33", dark: true, pattern: "#ffffff12" },
  { fill: "#bfe3d2", dark: false, pattern: "#15161b14" },
  { fill: "#c9d2e3", dark: false, pattern: "#15161b14" },
  { fill: "#ffe3a3", dark: false, pattern: "#1c130022" },
  { fill: "#3a3d46", dark: true, pattern: "#ffffff12" },
  { fill: "#e07a5f", dark: false, pattern: "#15161b1f" },
  { fill: "#9fd3c7", dark: false, pattern: "#15161b14" },
  { fill: "#d9dbe0", dark: false, pattern: "#15161b14" },
];

function hash(s: string) { let x = 2166136261; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; }
function rng(seed: number) { let s = seed || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s ^= s >>> 16) >>> 0) / 4294967296); }

const TOPICS: [RegExp, SpotName][] = [
  [/vram|gpu|graphics card|nvidia|geforce|radeon|rtx|gtx/, "gpu"],
  [/cpu|processor|ryzen|intel|core i|cores|threads|chip/, "chip"],
  [/screen|pixel|monitor|display|refresh|hz|oled|burn-in|dead pixel|resolution/, "pixels"],
  [/console|ps5|playstation|xbox|switch|steam deck|handheld/, "console"],
  [/fps|frame|calculator|bottleneck/, "calculator"],
  [/benchmark|score|slow|speed|lag|stutter|throttl|temperature|overheat|stress/, "dial"],
  [/keyboard|mouse|keys|controller|polling/, "keys"],
  [/audio|mic|speaker|headphone|sound|webcam|camera/, "audio"],
  [/wifi|wi-fi|network|internet|ping|router|latency|ethernet/, "wifi"],
  [/vs |versus|compare|better|difference|worth/, "chip"],
];

const ALL: SpotName[] = ["dial", "pixels", "versus", "console", "chip", "gpu", "calculator", "keys", "audio", "wifi"];
function pick(slug: string, title: string, category: string): SpotName[] {
  const text = `${slug} ${title}`.toLowerCase();
  const hits = TOPICS.filter(([re]) => re.test(text)).map(([, n]) => n);
  const uniq = [...new Set(hits)];
  const base = category === "Consoles" ? ["console"] : [];
  const list = [...uniq, ...base] as SpotName[];
  // Always have a distinct secondary piece so near-identical topics (many GPU posts) still differ.
  const h = hash(slug);
  const rest = ALL.filter((n) => !list.includes(n));
  while (list.length < 2) list.push(rest.splice(h % rest.length, 1)[0]);
  return list;
}

function inner(el: React.ReactElement, theme: Record<string, string>) {
  return renderToStaticMarkup(el).replace(/var\(--([a-z0-9-]+)\)/g, (_, k) => theme[k] ?? "#808080");
}
/** Pull the children and viewBox out of a component's <svg> so it can be placed with a transform. */
function parts(el: React.ReactElement, theme: Record<string, string>) {
  const s = inner(el, theme);
  const vb = s.match(/viewBox="([^"]+)"/)![1].split(/\s+/).map(Number);
  const body = s.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<title>.*?<\/title>/g, "");
  return { vb, body: `<g fill="none">${body}</g>` };
}

function pattern(kind: number, c: string, r: () => number) {
  const W = 1600, H = 900;
  if (kind === 0) { // blueprint grid
    let s = ""; for (let x = 0; x <= W; x += 80) s += `<rect x="${x}" y="0" width="2" height="${H}" fill="${c}"/>`; for (let y = 0; y <= H; y += 80) s += `<rect x="0" y="${y}" width="${W}" height="2" fill="${c}"/>`; return s;
  }
  if (kind === 1) { // dots
    let s = ""; for (let x = 40; x < W; x += 56) for (let y = 40; y < H; y += 56) s += `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`; return s;
  }
  if (kind === 2) { // diagonal stripes
    let s = ""; for (let x = -H; x < W; x += 72) s += `<path d="M${x} ${H} L${x + H} 0" stroke="${c}" stroke-width="22"/>`; return s;
  }
  // big offset rings
  const cx = 300 + r() * 1000, cy = 150 + r() * 600;
  return [820, 640, 460].map((rad) => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="${c}" stroke-width="3"/>`).join("");
}

function place(el: { vb: number[]; body: string }, cx: number, cy: number, maxW: number, maxH: number, rot: number) {
  const [, , vw, vh] = el.vb;
  const k = Math.min(maxW / vw, maxH / vh);
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${k.toFixed(3)}) translate(${-(el.vb[0] + vw / 2)} ${-(el.vb[1] + vh / 2)})">${el.body}</g>`;
}

function cover(slug: string, title: string, category: string) {
  const r = rng(hash(slug));
  const bg = BGS[hash(slug + "bg") % BGS.length];
  const theme = bg.dark ? DARK : LIGHT;
  const names = pick(slug, title, category);
  const layout = hash(slug + "layout") % 5;
  const W = 1600, H = 900;
  const useGame = category === "Gaming" && hash(slug + "g") % 3 === 0;
  const useBench = !useGame && hash(slug + "b") % 8 === 0;
  const first = names[hash(slug + "f") % Math.min(2, names.length)];
  const second = names.find((n) => n !== first) ?? "dial";
  const main = useGame ? parts(<GameCover seed={slug} title={title} />, theme) : useBench ? parts(<BenchScene />, theme) : parts(<SpotArt name={first} />, theme);
  const side = parts(<SpotArt name={second} />, theme);
  const moods: PipMood[] = ["idle", "happy", "thinking", "wow"];
  const pip = parts(<Pip mood={moods[hash(slug + "m") % 4]} />, theme);
  const tilt = () => (r() - 0.5) * 7;
  let g = "";
  if (layout === 0) { // hero centre, Pip bottom-right
    g = place(main, 800, 450, 1250, 780, tilt()) + place(pip, 1380, 640, 420, 420, 0);
  } else if (layout === 1) { // main right, secondary small bottom-left
    g = place(side, 360, 620, 560, 360, -6 + tilt()) + place(main, 1000, 430, 1000, 720, tilt());
  } else if (layout === 2) { // two pieces side by side
    g = place(main, 520, 450, 860, 620, -3 + tilt()) + place(side, 1190, 470, 680, 440, 4 + tilt());
  } else if (layout === 3) { // oversized, bleeding off the edges, Pip peeking in
    g = place(main, 800, 470, 1700, 1000, tilt()) + place(pip, 230, 700, 380, 380, 0);
  } else { // main left, Pip large right
    g = place(main, 650, 440, 1050, 740, tilt()) + place(pip, 1340, 520, 560, 640, 0);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${bg.fill}"/>${pattern(hash(slug + "p") % 4, bg.pattern, r)}${g}</svg>`;
}

async function main() {
let made = 0;
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
  const slug = f.replace(/\.md$/, "");
  const dest = path.join(out, slug + ".webp");
  if (fs.existsSync(dest) && !force) continue;
  const src = fs.readFileSync(path.join(dir, f), "utf8");
  const fm = src.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const get = (k: string) => { const m = fm.match(new RegExp(`^${k}:\\s*(.*)$`, "m")); if (!m) return null; try { return JSON.parse(m[1]); } catch { return m[1].replace(/^["']|["']$/g, ""); } };
  if (get("image")) continue;
  const svg = cover(slug, String(get("title") ?? slug), String(get("category") ?? "How-to"));
  let q = 82, buf: Buffer;
  do { buf = await sharp(Buffer.from(svg), { density: 96 }).webp({ quality: q }).toBuffer(); q -= 8; } while (buf.length > 200 * 1024 && q > 40);
  fs.writeFileSync(dest, buf);
  made++;
}
console.log(`blog covers: ${made} rendered`);
}
main();
