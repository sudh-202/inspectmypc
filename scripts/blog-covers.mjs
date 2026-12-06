// Renders an original 1600x900 cover for every post in content/blog that doesn't have one yet,
// to public/images/blog/<slug>.webp. No stock or hotlinked images: each cover is drawn from the
// post's own title and category. Run: node scripts/blog-covers.mjs [--force]
import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og.js";
import React from "react";
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const h = React.createElement;
const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const dir = path.join(root, "content", "blog");
const out = path.join(root, "public", "images", "blog");
fs.mkdirSync(out, { recursive: true });
const force = process.argv.includes("--force");

const THEMES = {
  "How-to": { bg: "#e8e9ec", ink: "#15161b", muted: "#555862", accent: "#f5a800", line: "#c6c9d0" },
  Gaming: { bg: "#111113", ink: "#ededf0", muted: "#9b9da6", accent: "#ffb81f", line: "#2e2f35" },
  Consoles: { bg: "#19191d", ink: "#ededf0", muted: "#9b9da6", accent: "#4fcf9b", line: "#2e2f35" },
  Troubleshooting: { bg: "#e8e9ec", ink: "#15161b", muted: "#555862", accent: "#b04a08", line: "#c6c9d0" },
  "Hardware explained": { bg: "#d9dbe0", ink: "#15161b", muted: "#555862", accent: "#0a7a52", line: "#b3c3b9" },
};

function hash(s) {
  let x = 2166136261;
  for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619);
  return x >>> 0;
}
function rng(seed) {
  let s = seed || 1;
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s ^= s >>> 16) >>> 0) / 4294967296);
}

/** A deterministic "bench trace" for the slug: a noisy line with a few spikes, like a frame-time graph. */
function trace(slug, w, hgt) {
  const r = rng(hash(slug));
  const n = 64;
  let y = 0.5;
  const pts = [];
  for (let i = 0; i < n; i++) {
    y += (r() - 0.5) * 0.16;
    y = Math.min(0.85, Math.max(0.2, y));
    const spike = r() > 0.93 ? -(0.15 + r() * 0.25) : 0;
    pts.push(`${((i / (n - 1)) * w).toFixed(1)},${((y + spike) * hgt).toFixed(1)}`);
  }
  return pts.join(" ");
}

function cover({ title, category, slug }) {
  const t = THEMES[category] ?? THEMES["How-to"];
  const size = title.length > 62 ? 68 : title.length > 44 ? 80 : 94;
  const W = 1600, H = 900, GH = 250;
  const grid = [];
  for (let x = 0; x <= W; x += 80) grid.push(h("div", { key: "v" + x, style: { position: "absolute", left: x, top: 0, width: 1, height: H, background: t.line, opacity: 0.55 } }));
  for (let y = 0; y <= H; y += 80) grid.push(h("div", { key: "h" + y, style: { position: "absolute", left: 0, top: y, width: W, height: 1, background: t.line, opacity: 0.55 } }));
  return h("div", { style: { width: W, height: H, display: "flex", position: "relative", background: t.bg, color: t.ink, fontFamily: "sans-serif" } },
    ...grid,
    h("svg", { width: W, height: GH, viewBox: `0 0 ${W} ${GH}`, style: { position: "absolute", left: 0, bottom: 70 } },
      h("polyline", { points: trace(slug, W, GH), fill: "none", stroke: t.accent, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" })),
    h("div", { style: { position: "absolute", left: 0, top: 0, width: W, height: H, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "84px 96px 60px" } },
      h("div", { style: { display: "flex", flexDirection: "column" } },
        h("div", { style: { display: "flex", fontSize: 34, color: t.accent, fontWeight: 600 } }, category),
        h("div", { style: { display: "flex", marginTop: 26, fontSize: size, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2.5, maxWidth: 1320, background: t.bg, paddingRight: 24 } }, title)),
      h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 30, color: t.muted } },
        h("div", { style: { display: "flex", alignItems: "center", gap: 16, color: t.ink, fontWeight: 600, background: t.bg, padding: "6px 14px 6px 0" } },
          h("div", { style: { width: 44, height: 44, borderRadius: 10, background: t.ink, display: "flex", alignItems: "center", justifyContent: "center" } },
            h("div", { style: { width: 24, height: 17, borderRadius: 3, border: `4px solid ${t.bg}` } })),
          "InspectMyPC"),
        h("div", { style: { display: "flex", background: t.bg, padding: "6px 0 6px 14px" } }, "inspectmypc.com/blog"))));
}

let made = 0;
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
  const slug = f.replace(/\.md$/, "");
  const dest = path.join(out, slug + ".webp");
  if (fs.existsSync(dest) && !force) continue;
  const src = fs.readFileSync(path.join(dir, f), "utf8");
  const fm = src.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const get = (k) => { const m = fm.match(new RegExp(`^${k}:\\s*(.*)$`, "m")); if (!m) return null; try { return JSON.parse(m[1]); } catch { return m[1].replace(/^["']|["']$/g, ""); } };
  if (get("image")) continue; // post supplies its own local image
  const png = Buffer.from(await new ImageResponse(cover({ title: String(get("title") ?? slug), category: String(get("category") ?? "How-to"), slug }), { width: 1600, height: 900 }).arrayBuffer());
  let q = 82, buf;
  do { buf = await sharp(png).webp({ quality: q }).toBuffer(); q -= 8; } while (buf.length > 200 * 1024 && q > 40);
  fs.writeFileSync(dest, buf);
  made++;
}
console.log(`blog covers: ${made} rendered`);
