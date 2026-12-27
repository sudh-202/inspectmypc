import AdSlot from "@/components/AdSlot";
import { PageAds } from "@/components/Ads";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { GpuVsYours } from "@/components/tools/GpuCompare";
import { Badge } from "@/components/ui";
import { GPUS, gpuBySlug, gamesForGpu, similarGpus, tflops, launchYear, type Gpu } from "@/lib/gpuData";
import { badgeFor } from "@/lib/brandBadge";
import AnalysisSection from "@/components/AnalysisSection";
import { gpuAnalysis } from "@/lib/analysis";
import { isIndexable } from "@/lib/indexTier";
import { pageMeta, breadcrumbLd, faqLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return GPUS.map((g) => ({ slug: g.slug }));
}

function summary(g: Gpu) {
  const bits = [
    g.memoryGB ? `${g.memoryGB} GB ${g.memoryType ?? ""}`.trim() : null,
    tflops(g) ? `${tflops(g)} TFLOPS FP32` : null,
    g.tdpW ? `${g.tdpW} W` : null,
  ].filter(Boolean);
  return bits.join(", ");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = gpuBySlug(slug)!;
  const s = summary(g);
  return pageMeta({
    title: `${g.fullName} Specs${s ? `: ${s}` : ""}`,
    description: `${g.fullName} specifications: ${[g.launch ? `launched ${launchYear(g)}` : null, g.architecture, s, g.bandwidthGBs ? `${g.bandwidthGBs} GB/s bandwidth` : null].filter(Boolean).join(", ")}. Plus games it meets requirements for and similar GPUs.`.slice(0, 300),
    path: `/gpu/${g.slug}/`,
    googlebotNoindex: !isIndexable("gpu", g.slug),
  });
}

function fmtDate(d: string | null) {
  if (!d) return null;
  const dt = new Date(d + "T00:00:00Z");
  return isNaN(+dt) ? d : dt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = gpuBySlug(slug);
  if (!g) notFound();
  const games = gamesForGpu(g);
  const similar = similarGpus(g);
  const sameGen = GPUS.filter((x) => x.vendor === g.vendor && x.slug !== g.slug && x.architecture && x.architecture === g.architecture)
    .sort((a, b) => (b.fp32Gflops ?? 0) - (a.fp32Gflops ?? 0));
  const rows: [string, string | null][] = [
    ["Manufacturer", g.vendor],
    ["Launch date", fmtDate(g.launch)],
    ["Architecture", g.architecture],
    ["GPU chip (codename)", g.codename],
    ["Manufacturing process", g.process],
    ["Video memory", g.memoryGB ? `${g.memoryGB} GB${g.memoryOptionsGB && g.memoryOptionsGB.length > 1 ? ` (also sold with ${g.memoryOptionsGB.filter((m) => m !== g.memoryGB).join(" / ")} GB)` : ""}` : null],
    ["Memory type", g.memoryType],
    ["Memory bus width", g.busWidth ? `${g.busWidth}-bit` : null],
    ["Memory bandwidth", g.bandwidthGBs ? `${g.bandwidthGBs} GB/s` : null],
    ["FP32 compute (boost)", g.fp32Gflops ? `${g.fp32Gflops.toLocaleString("en-US")} GFLOPS (${tflops(g)} TFLOPS)` : null],
    ["Core configuration", g.coreConfig ? `${g.coreConfig}${g.coreConfigFormat ? ` (${g.coreConfigFormat})` : ""}` : null],
    ["Board power / TDP", g.tdpW ? `${g.tdpW} W` : null],
    ["Launch price (MSRP)", g.msrpUsd ? `$${g.msrpUsd}` : null],
  ];
  const analysis = isIndexable("gpu", g.slug) ? gpuAnalysis(g) : null;
  // Indexable pages list the games where the answer is interesting (below minimum or recommended) plus a rotating few that meet both.
  const interesting = games.filter((x) => !x.min || !x.rec);
  const shownGames = analysis ? [...interesting.slice(0, 12), ...games.filter((x) => x.min && x.rec).filter((_, i) => i % 7 === (g.slug.length % 7)).slice(0, 4)] : games;
  const meetsMin = games.filter((x) => x.min);
  const meetsRec = games.filter((x) => x.rec);
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <PageAds allowed={isIndexable("gpu", g.slug)} />
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "GPU database", path: "/gpu/" }, { name: g.name, path: `/gpu/${g.slug}/` }]), ...(analysis?.faqs.length ? [faqLd(analysis.faqs)] : [])]} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span>
        <Link href="/gpu/" className="hover:text-ink">GPU database</Link><span className="mx-2">/</span>
        <span className="text-ink">{g.name}</span>
      </nav>
      <div className="flex items-center gap-3">{(() => { const bd = badgeFor(g.fullName, g.vendor); return bd ? /* eslint-disable-next-line @next/next/no-img-element */ <img data-badge src={bd.src} alt={bd.alt} width={56} height={56} className="h-14 w-20 shrink-0 rounded-xl bg-white object-contain p-1.5 ring-1 ring-line" /> : null; })()}
<h1 className="text-[2rem] leading-[1.02] sm:text-5xl">{g.fullName} specs</h1></div>
      <p className="mt-3 max-w-3xl text-lg text-muted">
        The {g.fullName}{g.launch ? ` launched in ${launchYear(g)}` : ""}{g.architecture ? ` on ${g.vendor}'s ${g.architecture} architecture` : ""}
        {g.memoryGB ? ` with ${g.memoryGB} GB of ${g.memoryType ?? "video memory"}` : ""}
        {g.fp32Gflops ? ` and ${tflops(g)} TFLOPS of peak FP32 compute` : ""}.
      </p>
      <div className="mt-6"><GpuVsYours gpu={{ slug: g.slug, name: g.name, vendor: g.vendor, perf: g.perf ?? 1, memoryGB: g.memoryGB }} /></div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-10">
          <section>
            <h2 className="mb-3 text-xl font-semibold">Specifications</h2>
            <dl className="overflow-hidden rounded-xl border border-line bg-surface">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-4 border-b border-line px-4 py-2.5 text-sm last:border-0">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-mono">{v ?? <span className="text-muted">Not listed in source</span>}</dd>
                </div>
              ))}
            </dl>
          </section>

          {games.length > 0 && (
            <section>
              <h2 className="mb-1 text-xl font-semibold">Can the {g.name} run these games?</h2>
              <p className="mb-3 text-sm text-muted">
                Compared with the {g.vendor} card each publisher lists on Steam, by published speed and video
                memory. It meets the minimum in {meetsMin.length} of {games.length} games and the recommended card in {meetsRec.length}.
              </p>
              <div className="overflow-x-auto rounded-xl border border-line bg-surface">
                <table className="w-full min-w-[480px] text-sm">
                  <thead className="bg-surface-2 text-left text-muted"><tr><th className="px-3 py-2 font-medium">Game</th><th className="px-3 py-2 font-medium">Minimum</th><th className="px-3 py-2 font-medium">Recommended</th></tr></thead>
                  <tbody>
                    {shownGames.map(({ game, min, rec }) => (
                      <tr key={game.slug} className="border-t border-line">
                        <td className="px-3 py-2"><Link className="hover:text-accent" href={`/can-my-gpu-run/${game.slug}/`}>{game.name}</Link></td>
                        <td className="px-3 py-2">{min == null ? <span className="text-muted" title="The minimum card isn't in our data">Not sure</span> : <Badge tone={min ? "ok" : "bad"}>{min ? "Meets" : "Below"}</Badge>}</td>
                        <td className="px-3 py-2">{rec == null ? <span className="text-muted">—</span> : <Badge tone={rec ? "ok" : "warn"}>{rec ? "Meets" : "Below"}</Badge>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-muted">A GPU check only; CPU, RAM and storage also matter. Games without a listed {g.vendor} card aren&apos;t shown.</p>
            </section>
          )}

          <section className="prose-site">
            {!analysis && <h2>What these numbers mean for you</h2>}
            {!analysis && g.memoryGB != null && (
              <p>
                <strong>{g.memoryGB} GB of video memory</strong>{" "}
                {g.memoryGB >= 16
                  ? "is plenty for high-resolution textures at 1440p and 4K in current games, and leaves room for creative work and local AI models."
                  : g.memoryGB >= 10
                    ? "handles 1440p in most games; at 4K or with the highest texture settings in the newest titles you may need to lower textures."
                    : g.memoryGB >= 8
                      ? "is fine for 1080p, but some recent games already recommend more at high texture settings, so expect to turn textures down in newer releases."
                      : g.memoryGB >= 4
                        ? "is tight for current games. Expect to use low to medium textures at 1080p in newer titles."
                        : "is below what most current games ask for."}
              </p>
            )}
            {!analysis && g.tdpW != null && (
              <p>
                <strong>{g.tdpW} W board power</strong> is what the card can draw under load.{" "}
                {g.tdpW <= 75 ? "At 75 W or less, many cards in this class can run from the PCIe slot alone without an extra power cable, but check your specific model." : "Make sure your power supply has enough headroom and the right PCIe power connectors; card makers publish a recommended PSU wattage."}
              </p>
            )}
            {!analysis && <p>
              Real-world speed also depends on drivers, your CPU, resolution and each game&apos;s engine, so use these
              figures to compare cards, then check reviews for the games you play. To see the card in your PC, use the{" "}
              <Link href="/gpu-detector/">GPU detector</Link>, and to measure it, run the{" "}
              <Link href="/check-my-pc-performance/">performance test</Link>.
            </p>}
            <p className="text-sm text-muted">
              Source: <a href={g.sourceUrl}>Wikipedia</a>{" "}(CC BY-SA 4.0) via the gpu-info-api dataset. FP32 uses the
              boost clock. Individual partner cards may ship with different clocks and power limits.
            </p>
          </section>
          {analysis && <AnalysisSection analysis={analysis} title={`${g.name} in practice`} />}
          {isIndexable("gpu", g.slug) && <AdSlot slot="endOfPage" />}
        </div>
        <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
          {similar.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium text-muted">Similar gaming speed (TFLOPS listed)</p>
              <ul className="space-y-1.5 text-sm">
                {similar.map((s) => (
                  <li key={s.slug} className="flex justify-between gap-3">
                    <Link className="hover:text-accent" href={`/gpu/${s.slug}/`}>{s.vendor} {s.name}</Link>
                    <span className="font-mono text-muted">{tflops(s)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {sameGen.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium text-muted">Other {g.architecture} cards</p>
              <ul className="space-y-1.5 text-sm">
                {sameGen.slice(0, 10).map((s) => (
                  <li key={s.slug}><Link className="hover:text-accent" href={`/gpu/${s.slug}/`}>{s.name}</Link></li>
                ))}
              </ul>
            </div>
          )}
          <Link href="/gpu/" className="inline-block text-sm text-accent underline">All GPUs</Link>
        </aside>
      </div>
    </div>
  );
}
