import GameArt from "@/components/GameArt";

const BARS: [string, string, number][] = [
  ["CPU", "12 threads", 86],
  ["Graphics", "GeForce RTX 4070", 78],
  ["Memory", "16 GB", 70],
  ["Display", "2560 × 1440, 144 Hz", 92],
];

/**
 * Hero visual: a clean monitor showing a sample InspectMyPC report, with two floating result cards
 * (a game check and a dead-pixel check). Pure HTML/CSS plus one poster image, so it is light and crisp at any size.
 */
export default function HeroDevice() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-6 pt-4 lg:max-w-none">
      {/* soft glow */}
      <div className="pointer-events-none absolute -inset-6 -z-10 opacity-60 blur-3xl" aria-hidden="true">
        <div className="absolute left-[10%] top-[15%] size-56 rounded-full bg-signal/30" />
        <div className="absolute bottom-[5%] right-[5%] size-64 rounded-full bg-warn/20" />
      </div>

      {/* monitor */}
      <div className="rounded-[1.75rem] border border-line bg-surface p-2.5 shadow-2xl shadow-black/20 sm:p-3">
        <div className="rounded-[1.25rem] bg-bg p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-bad/70" /><span className="size-2.5 rounded-full bg-signal/80" /><span className="size-2.5 rounded-full bg-ok/70" />
            <span className="ml-2 truncate rounded-full bg-surface-2 px-3 py-1 font-mono text-[11px] text-muted">inspectmypc.com/check-my-pc</span>
          </div>
          <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 sm:gap-6">
            <div className="relative grid size-24 place-items-center sm:size-32">
              <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden="true">
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--surface-2)" strokeWidth="11" />
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--signal)" strokeWidth="11" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 50 * 0.82} 999`} />
              </svg>
              <div className="text-center">
                <p className="font-display text-3xl font-extrabold leading-none sm:text-4xl">82</p>
                <p className="mt-0.5 text-[11px] font-semibold text-muted">Great</p>
              </div>
            </div>
            <ul className="space-y-2.5">
              {BARS.map(([k, v, p]) => (
                <li key={k}>
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-semibold">{k}</span>
                    <span className="truncate text-muted">{v}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
                    <div className="h-full rounded-full bg-signal" style={{ width: `${p}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 rounded-xl bg-surface-2 px-3 py-2.5">
            <div className="flex justify-between text-[11px] text-muted"><span>Frame time</span><span className="font-mono text-ink">144 Hz</span></div>
            <svg viewBox="0 0 300 36" className="mt-1 h-8 w-full" preserveAspectRatio="none" aria-hidden="true">
              <polyline fill="none" stroke="var(--signal)" strokeWidth="2" strokeLinejoin="round" points="0,20 20,19 40,21 60,18 80,20 95,9 105,22 120,19 140,20 160,18 180,21 195,12 205,20 220,19 240,21 260,18 280,20 300,19" />
            </svg>
          </div>
          <p className="mt-3 text-center text-[11px] text-muted">Sample report. Yours appears when you scan.</p>
        </div>
      </div>
      {/* stand */}
      <div className="mx-auto h-6 w-20 bg-gradient-to-b from-line to-surface-2" aria-hidden="true" />
      <div className="mx-auto h-2.5 w-44 rounded-full bg-line" aria-hidden="true" />

      {/* Phones: one tidy results card under the monitor. */}
      <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface sm:hidden">
        <div className="flex items-center gap-3 p-3">
          <div className="w-20 shrink-0 overflow-hidden rounded-lg"><GameArt appId={1091500} slug="cyberpunk-2077" title="Cyberpunk 2077" /></div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">Cyberpunk 2077</p>
            <p className="text-xs text-muted">Can it run?</p>
          </div>
          <span className="shrink-0 rounded-full bg-ok-soft px-2.5 py-1 text-xs font-semibold text-ok">Recommended</span>
        </div>
        <div className="flex items-center gap-3 p-3">
          <div className="grid w-20 shrink-0 grid-cols-6 gap-1 rounded-lg bg-surface-2 p-2" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => <span key={i} className="aspect-square rounded-[2px] bg-ok/70" />)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">Dead pixel test</p>
            <p className="text-xs text-muted">Full-screen colour check</p>
          </div>
          <span className="shrink-0 rounded-full bg-ok-soft px-2.5 py-1 text-xs font-semibold text-ok">0 found</span>
        </div>
      </div>

      {/* sm and up: the same two results float over the monitor's corners. */}
      <div className="absolute -right-6 top-0 hidden w-60 items-center gap-3 rounded-2xl border border-line bg-surface/90 p-2.5 shadow-xl backdrop-blur sm:flex">
        <div className="w-20 shrink-0 overflow-hidden rounded-lg"><GameArt appId={1091500} slug="cyberpunk-2077" title="Cyberpunk 2077" /></div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">Cyberpunk 2077</p>
          <p className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-ok-soft px-2 py-0.5 text-[11px] font-semibold text-ok">Meets recommended</p>
        </div>
      </div>
      <div className="absolute -left-6 bottom-14 hidden rounded-2xl border border-line bg-surface/90 p-3 shadow-xl backdrop-blur sm:block">
        <div className="grid grid-cols-6 gap-1" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => <span key={i} className="size-2.5 rounded-[3px] bg-ok/70" />)}
        </div>
        <p className="mt-2 text-xs font-bold">Dead pixel test</p>
        <p className="text-[11px] text-muted">0 stuck pixels found</p>
      </div>
    </div>
  );
}
