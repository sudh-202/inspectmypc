import AdSlot from "@/components/AdSlot";
import { BrandBadge } from "@/components/Explainers";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import { CPUS, CPU_PAIRS, CPU_VENDOR_ORDER, blenderCpu, coresThreads, cpuBySlug, ghz, pairName, powerLabel, segmentLabel, type Cpu } from "@/lib/cpuData";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { abs } from "@/lib/site";

const PATH = "/cpu/";
const DESC = `Specs for ${CPUS.length} Intel Core, AMD Ryzen, Apple M-series and Snapdragon X processors: cores, threads, clock speed, cache, power and socket, with Blender scores.`;
export const metadata = pageMeta({ title: "CPU Database — Processor Specs Compared", description: DESC, path: PATH });

const VENDOR_BLURB: Record<Cpu["vendor"], string> = {
  Intel: "Core desktop and laptop chips from the 2nd generation to Core Ultra.",
  AMD: "Ryzen desktop and laptop chips from the 1000 series to Ryzen AI, plus two FX classics.",
  Apple: "M-series chips used in Macs and iPads. Variants with different core counts are listed separately.",
  Qualcomm: "Snapdragon X chips for Windows on Arm laptops.",
};

function groups(vendor: Cpu["vendor"]) {
  const by = new Map<string, Cpu[]>();
  for (const c of CPUS.filter((x) => x.vendor === vendor)) {
    const key = c.generation ?? "Other";
    by.set(key, [...(by.get(key) ?? []), c]);
  }
  return [...by.entries()]
    .map(([title, list]) => ({
      title,
      newest: Math.max(...list.map((c) => c.year ?? 0)),
      list: list.sort((a, b) => a.segment.localeCompare(b.segment) || (b.cores ?? 0) - (a.cores ?? 0) || (b.maxGhz ?? 0) - (a.maxGhz ?? 0) || a.name.localeCompare(b.name)),
    }))
    .sort((a, b) => b.newest - a.newest || b.title.localeCompare(a.title, "en", { numeric: true }));
}

export default function Page() {
  const scored = CPUS.filter((c) => blenderCpu(c.slug)).length;
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "CPU database", path: PATH }]),
          {
            "@type": "ItemList",
            name: "Processor specifications",
            numberOfItems: CPUS.length,
            itemListElement: CPUS.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/cpu/${c.slug}/`), name: c.fullName })),
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span><span className="text-ink">CPU database</span></nav>
      <h1 className="text-[2rem] leading-[1.02] sm:text-5xl">CPU database</h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">
        Published specifications for {CPUS.length} processors people actually own or shop for, from the Core i5-2500K to
        current Core Ultra, Ryzen, Apple M-series and Snapdragon X chips. Pick one for its full spec sheet, a Blender
        benchmark median where one exists, and side-by-side comparisons.
      </p>
      <div className="mt-6 max-w-3xl rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm leading-relaxed text-muted">
        A browser can count your CPU threads but can&apos;t read the model name, so this page can&apos;t point at your
        chip. Look it up in Task Manager (Performance, then CPU) or About This Mac, then find it below or in the{" "}
        <Link className="text-accent underline" href="/compare/">compare tool</Link>.
      </div>
      <nav aria-label="Brands" className="mt-6 flex flex-wrap gap-2 text-sm">
        {CPU_VENDOR_ORDER.map((v) => (
          <a key={v} href={`#${v.toLowerCase()}`} className="rounded-full border border-line bg-surface px-3 py-1 hover:border-accent hover:text-accent">
            {v} <span className="font-mono text-muted">{CPUS.filter((c) => c.vendor === v).length}</span>
          </a>
        ))}
      </nav>

      {CPU_VENDOR_ORDER.map((v) => {
        const gs = groups(v);
        if (!gs.length) return null;
        return (
          <section key={v} id={v.toLowerCase()} className="mt-12 scroll-mt-20">
            <h2 className="text-2xl font-semibold">{v} <span className="text-base font-normal text-muted">({CPUS.filter((c) => c.vendor === v).length})</span></h2>
            <p className="mt-1 text-sm text-muted">{VENDOR_BLURB[v]}</p>
            {gs.map((g) => (
              <div key={g.title} className="mt-6">
                <h3 className="mb-2 text-base font-semibold">{g.title} <span className="font-normal text-muted">({g.list.length})</span></h3>
                <div className="overflow-x-auto rounded-xl border border-line bg-surface">
                  <table className="w-full min-w-[640px] text-sm">
                    <thead className="bg-surface-2 text-left text-muted">
                      <tr>
                        <th className="px-3 py-2 font-medium">Processor</th>
                        <th className="px-3 py-2 font-medium">Type</th>
                        <th className="px-3 py-2 font-medium">Cores / threads</th>
                        <th className="px-3 py-2 font-medium">Max clock</th>
                        <th className="px-3 py-2 font-medium">TDP</th>
                        <th className="px-3 py-2 font-medium">Year</th>
                      </tr>
                    </thead>
                    <tbody>
                      {g.list.map((c) => (
                        <tr key={c.slug} className="border-t border-line hover:bg-surface-2/60">
                          <td className="px-3 py-2"><Link className="flex items-center gap-2.5 font-medium hover:text-accent" href={`/cpu/${c.slug}/`}><BrandBadge vendor={c.vendor} name={c.fullName} small />{c.name}</Link></td>
                          <td className="px-3 py-2 text-muted">{segmentLabel(c)}</td>
                          <td className="px-3 py-2 font-mono">{coresThreads(c) ?? "—"}{c.coreConfig && c.vendor === "Intel" ? <span className="ml-2 text-xs text-muted">{c.coreConfig}</span> : null}</td>
                          <td className="px-3 py-2 font-mono">{ghz(c.maxGhz ?? c.baseGhz) ?? "—"}</td>
                          <td className="px-3 py-2 font-mono">{powerLabel(c) ?? "—"}</td>
                          <td className="px-3 py-2 font-mono">{c.year ?? "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </section>
        );
      })}

      <section className="mt-14">
        <h2 className="mb-3 text-xl font-semibold">Common comparisons</h2>
        <ul className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {CPU_PAIRS.map((p) => (
            <li key={p.slug}><Link className="hover:text-accent" href={`/compare/cpu/${p.slug}/`}>{pairName(cpuBySlug(p.a)!)} vs {pairName(cpuBySlug(p.b)!)}</Link></li>
          ))}
        </ul>
      </section>

      <section className="prose-site mt-14 max-w-3xl">
        <h2>How to read these specs</h2>
        <p>
          <strong>Cores</strong> are the physical processing units; <strong>threads</strong>{" "}are how many tasks the chip
          can schedule at once. Many recent Intel chips mix fast performance cores with smaller efficiency cores, shown
          as a split such as 8P + 16E, so a core count alone doesn&apos;t tell you how two different designs compare.{" "}
          <strong>Max clock</strong>{" "}is the highest boost speed the fastest cores can reach for short bursts. It only
          compares directly between chips of the same generation.{" "}<strong>TDP</strong>{" "}is the power level the maker
          rates the chip for, which guides cooling. A range, such as 35–54 W, means the laptop maker chooses the setting.
        </p>
        <p>
          A dash means the source doesn&apos;t list that value. We don&apos;t fill gaps with estimates. To measure your
          own processor rather than read about it, run the{" "}<Link href="/cpu-benchmark/">CPU benchmark</Link> or the{" "}
          <Link href="/check-my-pc-performance/">PC performance test</Link>.
        </p>
        <h2>Sources</h2>
        <p>
          Specifications are parsed from Wikipedia&apos;s processor tables (
          <a href="https://en.wikipedia.org/wiki/List_of_Intel_processors">Intel</a>,{" "}
          <a href="https://en.wikipedia.org/wiki/List_of_AMD_Ryzen_processors">AMD Ryzen</a>,{" "}
          <a href="https://en.wikipedia.org/wiki/List_of_AMD_FX_processors">AMD FX</a>,{" "}
          <a href="https://en.wikipedia.org/wiki/Apple_silicon">Apple silicon</a>,{" "}
          <a href="https://en.wikipedia.org/wiki/List_of_Qualcomm_Snapdragon_systems_on_chips">Snapdragon</a>), fetched on
          December 6, 2026 and used under{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>; this table is shared under the
          same licence. Benchmark medians on {scored} of the processor pages come from{" "}
          <a href="https://opendata.blender.org/">Blender Open Data</a>, which is released as CC0. Spot an error?{" "}
          <Link href="/contact/">Tell us</Link>.
        </p>
      </section>
      <AdSlot slot="listing" />
    </div>
  );
}
