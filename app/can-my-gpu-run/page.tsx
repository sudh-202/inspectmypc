import AdSlot from "@/components/AdSlot";
import GameSearch from "@/components/GameSearch";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import YourGpu from "@/components/game/YourGpu";
import ComingSoon from "@/components/game/ComingSoon";
import GameArt from "@/components/GameArt";
import { GAMES, gameBySlug, gpuBySlug } from "@/lib/gpuData";
import { POPULAR_GAMES } from "@/lib/popularGames";
import { searchableGuides } from "@/lib/blog";
import { pageMeta, breadcrumbLd } from "@/lib/seo";

const PATH = "/can-my-gpu-run/";
const DESC = `Can my GPU run it? Compare the graphics card in your PC with the official minimum and recommended requirements of ${GAMES.length} popular PC games, straight from Steam.`;
export const metadata = pageMeta({ title: "Can My GPU Run It? Check Game Requirements Against Your PC", description: DESC, path: PATH });

export default function Page() {
  const guides = searchableGuides();
  const popular = POPULAR_GAMES.map((s) => gameBySlug(s)).filter((g) => !!g);
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Can my GPU run it?", path: PATH }])]} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span><span className="text-ink">Can my GPU run it?</span></nav>
      <h1 className="text-[2rem] leading-[1.02] sm:text-5xl">Can my GPU run it?</h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">
        Pick a game to compare your graphics card with the publisher&apos;s official minimum and recommended
        requirements. Your GPU is detected in the browser; requirements come from each game&apos;s Steam store page.
      </p>
      <GameSearch games={GAMES.map((g) => ({ slug: g.slug, name: g.name }))} guides={guides} className="mt-6 max-w-2xl" />
      <div className="mt-4 max-w-3xl"><YourGpu /></div>
      <section className="mt-10">
        <h2 className="text-2xl leading-tight sm:text-3xl">Popular right now</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {popular.map((g) => (
            <li key={g.slug} className="min-w-0">
              <Link href={`/can-my-gpu-run/${g.slug}/`} className="group block">
                <GameArt appId={g.steamAppId} slug={g.slug} title={g.name} className="rounded-xl border border-line transition-transform group-hover:-translate-y-0.5" />
                <span className="mt-1.5 block break-words text-sm leading-snug font-medium group-hover:text-accent">{g.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ComingSoon guides={guides} />
      <h2 className="mt-12 text-2xl leading-tight sm:text-3xl">All {GAMES.length} games, A to Z</h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
          <Link href="/gpu/">GPU database</Link> and compare its published speed and video memory with the card
          the publisher lists from the same brand, so an NVIDIA card is compared with the NVIDIA requirement and an AMD
          card with the AMD one. When only another brand&apos;s card is listed, we still compare but label the result as
          a rough guide, because speed figures on paper don&apos;t translate well between brands.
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
          Windows Settings &gt; System &gt; Display &gt; Graphics and reload, or simply pick your card at the top of this
          page. We remember it in your browser and use it on every game page.
        </p>
      </section>
    </div>
  );
}
