"use client";

import { useState, type ReactNode } from "react";
import Link from "@/components/Link";
import { CircleCheck, CircleHelp, CircleX, TriangleAlert, type LucideIcon } from "lucide-react";
import { useDevice } from "@/lib/useDevice";
import { classifyGpu } from "@/lib/detect";
import { saveGpuChoice, useGpuChoice } from "@/lib/gpuChoice";
import { judgeGame, type TierRefs, type TierVerdict, type Verdict } from "@/lib/gpuVerdict";
import GpuPicker from "@/components/game/GpuPicker";
import { memoryCap } from "@/lib/detect";

/*
 * The main answer on a "Can I run" page: a graphics card against the game's minimum and recommended GPUs (the rule is
 * in lib/gpuVerdict.ts). The card is the one the visitor picked, on this page or an earlier one, or else the one the
 * browser reports. When the browser can't name a usable card the picker is open, so there is always a way on.
 */

type Tone = "ok" | "warn" | "bad" | "neutral";

const BADGE: Record<Verdict, [string, Tone]> = {
  meets: ["Meets", "ok"],
  borderline: ["Borderline", "warn"],
  below: ["Below", "bad"],
  unknown: ["Can't compare", "neutral"],
};

const TONE_TEXT: Record<Tone, string> = { ok: "text-ok", warn: "text-warn", bad: "text-bad", neutral: "text-muted" };
const TONE_SOFT: Record<Tone, string> = { ok: "bg-ok-soft text-ok", warn: "bg-warn-soft text-warn", bad: "bg-bad-soft text-bad", neutral: "bg-surface-2 text-muted" };
const TONE_FILL: Record<Tone, string> = { ok: "bg-ok", warn: "bg-warn", bad: "bg-bad", neutral: "bg-muted" };
const TONE_ICON: Record<Tone, LucideIcon> = { ok: CircleCheck, warn: TriangleAlert, bad: CircleX, neutral: CircleHelp };

function Shell({ tone, icon, kicker, title, children }: { tone: Tone; icon?: LucideIcon; kicker: ReactNode; title: ReactNode; children?: ReactNode }) {
  const I = icon ?? TONE_ICON[tone];
  return (
    <div className="rounded-md border border-line bg-surface p-5 sm:p-7">
      <div className="flex items-start gap-4">
        <span className={`grid size-12 shrink-0 place-items-center rounded-2xl sm:size-14 ${TONE_SOFT[tone]}`}>
          <I className="size-6 sm:size-7" aria-hidden="true" strokeWidth={2} />
        </span>
        <div className="min-w-0">
          <p className="text-sm text-muted">{kicker}</p>
          <h2 className={`mt-0.5 text-2xl leading-tight sm:text-3xl ${TONE_TEXT[tone]}`}>{title}</h2>
        </div>
      </div>
      {children}
    </div>
  );
}

const LINK = "text-accent underline underline-offset-4";

/** The estimated gaming speed of two cards, in words. */
function speed(ratio: number, ref: string) {
  if (ratio < 0.97) return <>has about <b className="font-semibold text-ink">{Math.round(ratio * 100)}%</b> of the gaming speed of the {ref}</>;
  if (ratio <= 1.04) return <>is about <b className="font-semibold text-ink">as fast</b> in games as the {ref}</>;
  if (ratio < 1.9) return <>is about <b className="font-semibold text-ink">{Math.round((ratio - 1) * 100)}% faster</b> in games than the {ref}</>;
  return <>is about <b className="font-semibold text-ink">{ratio < 10 ? ratio.toFixed(1).replace(/\.0$/, "") : Math.round(ratio)} times as fast</b> in games as the {ref}</>;
}

function ramLine(need: number, own: number | null, reported: number | null) {
  if (own != null) return own >= need ? `You have ${own} GB, which is enough.` : `You have ${own} GB, which is ${need - own} GB short.`;
  if (reported == null) return "Your browser doesn't say how much you have.";
  if (reported >= need) return "What your browser reports is enough.";
  return reported >= memoryCap() ? `Your browser never reports more than ${reported} GB, so check Task Manager.` : `Your browser reports about ${reported} GB.`;
}

function MacNote({ game, platforms, storeUrl }: { game: string; platforms: string[] | null; storeUrl: string }) {
  const store = <a className={LINK} href={storeUrl} rel="noopener" target="_blank">Steam page</a>;
  if (!platforms) return <>We don&apos;t have the list of systems for {game}. Look for the Apple logo next to the price on its {store}: without it, there is no Mac version there.</>;
  if (platforms.includes("mac")) return <>Steam lists macOS support for {game}, so there is a Mac version. The Mac has its own requirements: check them on the {store}, including whether your chip is named.</>;
  return <>Steam lists {game} for {platforms.includes("linux") ? "Windows and Linux" : "Windows"} only, with no Mac version, so it won&apos;t install on a Mac from Steam whichever chip it has. Our guide on <Link className={LINK} href="/blog/can-a-macbook-play-games/">gaming on a MacBook</Link> covers the ways around that.</>;
}

/** What to expect from graphics built into the processor, from how the minimum card compares with a Steam Deck. */
function builtIn(game: string, deckTimes: number | null): [string, Tone, string] {
  if (deckTimes == null) return ["We can't judge built-in graphics for this one", "neutral", `Your PC reports graphics built into the processor, and we have no speed figure for the minimum card of ${game}.`];
  if (deckTimes >= 3) return ["Unlikely on built-in graphics", "bad", `Your PC reports graphics built into the processor. ${game} asks for a separate card that is several times faster than that.`];
  if (deckTimes >= 1) return ["A stretch for built-in graphics", "warn", `Your PC reports graphics built into the processor. Only the fastest recent ones come near the minimum card for ${game}.`];
  return ["Worth a try on built-in graphics", "ok", `Your PC reports graphics built into the processor. ${game} asks for so little that recent ones can reach the minimum at low settings. Older ones may not.`];
}

export default function GameVerdict({ game, min, rec, platforms, storeUrl, deckTimes }: {
  game: string; min: TierRefs | null; rec: TierRefs | null;
  /** Systems Steam lists, or null when we haven't recorded them. */
  platforms: string[] | null;
  storeUrl: string;
  /** Speed of the weakest minimum card as a multiple of the Steam Deck's graphics; null when unknown. */
  deckTimes: number | null;
}) {
  const d = useDevice();
  const choice = useGpuChoice();
  const [picking, setPicking] = useState(false);
  if (!d) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-5 sm:p-7" aria-busy="true">
        <div className="flex items-center gap-4">
          <div className="size-12 animate-pulse rounded-2xl bg-surface-2 sm:size-14" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-40 max-w-full animate-pulse rounded bg-surface-2" />
            <div className="h-6 w-64 max-w-full animate-pulse rounded bg-surface-2" />
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="h-28 animate-pulse rounded-2xl bg-surface-2" />
          <div className="h-28 animate-pulse rounded-2xl bg-surface-2" />
        </div>
        <p className="sr-only">Checking your graphics card</p>
      </div>
    );
  }

  const found = d.gpuMatch?.gpu.fp32Gflops ? d.gpuMatch : null;
  const card = choice?.gpu ?? found?.gpu ?? null;
  const mac = d.ua.os === "macOS" && !choice;
  const handheld = d.ua.deviceType === "Phone" || d.ua.deviceType === "Tablet";
  const reported = d.gpu.cleanName && !d.gpu.masked ? d.gpu.cleanName : null;

  if (!card) {
    const kind = classifyGpu(reported);
    const [title, tone, text]: [string, Tone, ReactNode] = handheld
      ? ["Which PC do you want to check?", "neutral", <>You&apos;re on a phone or tablet, so pick the graphics card of the PC you want to play {game} on.</>]
      : mac
        ? [!platforms ? "On a Mac? Check for a Mac version first" : platforms.includes("mac") ? "Yes, there is a Mac version" : "Not on this Mac", !platforms ? "neutral" : platforms.includes("mac") ? "ok" : "bad", <MacNote key="mac" game={game} platforms={platforms} storeUrl={storeUrl} />]
        : d.gpu.software
          ? ["Pick your card to get an answer", "neutral", "Your browser draws this page without the graphics card, so it can't tell us which one you have."]
          : kind === "integrated"
            ? builtIn(game, deckTimes)
            : ["Pick your card to get an answer", "neutral", reported ? "We don't have speed figures for this card. If the PC has another one, pick it below." : "Your browser hides the name of your graphics card."];
    return (
      <Shell tone={tone} kicker={reported ? <>Your browser reports: <span className="break-words font-mono text-ink">{reported}</span></> : <>Your PC vs {game}</>} title={title}>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:pl-18">{text}</p>
        <p className="mt-5 mb-2 text-sm font-semibold">{handheld ? "Pick the card in your PC" : mac ? "Checking a Windows PC instead? Pick its card" : kind === "integrated" ? "Is there a second, faster card in this PC? Browsers often report the weaker one" : "Pick your card and get the same check"}</p>
        <GpuPicker current={null} />
      </Shell>
    );
  }

  const laptop = choice ? choice.laptop : !!found?.laptopVariant;
  const own = choice?.ramGB ?? null;
  const verdicts = judgeGame({ vendor: card.vendor, perf: card.perf!, rt: card.rt, architecture: card.architecture, memoryGB: card.memoryGB }, { min, rec });
  const results = ([[min, verdicts.min], [rec, verdicts.rec]] as [TierRefs | null, TierVerdict | null][]).filter((x): x is [TierRefs, TierVerdict] => !!x[0] && !!x[1]);
  const m = verdicts.min?.verdict ?? "unknown", r = verdicts.rec?.verdict;
  const ramShort = own != null && min?.ramGB != null && own < min.ramGB;
  const ramLow = own != null && rec?.ramGB != null && own < rec.ramGB;
  const [tone, title]: [Tone, string] =
    verdicts.min?.noRt ? ["bad", "No: needs ray tracing hardware"]
    : verdicts.min?.noFamily ? ["bad", "No: this card family isn't supported"]
    : ramShort && m === "meets" ? ["warn", "The graphics card is fine, the RAM is short"]
      : r === "meets" ? (ramLow ? ["ok", "Yes, though more RAM is recommended"] : ["ok", "Yes, at recommended settings"])
        : m === "meets" ? ["ok", "Yes, at minimum settings"]
          : m === "borderline" ? ["warn", "Borderline, close to the minimum"]
            : m === "below" ? ["bad", "Probably not"]
              : ["neutral", "We have no figures for the cards this game lists"];

  return (
    <Shell tone={tone} kicker={<>Your graphics card vs {game}</>} title={title}>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted sm:pl-18">
        <p className="min-w-0">
          {choice ? "You picked: " : "Detected: "}
          <Link className="font-mono font-semibold text-ink underline decoration-line underline-offset-4 hover:text-accent" href={`/gpu/${card.slug}/`}>
            {card.vendor} {card.name}
          </Link>
          {laptop && " (laptop version)"}{own != null && `, ${own} GB RAM`}
        </p>
        <button type="button" aria-expanded={picking} onClick={() => setPicking(!picking)} className={`py-2 font-semibold ${LINK}`}>
          {picking ? "Close" : choice ? "Change" : "Not your card? Pick it"}
        </button>
        {choice && !picking && <button type="button" onClick={() => saveGpuChoice(null)} className="py-2 underline underline-offset-4 hover:text-ink">Forget it</button>}
      </div>
      {!choice && !picking && <p className="mt-1 text-xs leading-relaxed text-muted sm:pl-18">Laptops with two graphics chips often report the weaker one.</p>}
      {picking && <div className="mt-3"><GpuPicker key={choice?.gpu.slug ?? "new"} current={choice} onDone={() => setPicking(false)} /></div>}
      {mac && <p className="mt-3 rounded-2xl bg-surface-2 p-4 text-sm leading-relaxed text-muted"><MacNote game={game} platforms={platforms} storeUrl={storeUrl} /></p>}

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
        {results.map(([t, v]) => {
          const [badge, btone] = BADGE[v.verdict];
          const pct = v.ratio != null ? Math.round(v.ratio * 100) : null;
          return (
            <div key={t.label} className="min-w-0 rounded-2xl bg-surface-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display font-bold">{t.label}</p>
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${TONE_SOFT[btone]}`}>{badge}</span>
              </div>
              {v.noRt ? (
                <p className="mt-3 text-sm leading-relaxed text-muted">{game} requires a graphics card with ray tracing hardware, and the {card.name} has none. Lower settings do not change that.</p>
              ) : v.noFamily ? (
                <p className="mt-3 text-sm leading-relaxed text-muted">The publisher does not support the {card.name}&apos;s card family for {game}, however fast the card is.</p>
              ) : v.viaRecommended && v.verdict === "meets" ? (
                <p className="mt-3 text-sm leading-relaxed text-muted">Your card meets the recommended requirement, so it meets this one too.</p>
              ) : v.ref && pct != null ? (
                <>
                  {/* Meter: the tick in the middle is the listed card; the bar is your card, capped at 2x. */}
                  <div className="relative mt-3 h-2 rounded-full bg-bg" role="img" aria-label={`Your card has ${pct}% of the estimated gaming speed of the ${v.ref.name}`}>
                    <div className={`h-full rounded-full ${TONE_FILL[btone]}`} style={{ width: `${Math.min(pct, 200) / 2}%` }} />
                    <div className="absolute -top-1 left-1/2 h-4 w-0.5 -translate-x-1/2 rounded bg-ink/70" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Your card {speed(v.ratio!, `${v.ref.vendor} ${v.ref.name}`)}
                    {v.vramShort ? `, but has less video memory (${card.memoryGB} GB, ${v.vramNeed} GB wanted)` : ""}.
                    {v.cross ? " That is another brand, so treat it as a rough guide." : ""}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-sm text-muted">The listed card isn&apos;t in our data, so there is nothing to compare with.</p>
              )}
              {t.ramGB != null && (
                <p className="mt-2 border-t border-line pt-2 text-sm text-muted">
                  RAM: <span className="font-mono text-ink">{t.ramGB} GB</span>. {ramLine(t.ramGB, own, choice ? null : d.memory)}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {laptop && <p className="mt-3 text-xs text-muted">A laptop card is slower than the desktop card of the same name, so leave some margin.</p>}

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted sm:max-w-xl">
          We compare video memory and estimated gaming speed, based on Tom&apos;s Hardware&apos;s published 1080p tests and,
          for untested cards, on their specs. It is not a benchmark of this game. Processor and storage aren&apos;t checked,
          because browsers can&apos;t see them.
        </p>
        <Link href="/check-my-pc-performance/" className="btn-signal shrink-0 rounded-xl px-5 py-3 text-center font-bold">
          Test my PC&apos;s performance
        </Link>
      </div>
    </Shell>
  );
}
