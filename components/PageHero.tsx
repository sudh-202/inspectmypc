import Link from "@/components/Link";
import SpotArt, { type SpotName } from "./art/SpotArt";
import Pip, { type PipMood } from "./art/Pip";

export type HeroTone = "signal" | "ok" | "warn" | "ink";

const STAGE: Record<HeroTone, string> = {
  signal: "bg-accent-soft",
  ok: "bg-ok-soft",
  warn: "bg-warn-soft",
  ink: "bg-surface-2",
};

/** Art panel used by hub pages and tool pages: a tinted stage with a spot illustration and Pip peeking in. */
export function HeroArt({ art, tone = "signal", mood = "happy", compact = false }: { art: SpotName; tone?: HeroTone; mood?: PipMood; compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] border border-line ${STAGE[tone]} ${compact ? "h-40 sm:h-48" : "h-52 sm:h-64 lg:h-full lg:min-h-[17rem]"}`} aria-hidden="true">
      <div className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-signal/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-10 size-44 rounded-full bg-surface/60 blur-2xl" />
      <SpotArt name={art} className="absolute left-1/2 top-1/2 h-[78%] w-auto -translate-x-[58%] -translate-y-1/2" />
      <Pip mood={mood} className="absolute -bottom-3 right-3 h-[46%] w-auto drop-shadow-xl sm:right-5" />
    </div>
  );
}

export default function PageHero(props: {
  crumbs: { name: string; href?: string }[];
  title: string;
  intro: React.ReactNode;
  art: SpotName;
  tone?: HeroTone;
  mood?: PipMood;
  chips?: string[];
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {props.crumbs.map((c, i) => (
          <span key={c.name} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {c.href ? <Link href={c.href} className="hover:text-ink hover:underline">{c.name}</Link> : <span className="text-ink">{c.name}</span>}
          </span>
        ))}
      </nav>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 rounded-[2rem] border border-line bg-surface p-5 sm:p-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-8">
        <div className="flex flex-col justify-center">
          <h1 className="text-[2.1rem] leading-[1.02] sm:text-5xl lg:text-6xl">{props.title}</h1>
          <div className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{props.intro}</div>
          {props.chips && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {props.chips.map((c) => (
                <li key={c} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-sm font-medium text-ink">{c}</li>
              ))}
            </ul>
          )}
          {props.children && <div className="mt-6 flex flex-wrap gap-3">{props.children}</div>}
        </div>
        <HeroArt art={props.art} tone={props.tone} mood={props.mood} />
      </div>
    </div>
  );
}
