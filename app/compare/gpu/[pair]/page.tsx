import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { PairPageBody } from "@/components/CompareTable";
import { blenderPair, gpuCompareRows, gpuCompareSummary, gpuPairMetaDescription, gpuPairs, pairMetaTitle } from "@/lib/cpuData";
import { GPUS, gpuBySlug, launchYear, tflops, type Gpu } from "@/lib/gpuData";
import { gpuPairVerdict } from "@/lib/analysis";
import { isIndexable } from "@/lib/indexTier";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

const GPU_PAIRS = gpuPairs(GPUS);

export const dynamicParams = false;

export function generateStaticParams() {
  return GPU_PAIRS.map((p) => ({ pair: p.slug }));
}

function load(slug: string) {
  const p = GPU_PAIRS.find((x) => x.slug === slug);
  const a = p && gpuBySlug(p.a);
  const b = p && gpuBySlug(p.b);
  return p && a && b ? { p, a, b } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ pair: string }> }) {
  const { pair } = await params;
  const { p, a, b } = load(pair)!;
  return pageMeta({ title: pairMetaTitle(a.name, b.name), description: gpuPairMetaDescription(a, b), path: `/compare/gpu/${p.slug}/`, googlebotNoindex: !isIndexable("compare", p.slug) });
}

/** One card described from its own fields; parts the source doesn't list are left out. */
function blurb(g: Gpu) {
  const s: string[] = [];
  s.push(`The ${g.fullName}${g.launch ? ` launched in ${launchYear(g)}` : ""}${g.architecture ? ` on ${g.vendor}'s ${g.architecture} architecture` : ""}.`);
  const mem = g.memoryGB != null ? `${g.memoryGB} GB of ${g.memoryType ?? "video memory"}` : null;
  const fp = tflops(g) ? `${tflops(g)} TFLOPS of peak FP32 compute` : null;
  if (mem || fp) s.push(`It has ${[mem, fp].filter(Boolean).join(" and ")}.`);
  if (g.tdpW) s.push(`Its rated board power is ${g.tdpW} W.`);
  if (g.msrpUsd) s.push(`Its launch price was $${g.msrpUsd}.`);
  return s.join(" ");
}

function intro(a: Gpu, b: Gpu) {
  const one = (g: Gpu) => `the ${g.fullName}${g.launch ? ` (${launchYear(g)})` : ""}`;
  return `Two graphics cards side by side: ${one(a)} and ${one(b)}. Video memory, bandwidth, compute, power and launch price from published specifications.`;
}

export default async function Page({ params }: { params: Promise<{ pair: string }> }) {
  const { pair } = await params;
  const hit = load(pair);
  if (!hit) notFound();
  const { p, a, b } = hit;
  const path = `/compare/gpu/${p.slug}/`;
  const bl = blenderPair("gpu", a.slug, b.slug);
  const related = GPU_PAIRS.filter((x) => x.slug !== p.slug && [x.a, x.b].some((s) => s === a.slug || s === b.slug))
    .slice(0, 8)
    .map((x) => ({ href: `/compare/gpu/${x.slug}/`, label: `${gpuBySlug(x.a)!.name} vs ${gpuBySlug(x.b)!.name}` }));
  const sourceUrls = [...new Set([a.sourceUrl, b.sourceUrl])];
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Compare", path: "/compare/" }, { name: `${a.name} vs ${b.name}`, path }])]} />
      <PairPageBody
        kind="gpu"
        ads={isIndexable("compare", p.slug)}
        a={{ name: a.name, full: a.fullName, href: `/gpu/${a.slug}/`, blurb: blurb(a) }}
        b={{ name: b.name, full: b.fullName, href: `/gpu/${b.slug}/`, blurb: blurb(b) }}
        intro={intro(a, b)}
        rows={gpuCompareRows(a, b)}
        blender={bl}
        summary={[...gpuCompareSummary(a, b), ...(gpuPairVerdict(a, b) ? [gpuPairVerdict(a, b)!] : [])]}
        toolHref={`/compare/#t=gpu&a=${a.slug}&b=${b.slug}`}
        related={related}
        sources={
          <>
            Source: specifications from Wikipedia (
            {sourceUrls.map((u, i) => (
              <span key={u}>{i > 0 ? ", " : ""}<a className="underline" href={u}>{decodeURIComponent(u.split("/wiki/")[1] ?? u).replace(/_/g, " ")}</a></span>
            ))}
            ), CC BY-SA 4.0, via the gpu-info-api dataset. FP32 uses the boost clock, and partner cards may ship with
            different clocks and power limits.
            {bl ? <> Benchmark medians from <a className="underline" href="https://opendata.blender.org/">Blender Open Data</a> (CC0).</> : null}
          </>
        }
      />
    </>
  );
}
