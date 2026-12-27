import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { PairPageBody } from "@/components/CompareTable";
import {
  CPU_PAIRS,
  CPU_SOURCE,
  blenderPair,
  cpuBySlug,
  cpuCompareRows,
  cpuCompareSummary,
  cpuPairMetaDescription,
  cpuSummary,
  fmtIsoDate,
  pairMetaTitle,
  pairName,
  type Cpu,
} from "@/lib/cpuData";
import { cpuPairVerdict } from "@/lib/analysis";
import { isIndexable } from "@/lib/indexTier";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return CPU_PAIRS.map((p) => ({ pair: p.slug }));
}

function load(slug: string) {
  const p = CPU_PAIRS.find((x) => x.slug === slug);
  const a = p && cpuBySlug(p.a);
  const b = p && cpuBySlug(p.b);
  return p && a && b ? { p, a, b } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ pair: string }> }) {
  const { pair } = await params;
  const { p, a, b } = load(pair)!;
  return pageMeta({ title: pairMetaTitle(pairName(a), pairName(b)), description: cpuPairMetaDescription(a, b), path: `/compare/cpu/${p.slug}/`, googlebotNoindex: !isIndexable("compare", p.slug) });
}

function intro(a: Cpu, b: Cpu) {
  const one = (c: Cpu) => `the ${c.fullName}${c.year ? ` (${c.year})` : ""}`;
  const same = a.segment === b.segment ? (a.segment === "desktop" ? "Two desktop processors" : a.segment === "laptop" ? "Two laptop processors" : "Two Apple chips") : "Two processors";
  return `${same} side by side: ${one(a)} and ${one(b)}. Cores, clocks, cache, power and platform from published specifications.`;
}

export default async function Page({ params }: { params: Promise<{ pair: string }> }) {
  const { pair } = await params;
  const hit = load(pair);
  if (!hit) notFound();
  const { p, a, b } = hit;
  const path = `/compare/cpu/${p.slug}/`;
  const A = pairName(a);
  const B = pairName(b);
  const bl = blenderPair("cpu", a.slug, b.slug);
  const related = CPU_PAIRS.filter((x) => x.slug !== p.slug && [x.a, x.b].some((s) => s === a.slug || s === b.slug))
    .slice(0, 8)
    .map((x) => ({ href: `/compare/cpu/${x.slug}/`, label: `${pairName(cpuBySlug(x.a)!)} vs ${pairName(cpuBySlug(x.b)!)}` }));
  const sourceUrls = [...new Set([a.sourceUrl, b.sourceUrl])];
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Compare", path: "/compare/" }, { name: `${A} vs ${B}`, path }])]} />
      <PairPageBody
        kind="cpu"
        ads={isIndexable("compare", p.slug)}
        a={{ name: A, full: a.fullName, href: `/cpu/${a.slug}/`, blurb: cpuSummary(a).slice(0, 4).join(" ") }}
        b={{ name: B, full: b.fullName, href: `/cpu/${b.slug}/`, blurb: cpuSummary(b).slice(0, 4).join(" ") }}
        intro={intro(a, b)}
        rows={cpuCompareRows(a, b)}
        blender={bl}
        summary={[...cpuCompareSummary(a, b), ...(cpuPairVerdict(a, b) ? [cpuPairVerdict(a, b)!] : [])]}
        toolHref={`/compare/#t=cpu&a=${a.slug}&b=${b.slug}`}
        related={related}
        sources={
          <>
            Source: specifications from Wikipedia (
            {sourceUrls.map((u, i) => (
              <span key={u}>{i > 0 ? ", " : ""}<a className="underline" href={u}>{decodeURIComponent(u.split("/wiki/")[1] ?? u).replace(/_/g, " ")}</a></span>
            ))}
            ), fetched {fmtIsoDate(CPU_SOURCE.fetched)} and used under <a className="underline" href={CPU_SOURCE.licenceUrl}>{CPU_SOURCE.licence}</a>.
            {bl ? <> Benchmark medians from <a className="underline" href="https://opendata.blender.org/">Blender Open Data</a> (CC0).</> : null}
          </>
        }
      />
    </>
  );
}
