/*
 * Illustrated explainer blocks used inside long-form prose. They use divs and spans only, because the
 * unlayered .prose-site rules would otherwise restyle lists, links and headings inside them.
 */
import Link from "@/components/Link";
import { badgeFor } from "@/lib/brandBadge";
import SpotArt, { type SpotName } from "./art/SpotArt";
import Pip from "./art/Pip";
import Icon from "./Icon";

/* ---------- Brand badges (styled wordmarks, not official logo files) ---------- */
const BRAND: Record<string, { bg: string; fg: string; label: string }> = {
  Intel: { bg: "#0068B5", fg: "#ffffff", label: "intel" },
  AMD: { bg: "#111111", fg: "#ffffff", label: "AMD" },
  NVIDIA: { bg: "#76B900", fg: "#0b0b0b", label: "NVIDIA" },
  Apple: { bg: "#e9e9ec", fg: "#111111", label: "Apple" },
  Qualcomm: { bg: "#3253DC", fg: "#ffffff", label: "Snapdragon" },
};

export function BrandBadge({ vendor, name, small = false, className = "" }: { vendor: string; name?: string; small?: boolean; className?: string }) {
  const badge = name ? badgeFor(name, vendor) : null;
  if (badge) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img data-badge src={badge.src} alt={badge.alt} width={40} height={40} loading="lazy" className={`shrink-0 rounded-lg bg-white object-contain ring-1 ring-line ${small ? "h-7 w-11 p-0.5" : "h-10 w-16 p-1"} ${className}`} title={name} />
    );
  }
  const b = BRAND[vendor] ?? { bg: "var(--surface-2)", fg: "var(--ink)", label: vendor };
  return (
    <span
      className={`inline-grid h-8 min-w-14 place-items-center rounded-lg px-2 font-display text-[11px] font-extrabold tracking-tight ${vendor === "AMD" ? "border-l-4 border-[#ED1C24]" : ""} ${className}`}
      style={{ background: b.bg, color: b.fg }}
      title={vendor}
    >
      {b.label}
    </span>
  );
}

export function PairCard({ href, a, b }: { href: string; a: { name: string; vendor: string }; b: { name: string; vendor: string } }) {
  return (
    <Link href={href} className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 transition-colors hover:border-accent">
      <span className="flex shrink-0 flex-col gap-1">
        <BrandBadge vendor={a.vendor} name={a.name} />
        <BrandBadge vendor={b.vendor} name={b.name} />
      </span>
      <span className="min-w-0 text-sm leading-snug">
        <span className="block truncate font-semibold text-ink group-hover:text-accent">{a.name}</span>
        <span className="my-0.5 inline-block rounded-full bg-signal px-1.5 text-[10px] font-bold text-signal-ink">VS</span>
        <span className="block truncate font-semibold text-ink group-hover:text-accent">{b.name}</span>
      </span>
    </Link>
  );
}

/* ---------- Benchmarks: browser vs desktop ---------- */
const DESKTOP_TOOLS: { name: string; use: string; icon: string }[] = [
  { name: "Cinebench", use: "Native CPU render. Compare with published reviews.", icon: "cpu" },
  { name: "Geekbench", use: "Mixed CPU tasks with a public results database.", icon: "gauge" },
  { name: "3DMark", use: "DirectX and Vulkan game scenes, ray tracing included.", icon: "box" },
  { name: "CrystalDiskMark", use: "Bypasses the file cache to show real drive speed.", icon: "hard-drive" },
  { name: "MemTest86", use: "Boots from USB and checks every memory address for errors.", icon: "memory-stick" },
];

function Side({ art, title, tone, points }: { art: SpotName; title: string; tone: string; points: [string, boolean][] }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.6rem] border border-line p-5 sm:p-6 ${tone}`}>
      <SpotArt name={art} className="absolute -right-3 -top-3 h-24 w-auto opacity-90" />
      <span className="block pr-24 font-display text-xl font-extrabold leading-tight">{title}</span>
      <span className="mt-4 flex flex-col gap-2">
        {points.map(([p, ok]) => (
          <span key={p} className="flex items-start gap-2 text-sm">
            <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${ok ? "bg-ok text-bg" : "bg-bg/70 text-muted"}`}>{ok ? "✓" : "–"}</span>
            <span>{p}</span>
          </span>
        ))}
      </span>
    </div>
  );
}

export function BrowserVsDesktop() {
  return (
    <div className="my-8 flex flex-col gap-4">
      <div className="relative grid gap-4 md:grid-cols-2">
        <Side
          art="dial"
          title="Browser benchmark"
          tone="bg-accent-soft"
          points={[
            ["Runs in under a minute, nothing to install", true],
            ["Great for before/after checks on the same PC", true],
            ["Can't read temperatures, clocks or voltages", false],
            ["Scores can't be compared with desktop tools", false],
          ]}
        />
        <Side
          art="chip"
          title="Desktop benchmark"
          tone="bg-surface-2"
          points={[
            ["Native code with full hardware access", true],
            ["Numbers reviewers and forums recognise", true],
            ["Needs a download and admin rights", false],
            ["Takes longer to set up and run", false],
          ]}
        />
        <span className="absolute left-1/2 top-1/2 hidden size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-bg bg-ink font-display text-sm font-extrabold text-bg md:grid">VS</span>
      </div>
      <div className="rounded-[1.6rem] border border-line bg-surface p-5 sm:p-6">
        <span className="flex items-center gap-3">
          <Pip mood="thinking" className="h-14 w-auto shrink-0" />
          <span className="font-display text-lg font-extrabold leading-tight">When to reach for a desktop tool</span>
        </span>
        <span className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {DESKTOP_TOOLS.map((t) => (
            <span key={t.name} className="flex items-start gap-3 rounded-2xl bg-surface-2 p-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-signal text-signal-ink"><Icon name={t.icon} className="size-4" /></span>
              <span className="text-sm leading-snug">
                <span className="block font-semibold text-ink">{t.name}</span>
                <span className="text-muted">{t.use}</span>
              </span>
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

/* ---------- Screen test: how to run ---------- */
const SCREEN_STEPS: { title: string; text: string; art?: SpotName; icon?: string }[] = [
  { title: "Prepare", text: "Wipe the screen, set native resolution and 100% zoom.", icon: "maximize" },
  { title: "Warm up", text: "Give the panel a few minutes. Dim the room for dark patterns.", icon: "sun" },
  { title: "Go full screen", text: "Press Start full-screen test.", art: "pixels" },
  { title: "Step through", text: "Arrow keys, space or a tap move to the next pattern.", art: "keys" },
];

export function ScreenSteps() {
  return (
    <div className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {SCREEN_STEPS.map((s, i) => (
        <div key={s.title} className="flex flex-col rounded-[1.4rem] border border-line bg-surface p-4">
          <span className="grid h-24 place-items-center rounded-2xl bg-accent-soft">
            {s.art ? <SpotArt name={s.art} className="h-20 w-auto" /> : <Icon name={s.icon!} className="size-10 text-accent" />}
          </span>
          <span className="mt-3 flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-full bg-ink text-xs font-bold text-bg">{i + 1}</span>
            <span className="font-semibold text-ink">{s.title}</span>
          </span>
          <span className="mt-1 text-sm leading-snug text-muted">{s.text}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Compare: how to read a comparison ---------- */
const ROWS: { label: string; a: string; b: string; win: "a" | "b" | null; note?: string }[] = [
  { label: "Cores / threads", a: "8 / 16", b: "6 / 12", win: "a" },
  { label: "Boost clock", a: "5.4 GHz", b: "5.3 GHz", win: null, note: "not highlighted: clocks aren't comparable across designs" },
  { label: "L3 cache", a: "32 MB", b: "96 MB", win: "b" },
  { label: "Power (TDP)", a: "120 W", b: "105 W", win: null, note: "neutral: lower isn't always better" },
];

export function ReadComparison() {
  return (
    <div className="my-6 overflow-hidden rounded-[1.6rem] border border-line bg-surface">
      <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 border-b border-line bg-surface-2 px-4 py-3 text-sm font-semibold">
        <span className="text-muted">Spec</span>
        <span className="flex items-center gap-2"><BrandBadge vendor="Intel" name="Core i7" small />Chip A</span>
        <span className="flex items-center gap-2"><BrandBadge vendor="AMD" name="Ryzen 7" small />Chip B</span>
      </div>
      {ROWS.map((r) => (
        <div key={r.label} className="border-b border-line px-4 py-2.5 last:border-0">
          <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 text-sm">
            <span className="text-muted">{r.label}</span>
            <span className={`w-fit rounded-lg px-2 py-0.5 tabular-nums ${r.win === "a" ? "bg-ok-soft font-semibold text-ink ring-1 ring-ok" : ""}`}>{r.a}</span>
            <span className={`w-fit rounded-lg px-2 py-0.5 tabular-nums ${r.win === "b" ? "bg-ok-soft font-semibold text-ink ring-1 ring-ok" : ""}`}>{r.b}</span>
          </div>
          {r.note && <span className="mt-1 block text-xs text-muted">↳ {r.note}</span>}
        </div>
      ))}
      <div className="flex items-center gap-3 bg-accent-soft px-4 py-3 text-sm">
        <Pip mood="happy" className="h-10 w-auto shrink-0" />
        <span>A green cell means plainly <strong>more</strong> of something. It is not an overall winner.</span>
      </div>
    </div>
  );
}

/* ---------- Compare: what the Blender number means ---------- */
export function BlenderExplainer() {
  const bars = [
    { name: "Chip A", v: 412, w: "92%" },
    { name: "Chip B", v: 298, w: "66%" },
  ];
  return (
    <div className="my-6 grid gap-4 rounded-[1.6rem] border border-line bg-surface p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_14rem]">
      <div className="flex flex-col gap-4">
        <span className="flex flex-wrap gap-2 text-xs font-semibold">
          {["3 fixed scenes", "Cycles renderer", "Median of public runs"].map((c) => (
            <span key={c} className="rounded-full bg-surface-2 px-3 py-1">{c}</span>
          ))}
        </span>
        {bars.map((b) => (
          <span key={b.name} className="block">
            <span className="flex justify-between text-sm"><span className="font-semibold">{b.name}</span><span className="tabular-nums text-muted">{b.v} samples/min</span></span>
            <span className="mt-1.5 block h-3 overflow-hidden rounded-full bg-surface-2">
              <span className="block h-full rounded-full bg-signal" style={{ width: b.w }} />
            </span>
          </span>
        ))}
        <span className="text-sm text-muted">Higher is faster. 412 vs 298 means Chip A finishes the same render about 38% faster.</span>
      </div>
      <div className="relative grid place-items-center overflow-hidden rounded-2xl bg-accent-soft p-4">
        <SpotArt name="dial" className="h-28 w-auto" />
        <Pip mood="wow" className="absolute -bottom-2 -right-1 h-16 w-auto" />
      </div>
    </div>
  );
}
