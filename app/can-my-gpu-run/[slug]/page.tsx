import type { ReactNode } from "react";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import GameArt from "@/components/GameArt";
import type { TierRefs } from "@/lib/gpuVerdict";
import GameVerdict from "@/components/game/GameVerdict";
import RequirementsTable, { parseTier } from "@/components/game/RequirementsTable";
import CompatibleGpus from "@/components/game/CompatibleGpus";
import { GAMES, UNSUPPORTED, gameMeeting, needsRt, resolvedReqGpus, type Game, type ReqTier } from "@/lib/gpuData";
import AnalysisSection from "@/components/AnalysisSection";
import { gameAnalysis, deckTimes, gamePlatforms } from "@/lib/gameText";
import { postsForGame } from "@/lib/blog";
import { GuideLinks } from "@/components/Scheduled";
import { isIndexable } from "@/lib/indexTier";
import { pageMeta, breadcrumbLd, faqLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return GAMES.map((g) => ({ slug: g.slug }));
}

function game(slug: string) {
  return GAMES.find((g) => g.slug === slug);
}

function gpuNames(t: ReqTier | null) {
  return t ? t.gpus.map((g) => g.name).join(" or ") : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = game(slug)!;
  return pageMeta({
    title: `Can I Run ${g.name}? Requirements Check`,
    description: `Check if your graphics card can run ${g.name}. Minimum GPU: ${gpuNames(g.minimum)}.${g.recommended ? ` Recommended: ${gpuNames(g.recommended)}.` : ""} Official Steam requirements, checked in your browser.`.slice(0, 300),
    path: `/can-my-gpu-run/${g.slug}/`,
    googlebotNoindex: !isIndexable("game", g.slug),
  });
}

function tierRefs(label: string, t: ReqTier | null, game: Game): TierRefs | null {
  if (!t) return null;
  return {
    label,
    needsRt: needsRt(game),
    unsupported: UNSUPPORTED[game.slug]?.architectures ?? [],
    rtxOnly: !!UNSUPPORTED[game.slug]?.rtxOnly,
    ramGB: t.ramGB,
    vramGB: t.vramGB,
    refs: resolvedReqGpus(t).map((r) => ({ slug: r.gpu.slug, name: r.gpu.name, vendor: r.gpu.vendor, perf: r.gpu.perf!, memoryGB: r.gpu.memoryGB })),
  };
}

/** "70 GB" out of a Steam storage line like "70 GB available space". */
function storageSize(line: string | undefined) {
  const m = line?.match(/(\d+(?:[.,]\d+)?)\s*(TB|GB|MB)/i);
  return m ? `${m[1]} ${m[2].toUpperCase()}` : null;
}

interface Fact { label: string; value: string; sub?: string }

function quickFacts(min: ReqTier, rec: ReqTier | null): Fact[] {
  const facts: Fact[] = [];
  const more = (t: ReqTier) => (t.gpus.length > 1 ? "or equivalent" : undefined);
  if (min.gpus[0]) facts.push({ label: "Minimum GPU", value: min.gpus[0].name, sub: more(min) });
  if (rec?.gpus[0]) facts.push({ label: "Recommended GPU", value: rec.gpus[0].name, sub: more(rec) });
  if (min.ramGB) {
    facts.push({
      label: "Memory",
      value: `${min.ramGB} GB`,
      sub: rec?.ramGB && rec.ramGB !== min.ramGB ? `${rec.ramGB} GB recommended` : undefined,
    });
  }
  const size = storageSize(parseTier(min).rows.Storage);
  if (size) facts.push({ label: "Storage", value: size });
  return facts;
}

const LINK = "text-accent underline underline-offset-4";

const TIPS: { title: string; body: ReactNode }[] = [
  {
    title: "Processor",
    body: (
      <>
        Find your processor model in Windows Settings &gt; System &gt; About and compare it with the processor row
        above. Our guide <Link className={LINK} href="/blog/what-cpu-do-i-have/">What CPU do I have?</Link> helps.
      </>
    ),
  },
  {
    title: "Memory",
    body: <>Check installed RAM in Task Manager &gt; Performance &gt; Memory, because browsers can&apos;t report more than 8 GB.</>,
  },
  {
    title: "Storage",
    body: <>Many newer games also list an SSD. Installing to a hard drive can mean long loads and stutter even when the rest of the PC qualifies.</>,
  },
];

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = game(slug);
  if (!g) notFound();
  const analysis = isIndexable("game", g.slug) ? gameAnalysis(g) : null;
  const faqs = analysis?.faqs ?? [
    { q: `What graphics card do I need to run ${g.name}?`, a: `The minimum requirement on Steam lists ${gpuNames(g.minimum)}.${g.recommended ? ` For the recommended experience the publisher lists ${gpuNames(g.recommended)}.` : ""}` },
    ...(g.minimum.ramGB ? [{ q: `How much RAM does ${g.name} need?`, a: `${g.minimum.ramGB} GB minimum${g.recommended?.ramGB ? `, ${g.recommended.ramGB} GB recommended` : ""}, according to the official Steam requirements.` }] : []),
  ];
  // The 12 games after this one in the A-Z list (wrapping), so each page links a different set.
  const idx = GAMES.findIndex((x) => x.slug === g.slug);
  const others = Array.from({ length: Math.min(12, GAMES.length - 1) }, (_, i) => GAMES[(idx + 1 + i) % GAMES.length]);
  const facts = quickFacts(g.minimum, g.recommended);
  const meeting = gameMeeting(g);
  const guides = postsForGame(g.slug).map((p) => ({ slug: p.slug, title: p.title, publishAt: p.publishAt }));

  return (
    <div className="pb-16">
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Can my GPU run it?", path: "/can-my-gpu-run/" }, { name: g.name, path: `/can-my-gpu-run/${g.slug}/` }]), faqLd(faqs)]} />

      {/* Hero: the question on the left, the game's official store art on the right. */}
      <section>
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            <Link href="/" className="hover:text-ink">Home</Link><span aria-hidden="true">/</span>
            <Link href="/can-my-gpu-run/" className="hover:text-ink">Can my GPU run it?</Link><span aria-hidden="true">/</span>
            <span className="min-w-0 break-words text-ink">{g.name}</span>
          </nav>
          <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-14">
            <div className="w-full md:order-2">
              <GameArt appId={g.steamAppId} slug={g.slug} title={g.name} large className="rounded-md" />
            </div>
            <div className="min-w-0 md:order-1">
              <h1 className="break-words text-[2rem] leading-[1.02] sm:text-5xl">Can I run {g.name}?</h1>
              <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">
                Your graphics card checked against {g.name}&apos;s official Steam requirements, right in your browser.
                Nothing to download.
              </p>
              {facts.length > 0 && (
                <dl className="mt-6 divide-y divide-line border-y border-line">
                  {facts.map((f) => (
                    <div key={f.label} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-x-4 py-2.5">
                      <dt className="text-muted">{f.label}</dt>
                      <dd className="break-words font-semibold">{f.value}{f.sub && <span className="block text-sm font-normal text-muted">{f.sub}</span>}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <a href="#verdict" className="btn-signal mt-6 inline-flex rounded-xl px-5 py-3 font-bold">
                Check my PC
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 sm:space-y-16">
        {/* The answer. */}
        <section id="verdict" aria-label={`Can your PC run ${g.name}?`} className="scroll-mt-24">
          <GameVerdict
            game={g.name}
            min={tierRefs("Minimum", g.minimum, g)}
            rec={tierRefs("Recommended", g.recommended, g)}
            platforms={gamePlatforms(g)}
            storeUrl={g.sourceUrl}
            deckTimes={deckTimes(g)}
          />
          {guides.length > 0 && (
            <GuideLinks
              items={guides}
              max={3}
              group="game-guides"
              heading={`Our guide to ${g.name} on PC`}
              wrapperClass="mt-6 border-l-[3px] border-signal pl-5"
              headingClass="text-sm text-muted"
              ulClass="mt-1 space-y-1"
              linkClass="font-display text-lg font-bold leading-snug underline decoration-line underline-offset-4 hover:text-accent"
            />
          )}
        </section>

        {/* Requirements, side by side. */}
        <section>
          <h2 className="text-2xl leading-tight sm:text-3xl">{g.name} system requirements</h2>
          <p className="mt-1 mb-5 text-sm text-muted">Minimum and recommended PC specs, as listed by the publisher.</p>
          <RequirementsTable minimum={g.minimum} recommended={g.recommended} />
          <p className="mt-4 text-xs text-muted">
            Source: <a className="underline" href={g.sourceUrl} rel="noopener" target="_blank">{g.name} on Steam</a>, retrieved {g.fetched}. Publishers update requirements, so check the store page before buying.
          </p>
        </section>

        {/* Which cards qualify. */}
        {meeting.min.length > 0 && (
          <section>
            <h2 className="text-2xl leading-tight sm:text-3xl">Which graphics cards can run {g.name}?</h2>
            <p className="mt-1 max-w-3xl text-sm text-muted">
              At least as fast in games as the publisher&apos;s card of the same brand, with as much video memory.{needsRt(g) ? " Cards without ray tracing hardware are left out: this game requires it." : ""}{UNSUPPORTED[g.slug] ? ` ${UNSUPPORTED[g.slug].note}` : ""}
            </p>
            <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
              <CompatibleGpus groups={meeting.min} tier={g.minimum} label="Minimum" compact={!!analysis} />
              {meeting.rec.length > 0 && <CompatibleGpus groups={meeting.rec} tier={g.recommended} label="Recommended" compact={!!analysis} />}
            </div>
            <p className="mt-3 text-xs text-muted">{g.name}&apos;s publisher may support other cards too; this list only covers cards in our database.</p>
          </section>
        )}

        {/* The rest of the PC: generic tips only on pages without the page-specific analysis. */}
        {!analysis && (
        <section>
          <h2 className="text-2xl leading-tight sm:text-3xl">Checking the rest of your PC</h2>
          <p className="mt-1 max-w-3xl text-sm text-muted">The GPU is usually the deciding factor, but not the only one.</p>
          <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-6 md:grid-cols-3">
            {TIPS.map((t) => (
              <div key={t.title} className="min-w-0 border-t-[3px] border-signal pt-3">
                <h3 className="text-lg">{t.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 max-w-3xl">
            <p className="min-w-0 leading-relaxed text-muted">
              Meeting the minimum generally means the game runs at low settings and modest resolution. If you&apos;re near
              the line, the <Link className={LINK} href="/check-my-pc-performance/">performance test</Link> can
              confirm your GPU isn&apos;t being held back by power settings, and the{" "}
              <Link className={LINK} href="/gpu-detector/">GPU detector</Link> confirms the browser is
              using your dedicated card.
            </p>
          </div>
        </section>

        )}

        {analysis && <AnalysisSection analysis={analysis} title={`${g.name} on your PC`} />}

        {/* More games. */}
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="text-2xl leading-tight sm:text-3xl">More games</h2>
            <Link href="/can-my-gpu-run/" className="text-sm font-semibold text-accent underline underline-offset-4">All games</Link>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug} className="min-w-0">
                <Link href={`/can-my-gpu-run/${o.slug}/`} className="group block">
                  <GameArt appId={o.steamAppId} slug={o.slug} title={o.name} className="rounded-md" />
                  <span className="mt-2 block break-words text-sm leading-snug font-semibold decoration-signal decoration-[3px] underline-offset-4 group-hover:underline">{o.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
