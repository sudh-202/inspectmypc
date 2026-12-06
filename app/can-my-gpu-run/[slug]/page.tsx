import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import GameArt from "@/components/GameArt";
import { GameGpuCheck, type TierRefs } from "@/components/tools/GpuCompare";
import { GAMES, gpusMeeting, resolvedReqGpus, type Game, type ReqTier } from "@/lib/gpuData";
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
  });
}

function tierRefs(label: string, t: ReqTier | null): TierRefs | null {
  if (!t) return null;
  return {
    label,
    ramGB: t.ramGB,
    vramGB: t.vramGB,
    refs: resolvedReqGpus(t).map((r) => ({ slug: r.gpu.slug, name: r.gpu.name, vendor: r.gpu.vendor, fp32Gflops: r.gpu.fp32Gflops!, memoryGB: r.gpu.memoryGB })),
  };
}

function ReqList({ title, t }: { title: string; t: ReqTier }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <h3 className="mb-2 font-semibold">{title}</h3>
      <ul className="space-y-1.5 text-sm">
        {t.text.map((line, i) => {
          const m = line.match(/^([^:]{2,30}):\s*(.*)$/);
          return (
            <li key={i}>
              {m ? <><span className="text-muted">{m[1]}:</span> {m[2]}</> : line}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Meeting({ g, tier, label }: { g: Game; tier: ReqTier | null; label: string }) {
  const groups = gpusMeeting(tier);
  const vendors = Object.keys(groups);
  if (!vendors.length) return null;
  return (
    <section>
      <h2 className="mb-1 text-xl font-semibold">Graphics cards that meet the {label.toLowerCase()} requirement</h2>
      <p className="mb-3 text-sm text-muted">
        Cards from our database with at least the compute and video memory of the listed card from the same brand.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {vendors.map((v) => (
          <div key={v} className="rounded-xl border border-line bg-surface p-4">
            <p className="text-sm text-muted">{v}: at least the {groups[v].reference.name}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {groups[v].gpus.map((x) => (
                <li key={x.slug}>
                  <Link className="inline-block rounded-md bg-surface-2 px-2 py-1 text-xs hover:text-accent" href={`/gpu/${x.slug}/`}>{x.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted">{g.name}&apos;s publisher may support other cards too; this list only covers cards in our database.</p>
    </section>
  );
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = game(slug);
  if (!g) notFound();
  const tiers = [tierRefs("Minimum", g.minimum), tierRefs("Recommended", g.recommended)].filter(Boolean) as TierRefs[];
  const faqs = [
    { q: `What graphics card do I need to run ${g.name}?`, a: `The minimum requirement on Steam lists ${gpuNames(g.minimum)}.${g.recommended ? ` For the recommended experience the publisher lists ${gpuNames(g.recommended)}.` : ""}` },
    ...(g.minimum.ramGB ? [{ q: `How much RAM does ${g.name} need?`, a: `${g.minimum.ramGB} GB minimum${g.recommended?.ramGB ? `, ${g.recommended.ramGB} GB recommended` : ""}, according to the official Steam requirements.` }] : []),
    { q: `Can I check if my PC can run ${g.name} without downloading anything?`, a: "Yes. This page reads your graphics card from the browser and compares it with the requirements. Browsers can't see your CPU model or exact RAM, so compare those with the full list yourself." },
  ];
  const others = GAMES.filter((x) => x.slug !== g.slug).slice(0, 12);
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Can my GPU run it?", path: "/can-my-gpu-run/" }, { name: g.name, path: `/can-my-gpu-run/${g.slug}/` }]), faqLd(faqs)]} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span>
        <Link href="/can-my-gpu-run/" className="hover:text-ink">Can my GPU run it?</Link><span className="mx-2">/</span>
        <span className="text-ink">{g.name}</span>
      </nav>
      <div className="grid items-center gap-6 md:grid-cols-[1fr_minmax(0,22rem)]">
        <div>
          <h1 className="text-[2rem] leading-[1.02] sm:text-5xl">Can I run {g.name}?</h1>
          <p className="mt-3 max-w-3xl text-lg text-muted">
            Your graphics card checked against {g.name}&apos;s official PC requirements, plus the full minimum and
            recommended specs from Steam.
          </p>
        </div>
        <GameArt appId={g.steamAppId} slug={g.slug} title={g.name} className="rounded-2xl border border-line" />
      </div>
      <div className="mt-6"><GameGpuCheck game={g.name} tiers={tiers} /></div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0 space-y-10">
          <section>
            <h2 className="mb-3 text-xl font-semibold">{g.name} system requirements</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <ReqList title="Minimum" t={g.minimum} />
              {g.recommended ? <ReqList title="Recommended" t={g.recommended} /> : <div className="rounded-xl border border-line p-4 text-sm text-muted">The publisher lists no recommended specs.</div>}
            </div>
            <p className="mt-2 text-xs text-muted">
              Source: <a className="underline" href={g.sourceUrl} rel="noopener" target="_blank">{g.name} on Steam</a>, retrieved {g.fetched}. Publishers update requirements, so check the store page before buying.
            </p>
          </section>
          <Meeting g={g} tier={g.minimum} label="Minimum" />
          {g.recommended && <Meeting g={g} tier={g.recommended} label="Recommended" />}
          <section className="prose-site">
            <h2>Checking the rest of your PC</h2>
            <p>
              The GPU is usually the deciding factor, but not the only one. Find your processor model in Windows
              Settings &gt; System &gt; About and compare it with the CPU line above (our guide <Link href="/blog/what-cpu-do-i-have/">What CPU do I have?</Link> helps).
              Check installed RAM in Task Manager &gt; Performance &gt; Memory, because browsers can&apos;t report more
              than 8 GB. Many newer games also list an SSD; installing to a hard drive can mean long loads and
              stutter even when the rest of the PC qualifies.
            </p>
            <p>
              Meeting the minimum generally means the game runs at low settings and modest resolution. If you&apos;re
              near the line, the <Link href="/check-my-pc-performance/">performance test</Link> can confirm your GPU
              isn&apos;t being held back by power settings, and the <Link href="/gpu-detector/">GPU detector</Link>{" "}
              confirms the browser is using your dedicated card.
            </p>
          </section>
        </div>
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <p className="mb-2 text-xs font-medium text-muted">Other games</p>
          <ul className="space-y-1.5 text-sm">
            {others.map((o) => <li key={o.slug}><Link className="hover:text-accent" href={`/can-my-gpu-run/${o.slug}/`}>{o.name}</Link></li>)}
          </ul>
          <Link href="/can-my-gpu-run/" className="mt-3 inline-block text-sm text-accent underline">All games</Link>
        </aside>
      </div>
    </div>
  );
}
