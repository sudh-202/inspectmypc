// Renders the PWA icons from the chip-and-trace mark (same drawing as public/favicon.svg).
// Run once after changing the mark: node scripts/icons.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const mark = (stroke = 8) => `
    <g stroke="#ededf0" stroke-width="${stroke}" stroke-linecap="round">
      <path d="M40 8 V20 M60 8 V20 M80 8 V20"/>
      <path d="M40 100 V112 M60 100 V112 M80 100 V112"/>
      <path d="M8 40 H20 M8 60 H20 M8 80 H20"/>
      <path d="M100 40 H112 M100 60 H112 M100 80 H112"/>
    </g>
    <rect x="21" y="21" width="78" height="78" rx="16" fill="#ffb81f" stroke="#1c1300" stroke-width="6"/>
    <path d="M34 64 H48 L55 44 L66 82 L73 60 H86" stroke="#1c1300" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="34" cy="34" r="5" fill="#1c1300"/>`;

// Regular icon: rounded graphite tile, mark at 80%.
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
  <rect width="120" height="120" rx="26" fill="#15161b"/>
  <g transform="translate(12 12) scale(0.8)">${mark()}</g>
</svg>`;

// Maskable: full-bleed square, mark inside the 80% safe zone (60% here for margin).
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
  <rect width="120" height="120" fill="#15161b"/>
  <g transform="translate(24 24) scale(0.6)">${mark()}</g>
</svg>`;

const out = new URL("../public/icons/", import.meta.url);
await sharp(Buffer.from(icon), { density: 600 }).resize(192, 192).png().toFile(fileURLToPath(new URL("icon-192.png", out)));
await sharp(Buffer.from(icon), { density: 600 }).resize(512, 512).png().toFile(fileURLToPath(new URL("icon-512.png", out)));
await sharp(Buffer.from(maskable), { density: 600 }).resize(512, 512).png().toFile(fileURLToPath(new URL("icon-maskable-512.png", out)));
console.log("wrote public/icons/icon-192.png, icon-512.png, icon-maskable-512.png");
