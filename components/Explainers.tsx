/*
 * Explainer blocks used inside long-form prose. They use divs and spans only, because the
 * unlayered .prose-site rules would otherwise restyle lists, links and headings inside them.
 */
import Link from "@/components/Link";
import { badgeFor } from "@/lib/brandBadge";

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

/** A matchup: each chip under its own maker's logo, facing the other. */
export function PairCard({ href, a, b }: { href: string; a: { name: string; vendor: string }; b: { name: string; vendor: string } }) {
  const side = (c: { name: string; vendor: string }) => (
    <span className="flex min-w-0 flex-col items-center gap-2.5 text-center">
      <BrandBadge vendor={c.vendor} name={`${c.vendor} ${c.name}`} className="!h-14 !w-24 !p-2" />
      <span className="break-words text-sm font-semibold leading-tight text-ink">{c.name}</span>
    </span>
  );
  return (
    <Link href={href} className="group grid h-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2 rounded-xl border border-line bg-surface px-3 py-5 transition-colors hover:border-signal">
      {side(a)}
      <span className="mt-4 grid size-7 place-items-center rounded-full bg-signal font-display text-[11px] font-extrabold text-signal-ink" aria-label="versus">vs</span>
      {side(b)}
    </Link>
  );
}

/* ---------- Benchmarks: browser vs desktop ---------- */
const DESKTOP_TOOLS: { name: string; use: string }[] = [
  { name: "Cinebench", use: "Native CPU render. Compare with published reviews." },
  { name: "Geekbench", use: "Mixed CPU tasks with a public results database." },
  { name: "3DMark", use: "DirectX and Vulkan game scenes, ray tracing included." },
  { name: "CrystalDiskMark", use: "Bypasses the file cache to show real drive speed." },
  { name: "MemTest86", use: "Boots from USB and checks every memory address for errors." },
];

function Side({ title, points }: { title: string; points: [string, boolean][] }) {
  return (
    <div className="border-t-[3px] border-ink pt-4">
      <span className="block font-display text-xl font-extrabold leading-tight">{title}</span>
      <span className="mt-3 block divide-y divide-line">
        {points.map(([p, ok]) => (
          <span key={p} className="flex items-start gap-3 py-2">
            <span className={`w-3 shrink-0 text-center font-bold ${ok ? "text-ok" : "text-muted"}`} aria-label={ok ? "Good" : "Limit"} role="img">{ok ? "+" : "–"}</span>
            <span>{p}</span>
          </span>
        ))}
      </span>
    </div>
  );
}

export function BrowserVsDesktop() {
  return (
    <div className="my-8">
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <Side
          title="Browser benchmark"
          points={[
            ["Runs in under a minute, nothing to install", true],
            ["Great for before/after checks on the same PC", true],
            ["Can't read temperatures, clocks or voltages", false],
            ["Scores can't be compared with desktop tools", false],
          ]}
        />
        <Side
          title="Desktop benchmark"
          points={[
            ["Native code with full hardware access", true],
            ["Numbers reviewers and forums recognise", true],
            ["Needs a download and admin rights", false],
            ["Takes longer to set up and run", false],
          ]}
        />
      </div>
      <span className="mt-10 block font-display text-lg font-extrabold leading-tight">When to reach for a desktop tool</span>
      <span className="mt-3 block divide-y divide-line border-y border-line">
        {DESKTOP_TOOLS.map((t) => (
          <span key={t.name} className="grid gap-x-6 py-2.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
            <span className="font-semibold text-ink">{t.name}</span>
            <span className="text-muted">{t.use}</span>
          </span>
        ))}
      </span>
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
    <div className="my-6 overflow-hidden rounded-md border border-line bg-surface">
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
      <div className="flex items-center gap-3 border-t border-line px-4 py-3 text-sm">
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
    <div className="my-6 rounded-md border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-col gap-4">
        <span className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-badge src="/images/brands/blender.svg" alt="Blender logo" width={72} height={59} loading="lazy" className="h-14 w-auto shrink-0" />
          <span><span className="block font-display text-xl font-extrabold leading-tight">Blender Benchmark</span><span className="mt-0.5 block text-sm text-muted">Three fixed scenes, one number: the median of public runs.</span></span>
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
    </div>
  );
}

/* ---------- Compare: check your own hardware ---------- */
const OWN: { href: string; img: string; alt: string; title: string; text: string }[] = [
  { href: "/cpu-benchmark/", img: "/images/tools/cpu-stress-test.webp", alt: "Throughput graph with one bar per processor thread", title: "CPU benchmark", text: "One thread, then all of them." },
  { href: "/gpu-benchmark/", img: "/images/tools/gpu-stress-test.webp", alt: "The 3D scene the graphics test draws", title: "GPU benchmark", text: "Three 3D scenes at 1080p." },
  { href: "/gpu-detector/", img: "/images/tools/gpu-detector.webp", alt: "The detector naming a graphics chip", title: "GPU detector", text: "Names the card in this PC." },
];

export function CheckYourOwn() {
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {OWN.map((o) => (
        <li key={o.href}>
          <Link href={o.href} className="group block overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-signal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={o.img} alt={o.alt} width={640} height={400} loading="lazy" decoding="async" className="block aspect-[16/10] w-full bg-[#19191d] object-cover object-left-top" />
            <span className="block p-4"><span className="block font-display text-lg font-bold leading-tight">{o.title}</span><span className="mt-1 block text-sm text-muted">{o.text}</span></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
