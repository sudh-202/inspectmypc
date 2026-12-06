/*
 * Generative store-header art (460x215) for games that have no cover image.
 * Everything is derived from `seed` with a small seeded PRNG, so the same game always gets the
 * same cover and different games get different ones: background hue, pattern, the big shapes,
 * their placement and the initials tile all vary. No blue or purple: the hues are graphite,
 * marigold, coral, brick, jade and slate-teal (nudged per seed), plus the theme's signal colour.
 * Jade and slate-teal are weighted low as backgrounds so green never dominates a grid of covers.
 */
import type { ReactNode } from "react";

const W = 460;
const H = 215;
const OUTLINE = "var(--signal-ink)";
const PAPER = "#f3f3f5";

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed: number) {
  let a = seed || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hsl(h: number, s: number, l: number) {
  const k = (n: number) => (n + h / 30) % 12;
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n: number) => l / 100 - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const hex = (x: number) => Math.round(x * 255).toString(16).padStart(2, "0");
  return `#${hex(f(0))}${hex(f(8))}${hex(f(4))}`;
}

type Hue = { base: string; deep: string; light: string; isLight: boolean };

/** The fixed families, nudged by the seed. Hues stay between brick (4) and teal (178). */
function families(r: () => number): Hue[] {
  const j = (span: number) => (r() - 0.5) * span;
  const mk = (h: number, s: number, l: number, isLight: boolean): Hue => ({
    base: hsl(h, s, l),
    deep: hsl(h, s * 0.9, Math.max(12, l - 26)),
    light: hsl(h, Math.min(100, s * 1.05), Math.min(72, l + 20)),
    isLight,
  });
  return [
    mk(230 + j(20), 6 + j(4), 20 + j(6), false), // graphite (near-neutral, so the hue never reads as blue)
    mk(40 + j(8), 90, 52 + j(6), true), // marigold
    mk(10 + j(8), 74 + j(10), 58 + j(6), true), // coral
    mk(6 + j(6), 58 + j(10), 36 + j(6), false), // brick
    mk(156 + j(12), 58 + j(10), 34 + j(8), false), // jade
    mk(176 + j(4), 22 + j(8), 30 + j(6), false), // slate-teal
  ];
}

function initials(title: string) {
  const words = title
    .replace(/['’]/g, "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
  const sig = words.length > 1 && /^(the|a|an)$/i.test(words[0]) ? words.slice(1) : words;
  if (sig.length === 0) return "?";
  if (sig.length === 1) return sig[0].charAt(0).toUpperCase();
  return (sig[0].charAt(0) + sig[1].charAt(0)).toUpperCase();
}

function pick<T>(r: () => number, list: readonly T[]): T {
  return list[Math.floor(r() * list.length)];
}

function Pattern({ id, kind, color, r }: { id: string; kind: number; color: string; r: () => number }) {
  const s = 14 + Math.floor(r() * 14);
  const rot = Math.floor(r() * 4) * 15 - 30;
  let tile: ReactNode;
  switch (kind) {
    case 0: // stripes
      tile = <rect width={s / 2.4} height={s} fill={color} />;
      break;
    case 1: // dots
      tile = <circle cx={s / 2} cy={s / 2} r={s / 6} fill={color} />;
      break;
    case 2: // zigzag
      tile = <path d={`M0 ${s * 0.7} L${s / 2} ${s * 0.3} L${s} ${s * 0.7}`} stroke={color} strokeWidth={s / 6} fill="none" />;
      break;
    case 3: // checker
      tile = (
        <g fill={color}>
          <rect width={s / 2} height={s / 2} />
          <rect x={s / 2} y={s / 2} width={s / 2} height={s / 2} />
        </g>
      );
      break;
    case 4: // plus marks
      tile = <path d={`M${s / 2} ${s * 0.3} V${s * 0.7} M${s * 0.3} ${s / 2} H${s * 0.7}`} stroke={color} strokeWidth={s / 9} strokeLinecap="round" />;
      break;
    case 5: // triangles
      tile = <path d={`M0 ${s} L${s / 2} ${s * 0.45} L${s} ${s}Z`} fill={color} />;
      break;
    case 6: // circuit traces
      tile = (
        <g stroke={color} strokeWidth={s / 12} fill="none" strokeLinecap="round">
          <path d={`M0 ${s * 0.25} H${s * 0.5} V${s * 0.75} H${s}`} />
          <circle cx={s * 0.5} cy={s * 0.25} r={s / 10} fill={color} />
        </g>
      );
      break;
    default: // waves
      tile = <path d={`M0 ${s / 2} Q${s / 4} ${s * 0.2} ${s / 2} ${s / 2} T${s} ${s / 2}`} stroke={color} strokeWidth={s / 8} fill="none" />;
  }
  return (
    <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse" patternTransform={`rotate(${rot})`}>
      {tile}
    </pattern>
  );
}

/** Big foreground shapes; each is drawn twice: once as the hard shadow, once in colour. */
function shape(kind: number, x: number, y: number, size: number, rot: number, fill: string, key: string, r: () => number): [ReactNode, ReactNode] {
  const t = `translate(${x} ${y}) rotate(${rot})`;
  let el: ReactNode;
  switch (kind) {
    case 0:
      el = <circle r={size} />;
      break;
    case 1:
      el = <rect x={-size} y={-size} width={size * 2} height={size * 2} rx={size * 0.18} />;
      break;
    case 2:
      el = <path d={`M${-size} 0 A${size} ${size} 0 0 1 ${size} 0Z`} />;
      break;
    case 3: {
      const n = 3 + Math.floor(r() * 3);
      const bw = (size * 2) / n;
      el = (
        <g>
          {Array.from({ length: n }, (_, i) => {
            const h = size * (0.6 + r() * 1.4);
            return <rect key={i} x={-size + i * bw + 3} y={size - h} width={bw - 6} height={h} rx={4} />;
          })}
        </g>
      );
      break;
    }
    case 4:
      el = <path d={`M0 ${-size} L${size * 1.05} ${size * 0.8} H${-size * 1.05}Z`} strokeLinejoin="round" />;
      break;
    default:
      el = <path d={`M${-size} ${size * 0.35} A${size} ${size} 0 0 1 ${size} ${size * 0.35} L${size * 0.55} ${size * 0.35} A${size * 0.55} ${size * 0.55} 0 0 0 ${-size * 0.55} ${size * 0.35}Z`} />;
  }
  return [
    <g key={`s${key}`} transform={`translate(7 7) ${t}`} fill={OUTLINE} opacity={0.28}>
      {el}
    </g>,
    <g key={`f${key}`} transform={t} fill={fill} stroke={OUTLINE} strokeWidth={3.5} strokeLinejoin="round">
      {el}
    </g>,
  ];
}

export default function GameCover({ seed, title, className }: { seed: string; title: string; className?: string }) {
  const h = hash(`${seed}::cover`);
  const r = rng(h);
  const fams = families(r);
  // Background weights per family (graphite, marigold, coral, brick, jade, slate-teal).
  const weights = [5, 4, 3, 3, 1.5, 1.5];
  let roll = r() * weights.reduce((a, b) => a + b, 0);
  let bgIdx = 0;
  while (roll >= weights[bgIdx]) roll -= weights[bgIdx++];
  const bg = fams[bgIdx];
  const others = fams.filter((_, i) => i !== bgIdx);
  // Shuffle the other families so shape colours vary independently of the background.
  for (let i = others.length - 1; i > 0; i--) {
    const k = Math.floor(r() * (i + 1));
    [others[i], others[k]] = [others[k], others[i]];
  }
  // Usually push the green families (jade, slate-teal) behind the others so they are rarely the
  // tile or shape colour either; green stays an occasional accent across a grid of covers.
  if (r() < 0.75) {
    const greens = new Set([fams[4], fams[5]]);
    others.sort((x, y) => Number(greens.has(x)) - Number(greens.has(y)));
  }
  const id = `gc${h.toString(36)}`;
  const patternKind = Math.floor(r() * 8);
  const patternColor = bg.isLight ? bg.deep : bg.light;
  const patternOpacity = 0.16 + r() * 0.14;
  const bandSide = r() < 0.5;

  // Initials tile on the left or right third; shapes fill the opposite side and spill off-canvas.
  const tileLeft = r() < 0.5;
  const tileX = tileLeft ? 48 + r() * 40 : W - 48 - 40 - r() * 40 - 128;
  const tileY = 44 + r() * 20;
  const tile = pick(r, [others[0], others[1], { base: "var(--signal)", deep: "", light: "", isLight: true }] as Hue[]);
  const letters = initials(title);

  const shapes: ReactNode[] = [];
  const count = 2 + Math.floor(r() * 2);
  const kinds = [0, 1, 2, 3, 4, 5];
  for (let i = 0; i < count; i++) {
    const kind = kinds.splice(Math.floor(r() * kinds.length), 1)[0];
    const size = 46 + r() * 58;
    // Spread shapes across their half in separate slots so they overlap a little, not pile up.
    const slot = (i + r() * 0.8) / count;
    const zoneX = tileLeft ? W * (0.42 + slot * 0.62) : W * (-0.04 + slot * 0.6);
    const y = H * (0.15 + r() * 0.85);
    const rot = Math.floor(r() * 8) * 15 - 45;
    const fill = i === 0 ? others[1 % others.length].base : i === 1 ? others[2 % others.length].light : bg.isLight ? bg.deep : bg.light;
    shapes.push(...shape(kind, zoneX, y, size, rot, fill, `${i}`, r));
  }

  const ticks = Array.from({ length: 24 }, (_, i) => i * 20 + 10);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <Pattern id={`${id}p`} kind={patternKind} color={patternColor} r={r} />
      </defs>
      <rect width={W} height={H} fill={bg.base} />
      {bandSide ? (
        <path d={`M${W * 0.55} 0 H${W} V${H} H${W * 0.3}Z`} fill={bg.deep} opacity={0.35} />
      ) : (
        <path d={`M0 0 H${W * 0.5} L${W * 0.72} ${H} H0Z`} fill={bg.deep} opacity={0.35} />
      )}
      <rect width={W} height={H} fill={`url(#${id}p)`} opacity={patternOpacity} />
      {shapes}
      {/* initials tile */}
      <rect x={tileX + 8} y={tileY + 8} width={128} height={128} rx={22} fill={OUTLINE} opacity={0.32} />
      <rect x={tileX} y={tileY} width={128} height={128} rx={22} fill={tile.base} stroke={OUTLINE} strokeWidth={4} />
      <text
        x={tileX + 64}
        y={tileY + 68}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fontWeight={800}
        fontSize={letters.length > 1 ? 62 : 78}
        letterSpacing={letters.length > 1 ? -2 : 0}
        fill={tile.isLight ? OUTLINE : PAPER}
      >
        {letters}
      </text>
      {/* ruler ticks along the bottom edge, the site's bench motif */}
      <g stroke={bg.isLight ? OUTLINE : PAPER} strokeWidth={2} opacity={0.35}>
        {ticks.map((x, i) => (
          <path key={x} d={`M${x} ${H} V${H - (i % 5 === 0 ? 12 : 6)}`} />
        ))}
      </g>
    </svg>
  );
}
