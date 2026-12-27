import AdSlot from "@/components/AdSlot";
import { PageAds } from "@/components/Ads";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import {
  CPUS,
  CPU_PAIRS,
  CPU_SOURCE,
  MIN_BLENDER_RUNS,
  blenderCpu,
  blenderCpuStanding,
  comparePath,
  compareSuggestions,
  coresThreads,
  cpuBySlug,
  cpuFaqs,
  cpuMetaDescription,
  cpuMetaTitle,
  cpuSummary,
  fmtIsoDate,
  ghz,
  launchLabel,
  powerLabel,
  segmentLabel,
  similarCpus,
} from "@/lib/cpuData";
import { badgeFor } from "@/lib/brandBadge";
import AnalysisSection from "@/components/AnalysisSection";
import { cpuAnalysis } from "@/lib/analysis";
import { isIndexable } from "@/lib/indexTier";
import { pageMeta, breadcrumbLd, faqLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return CPUS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = cpuBySlug(slug)!;
  return pageMeta({ title: cpuMetaTitle(c), description: cpuMetaDescription(c), path: `/cpu/${c.slug}/`, googlebotNoindex: !isIndexable("cpu", c.slug) });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = cpuBySlug(slug);
  if (!c) notFound();
  const path = `/cpu/${c.slug}/`;
  const summary = cpuSummary(c);
  const analysis = isIndexable("cpu", c.slug) ? cpuAnalysis(c) : null;
  const faqs = [...cpuFaqs(c), ...(analysis?.faqs ?? [])];
  const standing = blenderCpuStanding(c.slug);
  const fewRuns = standing ? null : blenderCpu(c.slug, undefined, 0);
  const { sameGen, near } = similarCpus(c);
  const versus = compareSuggestions(c, 6);
  const rows: [string, string | null][] = [
    ["Manufacturer", c.vendor],
    ["Family", c.generation ?? c.family],
    ["Type", segmentLabel(c)],
    ["Launch", launchLabel(c)],
    ["Cores", c.cores != null ? String(c.cores) : null],
    ...(c.coreConfig ? ([["Core types", c.coreConfig]] as [string, string][]) : []),
    ["Threads", c.threads != null ? String(c.threads) : null],
    ["Base clock", ghz(c.baseGhz)],
    [c.baseGhz != null ? "Max boost clock" : "Max clock", ghz(c.maxGhz)],
    ["L3 cache", c.l3MB != null ? `${c.l3MB} MB` : null],
    [c.turboPowerW != null ? "Base power" : "TDP", powerLabel(c)],
    ...(c.turboPowerW != null ? ([["Max turbo power", `${c.turboPowerW} W`]] as [string, string][]) : []),
    [c.segment === "desktop" ? "Socket" : "Socket / package", c.socket],
    ["Manufacturing process", c.process],
    ...(c.architecture ? ([["Core architecture", c.architecture]] as [string, string][]) : []),
    ...(c.codename ? ([["Codename", c.codename]] as [string, string][]) : []),
    ["Integrated graphics", c.hasIgpu === false ? "None" : c.igpu ?? (c.hasIgpu ? "Yes (model not listed)" : null)],
    ["Launch price", c.msrpUsd != null ? `$${c.msrpUsd}` : null],
  ];
  const missing = rows.filter(([, v]) => v == null).map(([k]) => (/^(TDP|L3)/.test(k) ? k : k.toLowerCase()));

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <PageAds allowed={isIndexable("cpu", c.slug)} />
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "CPU database", path: "/cpu/" }, { name: c.name, path }]),
          ...(faqs.length ? [faqLd(faqs)] : []),
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span>
        <Link href="/cpu/" className="hover:text-ink">CPU database</Link><span className="mx-2">/</span>
        <span className="text-ink">{c.name}</span>
      </nav>
      <div className="flex items-center gap-3">{(() => { const bd = badgeFor(c.fullName, c.vendor); return bd ? /* eslint-disable-next-line @next/next/no-img-element */ <img data-badge src={bd.src} alt={bd.alt} width={56} height={56} className="h-14 w-20 shrink-0 rounded-xl bg-white object-contain p-1.5 ring-1 ring-line" /> : null; })()}
<h1 className="text-[2rem] leading-[1.02] sm:text-5xl">{c.fullName} specs</h1></div>
      <p className="mt-3 max-w-3xl text-lg text-muted">{summary.slice(0, 2).join(" ")}</p>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            ["Cores / threads", coresThreads(c)],
            ["Max clock", ghz(c.maxGhz ?? c.baseGhz)],
            [c.turboPowerW != null ? "Base power" : "TDP", powerLabel(c)],
            ["Launched", c.year != null ? String(c.year) : null],
          ] as [string, string | null][]
        ).map(([k, v]) => (
          <div key={k} className="rounded-xl border border-line bg-surface px-4 py-3">
            <dt className="text-xs text-muted">{k}</dt>
            <dd className="mt-1 font-mono text-lg tabular">{v ?? <span className="font-sans text-sm text-muted">Not listed</span>}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-10">
          <section>
            <h2 className="mb-3 text-xl font-semibold">Specifications</h2>
            <dl className="overflow-hidden rounded-xl border border-line bg-surface">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-4 border-b border-line px-4 py-2.5 text-sm last:border-0">
                  <dt className="text-muted">{k}</dt>
                  <dd className="break-words font-mono">{v ?? <span className="font-sans text-muted">Not listed in source</span>}</dd>
                </div>
              ))}
            </dl>
            {missing.length > 0 && (
              <p className="mt-2 text-xs text-muted">
                &quot;Not listed in source&quot; means the Wikipedia table this page is built from doesn&apos;t give a value for{" "}
                {missing.join(", ")}. We leave gaps empty instead of guessing.
              </p>
            )}
          </section>

          <section className="prose-site">
            <h2>The {c.name} in plain English</h2>
            {summary.slice(2).length > 0 && <p>{summary.slice(2).join(" ")}</p>}
            {c.pCores != null && c.eCores != null && (
              <p>
                This chip mixes core types. Its performance cores handle demanding, time-sensitive work such as games,
                while the efficiency cores take background tasks and add throughput for jobs that use every core, like
                rendering or compiling. That&apos;s why its core count isn&apos;t directly comparable with a chip whose
                cores are all the same kind.
              </p>
            )}
            {c.tdpRangeW && (
              <p>
                The power figure is a range because laptop makers choose where to set it. The same chip can be tuned
                for a thin, quiet laptop or a thicker, faster one, so two laptops with the {c.name} won&apos;t
                necessarily perform the same.
              </p>
            )}
            {c.segment === "soc" && (
              <p>
                Apple doesn&apos;t sell this chip on its own. It&apos;s soldered into the Mac or iPad it ships in, so
                there&apos;s no socket to list, and the source gives no TDP for it. Where Apple ships one chip name with
                different core counts, each variant has its own page here.
              </p>
            )}
            <p>
              Specs tell you what a processor is, not how fast your own machine runs. To measure the chip in front of
              you, use the{" "}<Link href="/cpu-benchmark/">CPU benchmark</Link> or the{" "}
              <Link href="/check-my-pc-performance/">PC performance test</Link>. A browser can count your CPU&apos;s
              threads but can&apos;t read its model name, so check {c.vendor === "Apple" ? "About This Mac" : "Task Manager (Performance, then CPU)"} to
              confirm which chip you have.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">Blender benchmark</h2>
            {standing ? (
              <div className="rounded-xl border border-line bg-surface p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p className="text-sm text-muted">Median score, Blender {standing.score.version}</p>
                  <p className="font-mono text-2xl tabular">
                    {standing.score.median.toLocaleString("en-US")}{" "}
                    <span className="font-sans text-sm text-muted">from {standing.score.n.toLocaleString("en-US")} runs</span>
                  </p>
                </div>
                <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-surface-2" aria-hidden>
                  <div className="h-full rounded-full bg-accent" style={{ width: `${Math.max(2, (standing.score.median / standing.top) * 100)}%` }} />
                </div>
                <p className="mt-3 text-sm leading-relaxed">
                  That is higher than {standing.below} of the {standing.total - 1} other processors in this database
                  that have a Blender {standing.score.version} median. The bar is drawn against the highest of those
                  medians ({standing.top.toLocaleString("en-US")}).
                </p>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  The score is Cycles render samples per minute on the CPU, added up over Blender&apos;s three test
                  scenes (monster, junkshop and classroom), so higher means faster rendering. It&apos;s the median of
                  runs that Blender users submitted to{" "}
                  <a className="underline" href="https://opendata.blender.org/">Blender Open Data</a>{" "}(CC0), matched to
                  this chip by name and core count. It reflects all-core rendering on those users&apos; systems, with
                  their cooling and memory, and says little about games. Runs from other Blender versions aren&apos;t
                  mixed in, because scores aren&apos;t comparable between versions.
                </p>
              </div>
            ) : (
              <p className="max-w-3xl text-sm leading-relaxed text-muted">
                We show no Blender score for the {c.name}.{" "}
                {fewRuns ? <>Only {fewRuns.n} results for it</> : <>Fewer than three results for it</>} are in the{" "}
                <a className="underline" href="https://opendata.blender.org/">Blender Open Data</a>{" "}copy we use. We want at
                least {MIN_BLENDER_RUNS}{" "}
                before we call a score reliable, and we don&apos;t estimate one or take it from
                another benchmark.
              </p>
            )}
          </section>

          {versus.length > 0 && (
            <section>
              <h2 className="mb-3 text-xl font-semibold">Compare the {c.name}</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {versus.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={comparePath("cpu", c.slug, o.slug, CPU_PAIRS)}
                      className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm hover:border-accent"
                    >
                      <span className="min-w-0"><span className="text-muted">vs</span> <span className="font-medium">{o.name}</span></span>
                      <span className="shrink-0 font-mono text-xs text-muted">{coresThreads(o) ?? ""}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">
                Or pick any two processors in the <Link className="text-accent underline" href="/compare/">compare tool</Link>.
              </p>
            </section>
          )}

          {analysis && <AnalysisSection analysis={analysis} title={`${c.name} analysis`} showFaq={false} />}

          {faqs.length > 0 && (
            <section>
              <h2 className="mb-3 text-xl font-semibold">{c.name} questions</h2>
              <div className="space-y-2">
                {faqs.map((f) => (
                  <details key={f.q} className="group rounded-lg border border-line bg-surface px-4 py-3">
                    <summary className="cursor-pointer list-none font-medium [&::-webkit-details-marker]:hidden">
                      <span className="mr-2 inline-block text-accent transition-transform group-open:rotate-90">›</span>
                      {f.q}
                    </summary>
                    <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <p className="max-w-3xl text-sm leading-relaxed text-muted">
            Source: specifications from <a className="underline" href={c.sourceUrl}>Wikipedia</a>
            {c.processSourceUrl ? <> (process node from <a className="underline" href={c.processSourceUrl}>this article</a>)</> : null}, fetched{" "}
            {fmtIsoDate(CPU_SOURCE.fetched)} and used under <a className="underline" href={CPU_SOURCE.licenceUrl}>{CPU_SOURCE.licence}</a>.
            {standing ? <> Benchmark median from <a className="underline" href="https://opendata.blender.org/">Blender Open Data</a> (CC0).</> : null}{" "}
            Found a mistake? <Link className="underline" href="/contact/">Tell us</Link>.
          </p>
          {isIndexable("cpu", c.slug) && <AdSlot slot="endOfPage" />}
        </div>

        <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
          {sameGen.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium text-muted">More from the {c.generation ?? c.family}</p>
              <ul className="space-y-1.5 text-sm">
                {sameGen.map((s) => (
                  <li key={s.slug} className="flex justify-between gap-3">
                    <Link className="hover:text-accent" href={`/cpu/${s.slug}/`}>{s.name}</Link>
                    <span className="shrink-0 font-mono text-muted">{coresThreads(s) ?? ""}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {near.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium text-muted">Similar core count, other families</p>
              <ul className="space-y-1.5 text-sm">
                {near.map((s) => (
                  <li key={s.slug} className="flex justify-between gap-3">
                    <Link className="hover:text-accent" href={`/cpu/${s.slug}/`}>{s.vendor === "Apple" ? s.fullName : s.name}</Link>
                    <span className="shrink-0 font-mono text-muted">{coresThreads(s) ?? ""}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link href="/cpu/" className="inline-block text-sm text-accent underline">All CPUs</Link>
        </aside>
      </div>
    </div>
  );
}
