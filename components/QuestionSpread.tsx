import type { ReactNode } from "react";
import Link from "@/components/Link";
import GameArt from "@/components/GameArt";

export interface SpreadGame { slug: string; name: string; steamAppId?: number }

function Photo({ src, alt, w, h, className = "" }: { src: string; alt: string; w: number; h: number; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-md bg-surface-2 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/home/${src}.webp`} alt={alt} width={w} height={h} loading="lazy" decoding="async" className="h-full w-full object-cover" />
    </div>
  );
}

function Question({ href, title, children, picture, className = "", big = false }: { href: string; title: string; children: ReactNode; picture: ReactNode; className?: string; big?: boolean }) {
  return (
    <div className={className}>
      <Link href={href} className="group block">
        {picture}
        <h3 className={`mt-4 underline-offset-4 decoration-signal decoration-[3px] group-hover:underline ${big ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{title}</h3>
      </Link>
      <div className="mt-1.5 max-w-lg leading-relaxed text-muted">{children}</div>
    </div>
  );
}

/** Seven questions, each under a photograph of the thing it is about. One version for every width. */
export default function QuestionSpread({ benchTools, cpus, gpus, consoles, games }: { benchTools: { path: string; name: string }[]; cpus: number; gpus: number; consoles: number; games: SpreadGame[] }) {
  return (
    <>
      <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-16">
        <Question
          big href="/benchmarks/" title="How fast is it, really?" className="sm:col-span-2 lg:col-span-8"
          picture={<Photo src="how-fast" w={1100} h={721} alt="A graphics card with three fans running on an open test bench" className="aspect-[3/2] lg:aspect-[16/9]" />}
        >
          <p>CPU, GPU, RAM and disk benchmarks, plus stress tests that show throttling. Real workloads, honest caveats.</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem]">
            {benchTools.map((t) => (
              <li key={t.path}><Link href={t.path} className="inline-block py-0.5 font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-signal">{t.name}</Link></li>
            ))}
          </ul>
        </Question>
        <Question
          href="/screen-test/" title="Is my screen OK?" className="lg:col-span-4"
          picture={<Photo src="screen" w={760} h={760} alt="Close-up of the red, green and blue stripes that make up each pixel of a screen" className="aspect-square sm:aspect-[4/3] lg:aspect-[4/4.62]" />}
        >
          <p>Dead pixels, yellow tint, backlight bleed, ghosting, banding and burn-in.</p>
        </Question>

        <Question
          href="/compare/" title="Which chip wins?" className="lg:col-span-4"
          picture={<Photo src="chips" w={900} h={675} alt="Three bare graphics chips of different sizes on a white table" className="aspect-[4/3]" />}
        >
          <p>{cpus} CPUs and {gpus} GPUs, side by side.</p>
        </Question>
        <Question
          href="/consoles/" title="Console vs PC" className="lg:col-span-4"
          picture={<Photo src="console" w={900} h={600} alt="The bare processor of a PlayStation 5 lying on its controller" className="aspect-[4/3]" />}
        >
          <p>PS5, Xbox, Switch 2 and more: {consoles} consoles against your hardware.</p>
        </Question>
        <Question
          href="/upgrade-advisor/" title="What should I upgrade?" className="lg:col-span-4"
          picture={<Photo src="upgrade" w={900} h={600} alt="A Ryzen processor on an orange table with a bare chip lying on its lid" className="aspect-[4/3]" />}
        >
          <p>Tell it your goal and it ranks storage, RAM, graphics and CPU.</p>
        </Question>

        <Question
          href="/can-my-gpu-run/" title="Can it run this game?" className="lg:col-span-7"
          picture={
            <div className="grid grid-cols-2 gap-1 overflow-hidden rounded-md">
              {games.slice(0, 4).map((g) => <GameArt key={g.slug} appId={g.steamAppId} slug={g.slug} title={g.name} />)}
            </div>
          }
        >
          <p>Your graphics card against each game&apos;s official requirements.</p>
        </Question>
        <Question
          href="/fps-calculator/" title="What FPS will I get?" className="lg:col-span-5"
          picture={<Photo src="frame-time" w={1000} h={358} alt="A frame time graph from this site, flat at 8.3 milliseconds with one spike" className="aspect-[1000/358] border border-line" />}
        >
          <p>The FPS calculator works out frame times, 1% lows and what a new resolution does to your frame rate.</p>
        </Question>
      </div>
      <p className="mt-10 text-sm text-muted">
        Photos: test bench by <a className="underline hover:text-ink" href="https://commons.wikimedia.org/?curid=163662736">ZMASLO</a> (<a className="underline hover:text-ink" href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, cropped);
        screen pixels by{" "}<a className="underline hover:text-ink" href="https://commons.wikimedia.org/?curid=119527351">PantheraLeo1359531</a> (<a className="underline hover:text-ink" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, cropped);
        chips by Fritzchens Fritz (CC0).
      </p>
    </>
  );
}
