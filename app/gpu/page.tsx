import AdSlot from "@/components/AdSlot";
import { BrandBadge } from "@/components/Explainers";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import { DetectedGpuLink } from "@/components/tools/GpuCompare";
import { GPUS, VENDOR_ORDER, launchYear, tflops } from "@/lib/gpuData";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { abs } from "@/lib/site";

const PATH = "/gpu/";
const DESC = `Specs for ${GPUS.length} NVIDIA GeForce, AMD Radeon and Intel Arc graphics cards: video memory, bandwidth, FP32 compute, power and launch date, plus a check of the GPU in your PC.`;
export const metadata = pageMeta({ title: "GPU Database — Graphics Card Specs Compared", description: DESC, path: PATH });

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "GPU database", path: PATH }]),
          {
            "@type": "ItemList",
            name: "Graphics card specifications",
            itemListElement: GPUS.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/gpu/${g.slug}/`), name: g.fullName })),
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span><span className="text-ink">GPU database</span></nav>
      <h1 className="text-[2rem] leading-[1.02] sm:text-5xl">GPU database</h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">
        Published specifications for {GPUS.length} desktop graphics cards from NVIDIA, AMD and Intel, from the GTX 900
        series to current models. Pick a card for full details, games it can run, and similar GPUs.
      </p>
      <div className="mt-6 max-w-3xl"><DetectedGpuLink /></div>
      {VENDOR_ORDER.map((v) => {
        const list = GPUS.filter((g) => g.vendor === v).sort((a, b) => (b.launch ?? "").localeCompare(a.launch ?? "") || (b.fp32Gflops ?? 0) - (a.fp32Gflops ?? 0));
        if (!list.length) return null;
        return (
          <section key={v} className="mt-10">
            <h2 className="mb-3 text-xl font-semibold">{v} <span className="text-base font-normal text-muted">({list.length})</span></h2>
            <div className="overflow-x-auto rounded-xl border border-line bg-surface">
              <table className="w-full min-w-[640px] text-sm">
                <thead className="bg-surface-2 text-left text-muted">
                  <tr>
                    <th className="px-3 py-2 font-medium">Graphics card</th>
                    <th className="px-3 py-2 font-medium">Launched</th>
                    <th className="px-3 py-2 font-medium">Memory</th>
                    <th className="px-3 py-2 font-medium">Bandwidth</th>
                    <th className="px-3 py-2 font-medium">FP32</th>
                    <th className="px-3 py-2 font-medium">Power</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((g) => (
                    <tr key={g.slug} className="border-t border-line hover:bg-surface-2/60">
                      <td className="px-3 py-2"><Link className="flex items-center gap-2.5 font-medium hover:text-accent" href={`/gpu/${g.slug}/`}><BrandBadge vendor={g.vendor} name={g.fullName} small />{g.name}</Link></td>
                      <td className="px-3 py-2 font-mono">{launchYear(g) ?? "—"}</td>
                      <td className="px-3 py-2 font-mono">{g.memoryGB ? `${g.memoryGB} GB ${g.memoryType ?? ""}` : "—"}</td>
                      <td className="px-3 py-2 font-mono">{g.bandwidthGBs ? `${g.bandwidthGBs} GB/s` : "—"}</td>
                      <td className="px-3 py-2 font-mono">{tflops(g) ? `${tflops(g)} TFLOPS` : "—"}</td>
                      <td className="px-3 py-2 font-mono">{g.tdpW ? `${g.tdpW} W` : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
      <section className="prose-site mt-14 max-w-3xl">
        <h2>How to read these specs</h2>
        <p>
          <strong>Memory</strong>{" "}(VRAM) holds textures and frame data. Running out forces the card to borrow slower system
          memory, which shows up as stutter, so it matters most at high resolutions and texture settings.{" "}
          <strong>Bandwidth</strong> is how fast the GPU can read that memory. <strong>FP32</strong>{" "}is the card&apos;s
          peak single-precision compute at its boost clock; it&apos;s a reasonable way to rank cards within one brand
          and similar generations, but architectures differ in how much of that peak games actually use, so don&apos;t
          compare FP32 across brands or far-apart generations too literally.{" "}<strong>Power</strong>{" "}is the board power
          or TDP the manufacturer quotes, which drives how big a power supply you need.
        </p>
        <p>
          Not sure which card you have? The <Link href="/gpu-detector/">GPU detector</Link>{" "}reads it from your browser,
          and{" "}<Link href="/can-my-gpu-run/">Can my GPU run it?</Link>{" "}compares it with official game requirements.
        </p>
        <h2>Source</h2>
        <p>
          Figures are derived from Wikipedia&apos;s comparison tables of <a href="https://en.wikipedia.org/wiki/List_of_Nvidia_graphics_processing_units">NVIDIA</a>,{" "}
          <a href="https://en.wikipedia.org/wiki/List_of_AMD_graphics_processing_units">AMD</a> and{" "}
          <a href="https://en.wikipedia.org/wiki/Intel_Arc">Intel</a> GPUs (CC BY-SA 4.0), via the open{" "}
          <a href="https://github.com/voidful/gpu-info-api">gpu-info-api</a>{" "}dataset. Values missing from the source are
          shown as a dash rather than estimated. Spot an error?{" "}<Link href="/contact/">Tell us</Link>.
        </p>
      </section>
      <AdSlot slot="listing" />
    </div>
  );
}
