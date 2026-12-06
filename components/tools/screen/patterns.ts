/**
 * Test patterns for the screen test suite.
 *
 * Every pattern draws onto a canvas whose backing store is sized in physical
 * (device) pixels by PatternCanvas, so a 1-px line here is one pixel of the
 * panel as long as the display runs at its native resolution. All coordinates
 * are integers and all fills are solid 8-bit sRGB values: no CSS gradients, no
 * anti-aliasing on the patterns that need to be exact.
 */

export type RGB = readonly [number, number, number];

export interface DrawEnv {
  /** window.devicePixelRatio when the frame was drawn. Use it only to size labels and margins. */
  dpr: number;
  /** Current option values, keyed by RunnerOption.id. */
  opts: Record<string, string>;
  /** Frames drawn since the pattern was mounted (animated patterns only). */
  frame: number;
  /** Milliseconds since the pattern was mounted (animated patterns only). */
  time: number;
  /** Measured refresh rate in Hz, 0 until enough frames have been timed. */
  hz: number;
  /** Frames the browser delivered late since the pattern was mounted. */
  late: number;
  /** Scratch space that survives between frames and is reset when the pattern changes. */
  state: Record<string, number>;
  /** Monospace font stack resolved from the page, for labels. */
  font: string;
}

export interface Pattern {
  id: string;
  name: string;
  /** One line on what the pattern reveals. */
  reveals: string;
  group?: string;
  /** CSS color for the chip in the picker. */
  swatch?: string;
  /** Ids of the RunnerOptions that change this pattern. */
  options?: string[];
  /** Redraw on every frame. */
  animated?: boolean;
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, env: DrawEnv) => void;
}

export interface RunnerOption {
  id: string;
  label: string;
  /** Lower-case keyboard key that cycles the option in the runner. */
  key: string;
  choices: { value: string; label: string }[];
  /** Starting value. Defaults to the first choice. */
  initial?: string;
}

/* ---------------- helpers ---------------- */

const css = (c: RGB) => `rgb(${c[0]},${c[1]},${c[2]})`;
const g = (v: number) => `rgb(${v},${v},${v})`;
/** 8-bit signal level for a percentage. */
export const level = (percent: number) => Math.round((percent / 100) * 255);

const BLACK: RGB = [0, 0, 0];
const WHITE: RGB = [255, 255, 255];
const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

function fill(ctx: CanvasRenderingContext2D, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
}

function text(
  ctx: CanvasRenderingContext2D, env: DrawEnv, s: string, x: number, y: number, color: string,
  size = 13, align: CanvasTextAlign = "left", family?: string,
) {
  ctx.font = `${Math.max(6, Math.round(size * env.dpr))}px ${family ?? env.font}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(s, Math.round(x), Math.round(y));
}

/**
 * A ramp of `steps` equal-width bands from one color to another. With 256
 * steps from 0 to 255 every band is exactly one 8-bit level.
 */
export function ramp(
  ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number,
  from: RGB, to: RGB, steps: number, vertical = false,
) {
  const len = vertical ? h : w;
  const n = Math.max(2, Math.min(steps, len));
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const c: RGB = [
      Math.round(from[0] + (to[0] - from[0]) * t),
      Math.round(from[1] + (to[1] - from[1]) * t),
      Math.round(from[2] + (to[2] - from[2]) * t),
    ];
    const a = Math.floor((i * len) / n);
    const b = Math.floor(((i + 1) * len) / n);
    if (b <= a) continue;
    ctx.fillStyle = css(c);
    if (vertical) ctx.fillRect(x, y + a, w, b - a);
    else ctx.fillRect(x + a, y, b - a, h);
  }
}

/** Repeating two-color tile: alternating rows, columns or a checkerboard, `size` device pixels per cell. */
function tile(ctx: CanvasRenderingContext2D, kind: "rows" | "cols" | "check", size: number, a: string, b: string): CanvasPattern | string {
  const c = document.createElement("canvas");
  c.width = c.height = size * 2;
  const x = c.getContext("2d");
  if (!x) return a;
  x.fillStyle = a;
  x.fillRect(0, 0, size * 2, size * 2);
  x.fillStyle = b;
  if (kind === "rows") x.fillRect(0, size, size * 2, size);
  else if (kind === "cols") x.fillRect(size, 0, size, size * 2);
  else {
    x.fillRect(size, 0, size, size);
    x.fillRect(0, size, size, size);
  }
  return ctx.createPattern(c, "repeat") ?? a;
}

function solid(id: string, name: string, color: RGB, reveals: string, group: string, extra?: Partial<Pattern>): Pattern {
  return {
    id, name, reveals, group, swatch: css(color),
    draw: (ctx, w, h) => fill(ctx, w, h, css(color)),
    ...extra,
  };
}

/* ---------------- overlays shared by the focused tests ---------------- */

const SPLITS: Record<string, [number, number]> = { lr: [2, 1], tb: [1, 2], quad: [2, 2], nine: [3, 3] };

/** Black dividers that cut a flat field into separate tiles, so areas can be compared side by side. */
function splitOverlay(ctx: CanvasRenderingContext2D, w: number, h: number, mode: string | undefined): number {
  const dims = mode ? SPLITS[mode] : undefined;
  if (!dims) return 0;
  const t = Math.max(4, Math.round(Math.min(w, h) * 0.025));
  ctx.fillStyle = g(0);
  for (let c = 1; c < dims[0]; c++) ctx.fillRect(Math.round((c * w) / dims[0] - t / 2), 0, t, h);
  for (let r = 1; r < dims[1]; r++) ctx.fillRect(0, Math.round((r * h) / dims[1] - t / 2), w, t);
  return t;
}

/** Thin labelled grid (A1, B2…) for writing down where a patch sits. */
function gridOverlay(ctx: CanvasRenderingContext2D, w: number, h: number, env: DrawEnv, base: number, divider: number) {
  const cols = w >= h ? 6 : 4;
  const rows = Math.max(2, Math.min(12, Math.round((cols * h) / w)));
  const color = base >= 128 ? g(base - 56) : g(base + 56);
  ctx.fillStyle = color;
  for (let c = 1; c < cols; c++) ctx.fillRect(Math.round((c * w) / cols), 0, 1, h);
  for (let r = 1; r < rows; r++) ctx.fillRect(0, Math.round((r * h) / rows), w, 1);
  // Keep labels clear of a split-view divider that may run along the same line.
  const pad = Math.round(8 * env.dpr) + Math.ceil(divider / 2);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      text(ctx, env, `${String.fromCharCode(65 + c)}${r + 1}`, Math.round((c * w) / cols) + pad, Math.round((r * h) / rows) + pad + Math.round(8 * env.dpr), color, 12);
    }
  }
}

/** Dim brackets at the corners and edge midpoints so the panel edge can be found in a dark room. */
function markerOverlay(ctx: CanvasRenderingContext2D, w: number, h: number, env: DrawEnv) {
  const len = Math.round(Math.min(w, h) * 0.05);
  const t = Math.max(1, Math.round(env.dpr));
  ctx.fillStyle = g(72);
  for (const [x, y] of [[0, 0], [w, 0], [0, h], [w, h]] as const) {
    ctx.fillRect(x ? w - len : 0, y ? h - t : 0, len, t);
    ctx.fillRect(x ? w - t : 0, y ? h - len : 0, t, len);
  }
  const half = Math.round(len / 2);
  ctx.fillRect(Math.round(w / 2) - half, 0, len, t);
  ctx.fillRect(Math.round(w / 2) - half, h - t, len, t);
  ctx.fillRect(0, Math.round(h / 2) - half, t, len);
  ctx.fillRect(w - t, Math.round(h / 2) - half, t, len);
}

/* ---------------- hub: solid colors and flat greys ---------------- */

const G_SOLID = "Solid colors";
const G_UNIFORM = "Uniformity greys";
const G_GRADIENT = "Gradients";
const G_LEVELS = "Black level and white saturation";
const G_GAMMA = "Gamma";
const G_SHARP = "Sharpness and text";
const G_GEOMETRY = "Geometry and overscan";
const G_COLOR = "Color bars and viewing angle";
const G_MOTION = "Motion";

const SOLIDS: Pattern[] = [
  solid("white", "White", WHITE, "Dark dots are dead pixels. Also shows tint, dirt and shading near the edges.", G_SOLID),
  solid("black", "Black", BLACK, "Bright dots are stuck or hot pixels. In a dark room, glowing edges are backlight bleed.", G_SOLID),
  solid("red", "Red", [255, 0, 0], "A dot that is dark only on red is a dead red subpixel.", G_SOLID),
  solid("green", "Green", [0, 255, 0], "A dot that is dark only on green is a dead green subpixel.", G_SOLID),
  solid("blue", "Blue", [0, 0, 255], "A dot that is dark only on blue is a dead blue subpixel.", G_SOLID),
  solid("cyan", "Cyan", [0, 255, 255], "Red is off here, so a reddish or white dot is a stuck red subpixel.", G_SOLID),
  solid("magenta", "Magenta", [255, 0, 255], "Green is off here, so a greenish or white dot is a stuck green subpixel.", G_SOLID),
  solid("yellow", "Yellow", [255, 255, 0], "Blue is off here, so a bluish or white dot is a stuck blue subpixel.", G_SOLID),
  solid("grey-50", "50% grey", [128, 128, 128], "Blotches, vertical bands and dirty screen effect are easiest to see on mid grey.", G_SOLID),
];

const UNIFORM_GREYS: Pattern[] = [
  solid("uni-5", "5% grey", [level(5), level(5), level(5)], "Clouding and uneven backlight; on OLED, faint vertical bands or a green or pink cast.", G_UNIFORM),
  solid("uni-20", "20% grey", [level(20), level(20), level(20)], "Dark blotches and stripes that show up in dim scenes.", G_UNIFORM),
  solid("uni-50", "50% grey", [128, 128, 128], "The standard uniformity check: patches, stripes and darker corners all show.", G_UNIFORM),
  solid("uni-80", "80% grey", [level(80), level(80), level(80)], "Yellow or pink patches and darker edges on bright content.", G_UNIFORM),
];

/* ---------------- hub: gradients ---------------- */

const rampSteps = (env: DrawEnv) => (env.opts.ramp === "stepped" ? 32 : 256);

const GRADIENTS: Pattern[] = [
  {
    id: "ramp-h", name: "Greyscale ramp, horizontal", group: G_GRADIENT, options: ["ramp"],
    reveals: "Should fade evenly from black to white with no color tint and no missing steps at either end.",
    draw: (ctx, w, h, env) => ramp(ctx, 0, 0, w, h, BLACK, WHITE, rampSteps(env)),
  },
  {
    id: "ramp-v", name: "Greyscale ramp, vertical", group: G_GRADIENT, options: ["ramp"],
    reveals: "Same ramp turned 90 degrees. If it looks different from the horizontal one, the panel shifts with viewing angle.",
    draw: (ctx, w, h, env) => ramp(ctx, 0, 0, w, h, BLACK, WHITE, rampSteps(env), true),
  },
  {
    id: "ramp-rgb", name: "RGB ramps", group: G_GRADIENT, options: ["ramp"],
    reveals: "Red, green, blue and grey ramps. Each should run smoothly to full brightness without flattening out early.",
    draw: (ctx, w, h, env) => {
      const tops: RGB[] = [[255, 0, 0], [0, 255, 0], [0, 0, 255], WHITE];
      tops.forEach((c, i) => {
        const y0 = Math.floor((i * h) / tops.length);
        const y1 = Math.floor(((i + 1) * h) / tops.length);
        ramp(ctx, 0, y0, w, y1 - y0, BLACK, c, rampSteps(env));
      });
    },
  },
];

/* ---------------- hub: black level and white saturation ---------------- */

function patches(ctx: CanvasRenderingContext2D, w: number, h: number, env: DrawEnv, base: number, levels: number[], ink: string) {
  fill(ctx, w, h, g(base));
  const cols = w >= h ? 5 : 2;
  const rows = Math.ceil(levels.length / cols);
  const cell = Math.floor(Math.min(w / (cols + 1), h / (rows + 1.5)));
  const box = Math.round(cell * 0.72);
  const x0 = Math.round((w - cols * cell) / 2);
  const y0 = Math.round((h - rows * cell) / 2);
  levels.forEach((v, i) => {
    const cx = x0 + (i % cols) * cell + Math.round((cell - box) / 2);
    const cy = y0 + Math.floor(i / cols) * cell;
    ctx.fillStyle = g(v);
    ctx.fillRect(cx, cy, box, box);
    text(ctx, env, String(v), cx + box / 2, cy + box + Math.round(12 * env.dpr), ink, 12, "center");
  });
}

const LEVELS: Pattern[] = [
  {
    id: "black-level", name: "Black level patches", group: G_LEVELS, swatch: g(0),
    reveals: "Squares at levels 1 to 10 on black. The lowest one you can see is where your screen starts to separate shadow detail.",
    draw: (ctx, w, h, env) => patches(ctx, w, h, env, 0, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], g(96)),
  },
  {
    id: "white-saturation", name: "White saturation patches", group: G_LEVELS, swatch: g(255),
    reveals: "Squares at levels 245 to 254 on white. If the brightest ones vanish, contrast is set too high and highlights are clipped.",
    draw: (ctx, w, h, env) => patches(ctx, w, h, env, 255, [245, 246, 247, 248, 249, 250, 251, 252, 253, 254], g(120)),
  },
];

/* ---------------- hub: gamma ---------------- */

/** Grey level whose luminance is half of white for a pure power-law gamma. */
const gammaLevel = (gamma: number) => Math.round(255 * Math.pow(0.5, 1 / gamma));
const GAMMAS = [1.8, 2.0, 2.2, 2.4];

const GAMMA: Pattern[] = [
  {
    id: "gamma", name: "Gamma check", group: G_GAMMA,
    reveals: "Step back or squint: the square that blends into its striped surround is your approximate gamma. Only valid at 100% zoom and native resolution.",
    draw: (ctx, w, h, env) => {
      fill(ctx, w, h, g(0));
      const cols = w >= h ? 4 : 2;
      const rows = GAMMAS.length / cols;
      const gap = Math.round(16 * env.dpr);
      const labelH = Math.round(30 * env.dpr);
      const tw = Math.floor((w - gap * (cols + 1)) / cols);
      const th = Math.floor((h - gap * (rows + 1)) / rows) - labelH;
      const lines = tile(ctx, "rows", 1, g(255), g(0));
      GAMMAS.forEach((gm, i) => {
        const x = gap + (i % cols) * (tw + gap);
        const y = gap + Math.floor(i / cols) * (th + labelH + gap);
        ctx.fillStyle = lines;
        ctx.fillRect(x, y, tw, th);
        const s = Math.round(Math.min(tw, th) * 0.45);
        ctx.fillStyle = g(gammaLevel(gm));
        ctx.fillRect(x + Math.round((tw - s) / 2), y + Math.round((th - s) / 2), s, s);
        text(ctx, env, `gamma ${gm.toFixed(1)} · level ${gammaLevel(gm)}`, x + tw / 2, y + th + labelH / 2, g(170), 13, "center");
      });
    },
  },
];

/* ---------------- hub: sharpness and text ---------------- */

const SHARP: Pattern[] = [
  {
    id: "lines", name: "1-pixel lines and checkerboard", group: G_SHARP,
    reveals: "Each panel should look like even grey with crisp detail up close. Shimmer, color fringes or wavy bands mean scaling, sharpening or chroma subsampling.",
    draw: (ctx, w, h, env) => {
      fill(ctx, w, h, g(128));
      const cells: { label: string; make: () => CanvasPattern | string }[] = [
        { label: "1 px vertical lines", make: () => tile(ctx, "cols", 1, g(255), g(0)) },
        { label: "1 px horizontal lines", make: () => tile(ctx, "rows", 1, g(255), g(0)) },
        { label: "1 px checkerboard", make: () => tile(ctx, "check", 1, g(255), g(0)) },
        { label: "1 px red and blue lines", make: () => tile(ctx, "cols", 1, "rgb(255,0,0)", "rgb(0,0,255)") },
        { label: "2 px vertical lines", make: () => tile(ctx, "cols", 2, g(255), g(0)) },
        { label: "2 px horizontal lines", make: () => tile(ctx, "rows", 2, g(255), g(0)) },
        { label: "2 px checkerboard", make: () => tile(ctx, "check", 2, g(255), g(0)) },
        { label: "1 px magenta and green", make: () => tile(ctx, "check", 1, "rgb(255,0,255)", "rgb(0,255,0)") },
      ];
      const cols = w >= h ? 4 : 2;
      const rows = cells.length / cols;
      const gap = Math.round(12 * env.dpr);
      const cw = Math.floor((w - gap * (cols + 1)) / cols);
      const ch = Math.floor((h - gap * (rows + 1)) / rows);
      const lh = Math.round(22 * env.dpr);
      cells.forEach((c, i) => {
        const x = gap + (i % cols) * (cw + gap);
        const y = gap + Math.floor(i / cols) * (ch + gap);
        ctx.fillStyle = c.make();
        ctx.fillRect(x, y, cw, ch - lh);
        ctx.fillStyle = g(0);
        ctx.fillRect(x, y + ch - lh, cw, lh);
        text(ctx, env, c.label, x + Math.round(8 * env.dpr), y + ch - lh / 2, g(210), 11);
      });
    },
  },
  {
    id: "text", name: "Small text", group: G_SHARP,
    reveals: "Find the smallest size you can read comfortably. Fuzzy or colored edges point to scaling, the wrong resolution or text smoothing settings.",
    draw: (ctx, w, h, env) => {
      const half = Math.floor(w / 2);
      const stripH = Math.round(h * 0.16);
      ctx.fillStyle = g(255);
      ctx.fillRect(0, 0, half, h - stripH);
      ctx.fillStyle = g(0);
      ctx.fillRect(half, 0, w - half, h - stripH);
      const sizes = [6, 7, 8, 9, 10, 11, 12, 14, 16, 20];
      const sample = "The quick brown fox jumps over the lazy dog 0123456789";
      const pad = Math.round(16 * env.dpr);
      let y = pad;
      for (const s of sizes) {
        const lhh = Math.round(s * env.dpr * 1.7);
        if (y + lhh > h - stripH) break;
        for (const [x0, ink] of [[0, g(0)], [half, g(255)]] as const) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(x0, 0, half, h - stripH);
          ctx.clip();
          text(ctx, env, `${s} px  ${sample}`, x0 + pad, y + lhh / 2, ink, s, "left", SANS);
          ctx.restore();
        }
        y += lhh;
      }
      // Saturated text on a saturated background smears when the signal is chroma-subsampled (4:2:2 or 4:2:0).
      const pairs: [string, string][] = [["rgb(0,0,255)", "rgb(255,0,0)"], ["rgb(255,0,0)", "rgb(0,0,255)"], ["rgb(0,255,0)", "rgb(255,0,255)"], ["rgb(255,0,255)", "rgb(0,255,0)"]];
      pairs.forEach(([bg, ink], i) => {
        const x0 = Math.floor((i * w) / pairs.length);
        const x1 = Math.floor(((i + 1) * w) / pairs.length);
        ctx.fillStyle = bg;
        ctx.fillRect(x0, h - stripH, x1 - x0, stripH);
        ctx.save();
        ctx.beginPath();
        ctx.rect(x0, h - stripH, x1 - x0, stripH);
        ctx.clip();
        text(ctx, env, "Sharp text 4:4:4", x0 + pad, h - stripH / 2, ink, 13, "left", SANS);
        ctx.restore();
      });
    },
  },
];

/* ---------------- hub: geometry and overscan ---------------- */

const GEOMETRY: Pattern[] = [
  {
    id: "edges", name: "Screen edge and overscan", group: G_GEOMETRY, swatch: g(0),
    reveals: "A 1-pixel white line sits on the outermost pixels. If any side is missing in full screen, the picture is being cropped or scaled (overscan).",
    draw: (ctx, w, h, env) => {
      fill(ctx, w, h, g(0));
      const insets: [number, string, string][] = [[0.05, "rgb(0,160,255)", "5%"], [0.025, "rgb(255,160,0)", "2.5%"], [0.01, g(140), "1%"]];
      for (const [f, color, label] of insets) {
        const ix = Math.round(w * f);
        const iy = Math.round(h * f);
        ctx.fillStyle = color;
        ctx.fillRect(ix, iy, w - 2 * ix, 1);
        ctx.fillRect(ix, h - iy - 1, w - 2 * ix, 1);
        ctx.fillRect(ix, iy, 1, h - 2 * iy);
        ctx.fillRect(w - ix - 1, iy, 1, h - 2 * iy);
        text(ctx, env, label, ix + Math.round(6 * env.dpr), iy + Math.round(10 * env.dpr), color, 11);
      }
      ctx.fillStyle = g(255);
      ctx.fillRect(0, 0, w, 1);
      ctx.fillRect(0, h - 1, w, 1);
      ctx.fillRect(0, 0, 1, h);
      ctx.fillRect(w - 1, 0, 1, h);
      // Arrowheads pointing at the middle of each edge.
      const a = Math.round(Math.min(w, h) * 0.03);
      const cx = Math.round(w / 2);
      const cy = Math.round(h / 2);
      const tri = (p: [number, number][]) => {
        ctx.beginPath();
        ctx.moveTo(p[0][0], p[0][1]);
        ctx.lineTo(p[1][0], p[1][1]);
        ctx.lineTo(p[2][0], p[2][1]);
        ctx.closePath();
        ctx.fill();
      };
      tri([[cx, 1], [cx - a, a + 1], [cx + a, a + 1]]);
      tri([[cx, h - 1], [cx - a, h - a - 1], [cx + a, h - a - 1]]);
      tri([[1, cy], [a + 1, cy - a], [a + 1, cy + a]]);
      tri([[w - 1, cy], [w - a - 1, cy - a], [w - a - 1, cy + a]]);
      text(ctx, env, `${w} × ${h} device pixels`, cx, cy - Math.round(12 * env.dpr), g(255), 18, "center");
      text(ctx, env, "In full screen this should equal your display's native resolution", cx, cy + Math.round(14 * env.dpr), g(150), 12, "center", SANS);
    },
  },
  {
    id: "grid", name: "Grid and circles", group: G_GEOMETRY, swatch: g(0),
    reveals: "Circles must be round and grid cells square. Ovals or rectangles mean the wrong aspect ratio or a stretched resolution.",
    draw: (ctx, w, h, env) => {
      fill(ctx, w, h, g(0));
      const cx = Math.round(w / 2);
      const cy = Math.round(h / 2);
      const cell = Math.max(8, Math.round(Math.min(w, h) / 12));
      ctx.fillStyle = g(90);
      for (let x = cx % cell; x < w; x += cell) ctx.fillRect(x, 0, 1, h);
      for (let y = cy % cell; y < h; y += cell) ctx.fillRect(0, y, w, 1);
      ctx.fillStyle = g(255);
      ctx.fillRect(cx, 0, 1, h);
      ctx.fillRect(0, cy, w, 1);
      ctx.strokeStyle = g(255);
      ctx.lineWidth = Math.max(1, Math.round(env.dpr));
      const big = Math.min(w, h) / 2 - ctx.lineWidth;
      const small = cell * 2;
      const circle = (x: number, y: number, r: number) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.stroke();
      };
      circle(cx, cy, big);
      circle(cx, cy, cell);
      for (const [x, y] of [[small, small], [w - small, small], [small, h - small], [w - small, h - small]] as const) circle(x, y, small - ctx.lineWidth);
    },
  },
];

/* ---------------- hub: color bars and viewing angle ---------------- */

const BARS: RGB[] = [[255, 255, 255], [255, 255, 0], [0, 255, 255], [0, 255, 0], [255, 0, 255], [255, 0, 0], [0, 0, 255], [0, 0, 0]];

const COLOR: Pattern[] = [
  {
    id: "bars", name: "Color bars", group: G_COLOR,
    reveals: "White, yellow, cyan, green, magenta, red, blue and black at 100% and 75%, over a 16-step grey scale. Every bar and step should be distinct.",
    draw: (ctx, w, h) => {
      const y1 = Math.round(h * 0.62);
      const y2 = Math.round(h * 0.8);
      BARS.forEach((c, i) => {
        const x0 = Math.floor((i * w) / BARS.length);
        const x1 = Math.floor(((i + 1) * w) / BARS.length);
        ctx.fillStyle = css(c);
        ctx.fillRect(x0, 0, x1 - x0, y1);
        ctx.fillStyle = css([Math.round(c[0] * 0.75), Math.round(c[1] * 0.75), Math.round(c[2] * 0.75)]);
        ctx.fillRect(x0, y1, x1 - x0, y2 - y1);
      });
      ramp(ctx, 0, y2, w, h - y2, BLACK, WHITE, 16);
    },
  },
  {
    id: "viewing-angle", name: "Viewing angle", group: G_COLOR,
    reveals: "Every square should stand out from the stripes by the same amount. If they get lighter or darker across the screen or as you move your head, gamma shifts with angle.",
    draw: (ctx, w, h) => {
      ctx.fillStyle = tile(ctx, "rows", 1, g(255), g(0));
      ctx.fillRect(0, 0, w, h);
      const cols = w >= h ? 8 : 5;
      const cell = Math.floor(w / cols);
      const rows = Math.max(1, Math.floor(h / cell));
      const box = Math.round(cell * 0.5);
      const x0 = Math.round((w - cols * cell) / 2);
      const y0 = Math.round((h - rows * cell) / 2);
      ctx.fillStyle = g(gammaLevel(2.2));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          ctx.fillRect(x0 + c * cell + Math.round((cell - box) / 2), y0 + r * cell + Math.round((cell - box) / 2), box, box);
        }
      }
    },
  },
];

/* ---------------- hub: motion ---------------- */

const MOTION: Pattern[] = [
  {
    id: "moving-bars", name: "Moving bars", group: G_MOTION, animated: true,
    reveals: "Bars move a whole number of pixels every frame. Trails, dark smears or bright halos behind them are ghosting; stutter means dropped frames.",
    draw: (ctx, w, h, env) => {
      const speed = Math.max(2, Math.round(6 * env.dpr));
      const bar = Math.max(speed * 2, Math.round(w / 48));
      const period = bar * 6;
      env.state.x = ((env.state.x ?? 0) + speed) % period;
      const lanes: [number, number][] = [[0, 255], [255, 0], [64, 160]];
      lanes.forEach(([bg, fg], i) => {
        const y0 = Math.floor((i * h) / lanes.length);
        const y1 = Math.floor(((i + 1) * h) / lanes.length);
        ctx.fillStyle = g(bg);
        ctx.fillRect(0, y0, w, y1 - y0);
        ctx.fillStyle = g(fg);
        for (let x = env.state.x - period; x < w; x += period) ctx.fillRect(x, y0, bar, y1 - y0);
      });
      const hz = env.hz ? ` · ${Math.round(speed * env.hz)} px/s at ${env.hz.toFixed(1)} Hz` : "";
      const pad = Math.round(10 * env.dpr);
      const lh = Math.round(24 * env.dpr);
      ctx.fillStyle = g(0);
      ctx.fillRect(0, 0, Math.min(w, Math.round(330 * env.dpr)), lh);
      text(ctx, env, `${speed} px/frame${hz}`, pad, lh / 2, g(200), 12);
    },
  },
];

export const HUB_OPTIONS: RunnerOption[] = [
  {
    id: "ramp", label: "Gradients", key: "s",
    choices: [{ value: "smooth", label: "Smooth, 256 levels" }, { value: "stepped", label: "Stepped, 32 levels" }],
  },
];

export const HUB_PATTERNS: Pattern[] = [
  ...SOLIDS, ...UNIFORM_GREYS, ...GRADIENTS, ...LEVELS, ...GAMMA, ...SHARP, ...GEOMETRY, ...COLOR, ...MOTION,
];

/* ---------------- uniformity and tint ---------------- */

function field(id: string, name: string, v: number, reveals: string, group: string): Pattern {
  return {
    id, name, reveals, group, swatch: g(v), options: ["split", "grid"],
    draw: (ctx, w, h, env) => {
      fill(ctx, w, h, g(v));
      const divider = splitOverlay(ctx, w, h, env.opts.split);
      if (env.opts.grid === "on") gridOverlay(ctx, w, h, env, v, divider);
    },
  };
}

export const UNIFORMITY_OPTIONS: RunnerOption[] = [
  {
    id: "split", label: "Split view", key: "s",
    choices: [
      { value: "off", label: "Off" },
      { value: "lr", label: "Left and right" },
      { value: "tb", label: "Top and bottom" },
      { value: "quad", label: "Quadrants" },
      { value: "nine", label: "3 × 3" },
    ],
  },
  { id: "grid", label: "Location grid", key: "g", choices: [{ value: "off", label: "Off" }, { value: "on", label: "On" }] },
];

export const UNIFORMITY_PATTERNS: Pattern[] = [
  field("u-white", "Pure white", 255, "Yellow, pink or green patches, warm corners and darker edges. The main yellow tint check.", "Bright fields"),
  field("u-90", "90% grey", level(90), "Tint that hides at full white often shows one step down, where the panel is not at its limit.", "Bright fields"),
  field("u-75", "75% grey", level(75), "Light grey, close to a typical document or web page background.", "Bright fields"),
  field("u-50", "50% grey", 128, "Dirty screen effect: blotches, vertical bands and darker corners.", "Mid and dark fields"),
  field("u-20", "20% grey", level(20), "Uneven brightness in dim scenes and faint stripes.", "Mid and dark fields"),
  field("u-5", "5% grey", level(5), "Near-black tint. OLED panels can show a green or pink cast here, especially at low brightness.", "Mid and dark fields"),
];

/* ---------------- backlight bleed ---------------- */

function dark(id: string, name: string, v: number, reveals: string): Pattern {
  return {
    id, name, reveals, group: "Dark fields", swatch: g(v), options: ["markers"],
    draw: (ctx, w, h, env) => {
      fill(ctx, w, h, g(v));
      if (env.opts.markers === "on") markerOverlay(ctx, w, h, env);
    },
  };
}

export const BLEED_OPTIONS: RunnerOption[] = [
  { id: "markers", label: "Corner markers", key: "m", choices: [{ value: "off", label: "Off" }, { value: "on", label: "On" }] },
];

export const BLEED_PATTERNS: Pattern[] = [
  dark("b-black", "Black", 0, "The main test. Light patches along the edges or in the corners are bleed or glow."),
  dark("b-1", "Near black (level 4)", 4, "Keeps the backlight on for screens that dim or switch off on pure black, so bleed can't hide."),
  dark("b-5", "5% grey", level(5), "Clouding: uneven lighter areas away from the edges."),
  dark("b-10", "10% grey", level(10), "How much the unevenness shows in a dark but not black scene, which is closer to real content."),
];

/* ---------------- color banding ---------------- */

const bandSteps = (env: DrawEnv) => Number(env.opts.steps) || 256;
/** The 0–32 range has 33 levels: every level, every 4th (like 6-bit) or every 8th (like 5-bit). */
const darkSteps = (env: DrawEnv) => (bandSteps(env) === 256 ? 33 : bandSteps(env) === 64 ? 9 : 5);

function band(id: string, name: string, to: RGB, reveals: string, swatch: string): Pattern {
  return {
    id, name, reveals, swatch, group: "Full range, 0 to 255", options: ["steps"],
    draw: (ctx, w, h, env) => ramp(ctx, 0, 0, w, h, BLACK, to, bandSteps(env)),
  };
}

export const BANDING_OPTIONS: RunnerOption[] = [
  {
    id: "steps", label: "Steps", key: "s",
    choices: [
      { value: "256", label: "256 (every 8-bit level)" },
      { value: "64", label: "64 (like 6-bit)" },
      { value: "32", label: "32 (like 5-bit)" },
    ],
  },
];

export const BANDING_PATTERNS: Pattern[] = [
  band("band-grey", "Grey", WHITE, "Black to white. Look for visible steps and for bands tinted pink or green.", g(128)),
  band("band-red", "Red", [255, 0, 0], "Black to full red, one level of red per step.", "rgb(255,0,0)"),
  band("band-green", "Green", [0, 255, 0], "Black to full green. The eye is most sensitive here, so steps show first.", "rgb(0,255,0)"),
  band("band-blue", "Blue", [0, 0, 255], "Black to full blue. Steps are hardest to see in blue.", "rgb(0,0,255)"),
  {
    id: "band-dark", name: "Dark grey, 0 to 32", group: "Dark range, 0 to 32", options: ["steps"], swatch: g(16),
    reveals: "Only the darkest 33 levels stretched across the screen. Banding and crushed blacks show here before anywhere else.",
    draw: (ctx, w, h, env) => ramp(ctx, 0, 0, w, h, BLACK, [32, 32, 32], darkSteps(env)),
  },
  {
    id: "band-dark-rgb", name: "Dark red, green and blue, 0 to 32", group: "Dark range, 0 to 32", options: ["steps"], swatch: "rgb(32,0,0)",
    reveals: "The same dark range per channel, stacked with grey. Uneven steps between channels cause tinted bands in shadows.",
    draw: (ctx, w, h, env) => {
      const tops: RGB[] = [[32, 0, 0], [0, 32, 0], [0, 0, 32], [32, 32, 32]];
      tops.forEach((c, i) => {
        const y0 = Math.floor((i * h) / tops.length);
        const y1 = Math.floor(((i + 1) * h) / tops.length);
        ramp(ctx, 0, y0, w, y1 - y0, BLACK, c, darkSteps(env));
      });
    },
  },
];

/* ---------------- burn-in and image retention ---------------- */

const G_RETENTION = "Retention check fields";

export const BURN_PATTERNS: Pattern[] = [
  solid("burn-grey", "50% grey", [128, 128, 128], "The best field for burn-in: ghost outlines of taskbars, logos and HUDs show as darker or tinted shapes.", G_RETENTION),
  solid("burn-20", "20% grey", [level(20), level(20), level(20)], "Faint retention is often clearer on a dark grey than on mid grey.", G_RETENTION),
  solid("burn-red", "Red", [255, 0, 0], "Wear in the red subpixels. An outline here but not on green or blue means red has aged unevenly.", G_RETENTION),
  solid("burn-green", "Green", [0, 255, 0], "Wear in the green subpixels.", G_RETENTION),
  solid("burn-blue", "Blue", [0, 0, 255], "Wear in the blue subpixels, which age fastest on many OLED panels.", G_RETENTION),
  solid("burn-white", "White", WHITE, "Overall tint: burned areas can look yellowish or dimmer than their surroundings.", G_RETENTION),
];

const SWEEP: RGB[] = [[255, 255, 255], [255, 0, 0], [0, 255, 0], [0, 0, 255], [0, 0, 0], [0, 255, 255], [255, 0, 255], [255, 255, 0]];
/** Seconds each color stays up in the slow sweep: well under three changes per second. */
export const SWEEP_SECONDS = 2;

let noiseTiles: HTMLCanvasElement[] | null = null;
function getNoiseTiles(): HTMLCanvasElement[] {
  if (noiseTiles) return noiseTiles;
  const size = 256;
  const made: HTMLCanvasElement[] = [];
  for (let n = 0; n < 4; n++) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const x = c.getContext("2d");
    if (x) {
      const img = x.createImageData(size, size);
      for (let i = 0; i < img.data.length; i += 4) {
        img.data[i] = Math.random() < 0.5 ? 0 : 255;
        img.data[i + 1] = Math.random() < 0.5 ? 0 : 255;
        img.data[i + 2] = Math.random() < 0.5 ? 0 : 255;
        img.data[i + 3] = 255;
      }
      x.putImageData(img, 0, 0);
    }
    made.push(c);
  }
  noiseTiles = made;
  return made;
}

export const REFRESHER_SWEEP: Pattern = {
  id: "refresh-sweep", name: "Slow color sweep", group: "Pixel refresher", animated: true,
  reveals: `Full-screen white, red, green, blue, black, cyan, magenta and yellow, ${SWEEP_SECONDS} seconds each.`,
  draw: (ctx, w, h, env) => fill(ctx, w, h, css(SWEEP[Math.floor(env.time / (SWEEP_SECONDS * 1000)) % SWEEP.length])),
};

export const REFRESHER_NOISE: Pattern = {
  id: "refresh-noise", name: "Color noise", group: "Pixel refresher", animated: true,
  reveals: "Random per-pixel color static that changes every frame. It flickers quickly.",
  draw: (ctx, w, h, env) => {
    const tiles = getNoiseTiles();
    const t = tiles[env.frame % tiles.length];
    const ox = Math.floor(Math.random() * t.width);
    const oy = Math.floor(Math.random() * t.height);
    const p = ctx.createPattern(t, "repeat");
    if (!p) return;
    ctx.save();
    ctx.translate(-ox, -oy);
    ctx.fillStyle = p;
    ctx.fillRect(0, 0, w + t.width, h + t.height);
    ctx.restore();
  },
};

/* ---------------- ghosting and motion blur ---------------- */

interface Lane { bg: number; fg: number }

export const GHOST_SPEEDS = [2, 4, 8, 12, 16, 24, 32];
/** Cells in the frame-skip strip. */
const STRIP_CELLS = 24;

function ghostScene(id: string, name: string, reveals: string, lanes: Lane[]): Pattern {
  return {
    id, name, reveals, group: "Motion scenes", animated: true, options: ["speed", "pause"],
    draw: (ctx, w, h, env) => {
      const speed = Number(env.opts.speed) || 8;
      const paused = env.opts.pause === "on";
      const head = Math.round(26 * env.dpr);
      const strip = Math.round(30 * env.dpr);
      const laneH = Math.floor((h - head - strip) / lanes.length);
      const block = Math.max(speed * 2, Math.round(Math.min(w * 0.08, 110 * env.dpr)));
      const thin = Math.max(2, Math.round(3 * env.dpr));
      const gap = Math.round(block * 0.6);
      const spacing = Math.max(Math.round(w / 2.5), (block + gap + thin) * 2);
      // Position only ever changes by a whole number of device pixels, once per displayed frame.
      if (!paused) env.state.x = ((env.state.x ?? 0) + speed) % spacing;
      const x0 = (env.state.x ?? 0) % spacing;

      ctx.fillStyle = g(0);
      ctx.fillRect(0, 0, w, head);
      const rate = env.hz ? `${Math.round(speed * env.hz)} px/s at ${env.hz.toFixed(1)} Hz` : "measuring refresh rate";
      text(ctx, env, `${speed} px/frame · ${rate} · late frames ${env.late}${paused ? " · paused" : ""}`, Math.round(10 * env.dpr), head / 2, g(200), 12);

      lanes.forEach((l, i) => {
        const y = head + i * laneH;
        const lh = i === lanes.length - 1 ? h - strip - y : laneH;
        ctx.fillStyle = g(l.bg);
        ctx.fillRect(0, y, w, lh);
        const oy = y + Math.round(lh * 0.26);
        const oh = Math.round(lh * 0.56);
        ctx.fillStyle = g(l.fg);
        for (let px = x0 - spacing; px < w; px += spacing) {
          ctx.fillRect(px, oy, block, oh);
          ctx.fillRect(px - gap - thin, oy, thin, oh);
        }
        const ink = l.bg < 128 ? g(Math.min(255, l.bg + 80)) : g(l.bg - 80);
        text(ctx, env, `object ${l.fg} on background ${l.bg}`, Math.round(10 * env.dpr), y + lh * 0.13, ink, Math.min(11, (lh * 0.2) / env.dpr));
      });

      // Frame-skip strip: one cell per frame, in order.
      const sy = h - strip;
      ctx.fillStyle = g(0);
      ctx.fillRect(0, sy, w, strip);
      const cw = Math.floor(w / STRIP_CELLS);
      const pad = Math.max(1, Math.round(2 * env.dpr));
      const on = env.frame % STRIP_CELLS;
      for (let i = 0; i < STRIP_CELLS; i++) {
        ctx.fillStyle = i === on ? g(255) : g(44);
        ctx.fillRect(i * cw + pad, sy + pad, cw - pad * 2, strip - pad * 2);
      }
    },
  };
}

export const GHOST_OPTIONS: RunnerOption[] = [
  { id: "speed", label: "Speed", key: "s", initial: "8", choices: GHOST_SPEEDS.map((s) => ({ value: String(s), label: `${s} px/frame` })) },
  { id: "pause", label: "Motion", key: "p", choices: [{ value: "off", label: "Running" }, { value: "on", label: "Paused" }] },
];

export const GHOST_PATTERNS: Pattern[] = [
  ghostScene("ghost-mixed", "Mixed contrast", "General ghosting: a faint copy or smear trailing each block, on high and medium contrast transitions.", [
    { bg: 0, fg: 255 }, { bg: 255, fg: 0 }, { bg: 128, fg: 0 }, { bg: 128, fg: 255 }, { bg: 64, fg: 192 },
  ]),
  ghostScene("ghost-dark", "Dark transitions", "Black smearing: on VA panels dark objects leave long dark trails, because rising out of black is the slowest transition.", [
    { bg: 32, fg: 0 }, { bg: 64, fg: 0 }, { bg: 0, fg: 32 }, { bg: 0, fg: 64 }, { bg: 16, fg: 96 },
  ]),
  ghostScene("ghost-mid", "Mid-grey transitions", "Overshoot: a halo behind the block that is brighter or darker than both the block and the background means overdrive is set too high.", [
    { bg: 128, fg: 96 }, { bg: 128, fg: 160 }, { bg: 96, fg: 160 }, { bg: 192, fg: 128 }, { bg: 64, fg: 128 },
  ]),
];
