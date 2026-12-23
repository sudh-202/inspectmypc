import AdSlot from "@/components/AdSlot";
import GameSearch from "@/components/GameSearch";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import { DetectedGpuLink } from "@/components/tools/GpuCompare";
import GameArt from "@/components/GameArt";
import { GAMES, gpuBySlug } from "@/lib/gpuData";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

const PATH = "/can-my-gpu-run/";
const DESC = `Can my GPU run it? Compare the graphics card in your PC with the official minimum and recommended requirements of ${GAMES.length} popular PC games, straight from Steam.`;
export const metadata = pageMeta({ title: "Can My GPU Run It? Check Game Requirements Against Your PC", description: DESC, path: PATH });

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Can my GPU run it?", path: PATH }])]} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span><span className="text-ink">Can my GPU run it?</span></nav>
      <h1 className="text-[2rem] leading-[1.02] sm:text-5xl">Can my GPU run it?</h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">
        Pick a game to compare your graphics card with the publisher&apos;s official minimum and recommended
        requirements. Your GPU is detected in the browser; requirements come from each game&apos;s Steam store page.
      </p>
      <GameSearch games={GAMES.map((g) => ({ slug: g.slug, name: g.name }))} className="mt-6 max-w-2xl" />
      <div className="mt-4 max-w-3xl"><DetectedGpuLink /></div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GAMES.map((g) => {
          const min = g.minimum.gpus.map((x) => gpuBySlug(x.gpuSlug)?.name ?? x.name).join(" / ");
          return (
            <Link key={g.slug} href={`/can-my-gpu-run/${g.slug}/`} className="group block overflow-hidden rounded-2xl border border-line bg-surface transition-transform hover:-translate-y-0.5">
              <GameArt appId={g.steamAppId} slug={g.slug} title={g.name} />
              <span className="block p-4">
                <span className="block font-display font-extrabold group-hover:underline">Can I run {g.name}?</span>
                <span className="mt-1 block text-sm text-muted">Minimum GPU: {min}</span>
              </span>
            </Link>
          );
        })}
      </div>
      <AdSlot slot="listing" />
      <section className="prose-site mt-14 max-w-3xl">
        <h2>How the check works</h2>
        <p>
          Your browser reports the name of the graphics card it&apos;s using. We match it to our{" "}
          <Link href="/gpu/">GPU database</Link> and compare its published FP32 compute and video memory with the card
          the publisher lists from the same brand, so an NVIDIA card is compared with the NVIDIA requirement and an AMD
          card with the AMD one. When only another brand&apos;s card is listed, we still compare but label the result as
          a rough guide, because compute figures don&apos;t translate perfectly between brands.
        </p>
        <p>
          It&apos;s a quick first check, not a guarantee. Requirements assume a particular resolution and settings (often
          1080p at low for minimum), and the CPU, RAM and storage speed matter too, which browsers can&apos;t see. For
          those, look at the full requirement list on each game page and compare with your{" "}
          <Link href="/check-my-pc-specs/">PC specs</Link>.
        </p>
        <h2>If your GPU shows the wrong card</h2>
        <p>
          On laptops with two GPUs, the browser often uses the integrated one. Set your browser to High performance in
          Windows Settings &gt; System &gt; Display &gt; Graphics and reload, so we compare the card your games will use.
        </p>
      </section>
    </div>
  );
}
