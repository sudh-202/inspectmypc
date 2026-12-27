import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import ReportShowcase from "@/components/ReportShowcase";
import { pageMeta, faqLd, webAppLd } from "@/lib/seo";
import { TOOLS, CATEGORY_LABELS, type ToolCategory } from "@/lib/site";
import { getPosts, searchableGuides } from "@/lib/blog";
import { GuideCount } from "@/components/Scheduled";
import { HomeFeature, HomeAside } from "@/components/HomeGuides";
import HomeHero from "@/components/home/HomeHero";
import SeeThrough from "@/components/home/SeeThrough";
import ScoreMosaic from "@/components/home/ScoreMosaic";
import UsedFor from "@/components/home/UsedFor";
import QuestionSpread from "@/components/QuestionSpread";
import GameSearch from "@/components/GameSearch";
import GameArt from "@/components/GameArt";
import ToolShelf, { type ShelfTool, type ShelfGroup } from "@/components/ToolShelf";
import { GAMES } from "@/lib/gpuData";
import { CPUS } from "@/lib/cpuData";
import { GPUS } from "@/lib/gpuData";
import { CONSOLES } from "@/lib/consoleData";

const TITLE = "Check My PC Specs Online — Free Device Health Report | InspectMyPC";
const DESC =
  "Instantly check your PC specs online: CPU, GPU, RAM, battery, browser, network & more. Get a free device health score with no downloads, no signup, 100% private.";

export const metadata = pageMeta({ title: TITLE, description: DESC, path: "/", absoluteTitle: true });

const FAQS = [
  {
    q: "Can I check my PC specs online?",
    a: "Yes. Open this page and your browser reports your operating system, browser, logical CPU thread count, an approximate RAM figure, your graphics card name, screen resolution, network estimates, battery status (in Chromium browsers) and storage quota. Nothing to install. For the exact CPU model or RAM speed, use the operating system's own tools; our guides show where to look.",
  },
  {
    q: "Is it safe to check my PC with a website?",
    a: "InspectMyPC only reads standard browser APIs that any website can read, and it processes the results inside your browser tab. Your readings are not uploaded or stored. The page does load Google Analytics to count visits. Camera, microphone and gamepad tests ask for permission first and their data never leaves your device.",
  },
  {
    q: "Why does my RAM show 8 GB when I have 16 GB or 32 GB?",
    a: "Chrome, Edge and other Chromium browsers round the reported memory and cap it at 8 GB to make users harder to fingerprint, so 8 GB here means 8 GB or more. Firefox and Safari don't report memory at all. Task Manager (Windows) or About This Mac shows the exact figure.",
  },
  {
    q: "Can a website see my exact CPU model?",
    a: "No. Browsers expose only the number of logical processors (threads), not the processor name, clock speed or generation. To find the model, open Settings > System > About on Windows or About This Mac on a Mac, or follow our What CPU do I have guide.",
  },
  {
    q: "Why does my GPU show as Intel or 'ANGLE' when I have an NVIDIA card?",
    a: "On laptops with two GPUs, browsers often run on the power-saving integrated GPU. ANGLE is the translation layer Chrome uses on Windows, and the real GPU name is usually inside the brackets. Set the browser to High performance in Windows Settings > System > Display > Graphics to have it use the dedicated card.",
  },
  {
    q: "How are the device scores calculated?",
    a: "Each score is a weighted mix of three inputs: CPU thread count, browser-reported RAM, and GPU capability. The GPU input uses the card's published FP32 throughput when we can match it to our GPU database. The weights are shown next to every score. They are a rough guide, not a benchmark.",
  },
];

export default function Home() {
  const cats = Object.keys(CATEGORY_LABELS) as ToolCategory[];
  const stamps = getPosts().map((p) => ({ publishAt: p.publishAt }));
  const allPosts = getPosts().map((p) => ({ slug: p.slug, title: p.title, description: p.description, image: p.image, category: p.category, publishAt: p.publishAt }));
  const gameOptions = GAMES.map((g) => ({ slug: g.slug, name: g.name }));
  const POPULAR = ["Cyberpunk 2077", "Counter-Strike 2", "Baldur's Gate 3", "Elden Ring", "Fortnite", "Apex Legends", "Helldivers 2", "Forza Horizon 5", "Red Dead Redemption 2", "Grand Theft Auto V", "Valorant", "Palworld"];
  const benchTools = TOOLS.filter((t) => t.category === "benchmark").slice(0, 7);
  const picked = POPULAR.map((n) => GAMES.find((g) => g.name.toLowerCase().includes(n.toLowerCase()))).filter(Boolean) as typeof GAMES;
  const wall = [...picked, ...GAMES.filter((g) => !picked.includes(g))].slice(0, 12);
  const SPREAD = ["Hogwarts Legacy", "Witcher 3", "Black Myth", "DOOM: The Dark Ages", "Hollow Knight", "Stardew"];
  const spread = SPREAD.map((n) => GAMES.find((g) => g.name.toLowerCase().includes(n.toLowerCase()))).filter((g) => g && !wall.includes(g)) as typeof GAMES;
  const shelf: ShelfTool[] = [
    ...TOOLS.map((t) => ({ path: t.path, name: t.name, blurb: t.blurb, group: CATEGORY_LABELS[t.category] })),
    { path: "/compare/", name: "Compare CPUs & GPUs", blurb: "Two chips side by side with specs and scores.", group: "Hardware data" },
    { path: "/cpu/", name: "CPU database", blurb: `${CPUS.length} processors with specs and benchmark scores.`, group: "Hardware data" },
    { path: "/gpu/", name: "GPU database", blurb: `${GPUS.length} graphics cards with specs and scores.`, group: "Hardware data" },
    { path: "/consoles/", name: "Console specs", blurb: "PS5, Xbox, Switch 2 and more, against PC parts.", group: "Hardware data" },
    { path: "/can-my-gpu-run/", name: "Can my GPU run it?", blurb: `${GAMES.length} games checked against official requirements.`, group: "Hardware data" },
  ];
  const shelfGroups: ShelfGroup[] = [
    { name: CATEGORY_LABELS.system, short: "System", tagline: "Start here. One scan, a plain-English report and a score for how your PC suits the way you use it.", shots: [["/check-my-pc/", 486, "The report naming the operating system and drawing the live frame time"], ["/windows-11-compatibility-check/", 486, "The Windows 11 requirement checklist with four items marked Looks OK"]] },
    { name: CATEGORY_LABELS.benchmark, short: "Benchmarks", tagline: "Real workloads, stress tests and live graphs, so you see throttling instead of guessing.", shots: [["/gpu-stress-test/", 504, "The 3D scene the GPU stress test draws: ringed spheres and cubes on a checkered floor"], ["/cpu-stress-test/", 486, "Throughput graph and one yellow bar per CPU thread"], ["/storage-speed-test/", 486, "Read and write results from the disk speed test"]] },
    { name: CATEGORY_LABELS.hardware, short: "Hardware", tagline: "Find out exactly what is inside: graphics card, WebGPU, memory, battery and sensors.", shots: [["/battery-checker/", 410, "Battery at 80 percent and charging"], ["/gpu-detector/", 246, "The detector naming an Apple M4 graphics chip"]] },
    { name: CATEGORY_LABELS.display, short: "Display", tagline: "Dead pixels, yellow tint, backlight bleed, ghosting and burn-in, checked full screen.", shots: [["/ghosting-test/", 637, "Black and white blocks moving across five grey levels"], ["/dead-pixel-test/", 307, "Nine solid colours to fill the screen with"], ["/refresh-rate-test/", 486, "A screen measured at 120 Hz"]] },
    { name: CATEGORY_LABELS.input, short: "Audio & input", tagline: "Webcam, microphone, speakers, keyboard, mouse and gamepad, tested before it matters.", shots: [["/keyboard-tester/", 382, "On-screen keyboard with the pressed keys lit green"], ["/speaker-test/", 312, "Volume control of the speaker test"]] },
    { name: CATEGORY_LABELS.network, short: "Network", tagline: "Speed, ping and jitter, measured from this tab.", shots: [["/network-latency-test/", 486, "Graph of 50 response times with one tall spike"]] },
    { name: CATEGORY_LABELS.privacy, short: "Privacy", tagline: "See what your browser tells every website, and how unique it makes you.", shots: [["/browser-checker/", 448, "The browser checker reading the browser version and engine"]] },
    { name: "Hardware data", short: "Data", tagline: "Databases, comparisons, consoles and game requirements, all searchable.", shots: [["/compare/", 593, "Ryzen 7 9800X3D and Core Ultra 9 285K compared line by line"]] },
  ];
  return (
    <>
      <JsonLd
        data={[
          webAppLd({ name: "InspectMyPC device scan", description: DESC, path: "/" }),
          faqLd(FAQS),
        ]}
      />

      {/* Banner: an open PC with this visitor's own readings pinned to its parts, and the site's counts under it. */}
      <HomeHero
        stats={[
          [String(TOOLS.length), "tools"],
          [String(CPUS.length), "CPUs"],
          [String(GPUS.length), "graphics cards"],
          [String(CONSOLES.length), "consoles"],
          [String(GAMES.length), "games"],
          [<GuideCount key="guides" items={stamps} />, "guides"],
        ]}
      >
        <h1 className="text-[2.7rem] leading-[0.98] sm:text-6xl lg:text-[4.5rem]">See inside your&nbsp;PC.</h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
          What it&apos;s made of, how fast it runs, whether the screen is healthy and which games it can play. Nothing to install. Nothing uploaded.
        </p>
        <GameSearch games={gameOptions} guides={searchableGuides()} className="mt-7 max-w-xl" />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link href="/check-my-pc/" className="btn-signal inline-flex items-center rounded-xl px-6 py-3.5 text-base font-bold">Scan this PC</Link>
          <Link href="/benchmarks/" className="inline-flex items-center rounded-xl border border-line bg-bg/60 px-5 py-3.5 text-base font-semibold hover:border-ink">Run a benchmark</Link>
        </div>
      </HomeHero>

      {/* What do you want to know. Seven photographs, each leading to the tool that answers it. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">What do you want to find out?</h2>
        <p className="mt-3 max-w-xl text-muted">Pick a question. Each one opens a tool that answers it in your browser.</p>

        <QuestionSpread benchTools={benchTools} cpus={CPUS.length} gpus={GPUS.length} consoles={CONSOLES.length} games={spread.slice(0, 4)} />
      </section>

      {/* Game wall. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl">Can your PC run it?</h2>
            <p className="mt-3 max-w-xl text-muted">Pick a game to see its official minimum and recommended requirements next to your graphics card. Requirements come from each game&apos;s own store page.</p>
          </div>
          <Link href="/can-my-gpu-run/" className="rounded-xl border border-line px-4 py-2 text-sm font-bold hover:border-ink">All {GAMES.length} games</Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {wall.map((g) => (
            <li key={g.slug}>
              <Link href={`/can-my-gpu-run/${g.slug}/`} className="group block">
                <div className="overflow-hidden rounded-md">
                  <GameArt appId={g.steamAppId} slug={g.slug} title={g.name} />
                </div>
                <p className="mt-2.5 font-semibold leading-snug group-hover:text-accent">{g.name} system requirements</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Report. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">Your report, in plain English</h2>
        <p className="mt-3 max-w-xl text-muted">Copy it, share a link, save it as an image, or print it. Scores explain how they are worked out.</p>
        <div className="mt-8">
          <ReportShowcase />
        </div>
      </section>

      {/* Every tool, one family at a time. */}
      <section id="tools" className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-20 sm:px-6">
        <h2 className="text-3xl sm:text-5xl">Explore every tool.</h2>
        <p className="mt-3 max-w-2xl text-muted">{TOOLS.length} tools in {cats.length + 1} families, all running in your browser. A few ask for camera, microphone or full-screen permission first.</p>
        <div className="mt-8">
          <ToolShelf tools={shelf} groups={shelfGroups} />
        </div>
      </section>

      {/* Guides: the seven newest released ones. Scheduled guides are in the HTML but hidden at the edge until their publish time. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl">Guides worth reading</h2>
            <p className="mt-3 max-w-xl text-muted">Plain-English walkthroughs for checking, fixing and upgrading your PC.</p>
          </div>
          <Link href="/blog/" className="rounded-xl border border-line bg-surface px-4 py-2 text-sm font-semibold hover:border-ink">All <GuideCount items={stamps} /> guides</Link>
        </div>
        <HomeFeature posts={allPosts} />
      </section>

      {/* What a browser can read and what it hides. */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6"><SeeThrough /></section>

      {/* How scores work: a weighted average, drawn. */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6"><ScoreMosaic /></section>

      {/* Who uses it. */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6"><UsedFor /></section>

      {/* Privacy: the readings stay under glass. */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <div className="stage relative overflow-hidden rounded-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/home/intab.webp" alt="A laptop under a glass jar, with every glowing particle from its screen held inside" width={1344} height={756} loading="lazy" decoding="async" className="block aspect-[4/3] w-full object-cover object-[80%_50%] sm:aspect-video md:absolute md:inset-0 md:aspect-auto md:h-full md:object-right" />
          <div className="shade shade-jar hidden md:block" aria-hidden="true" />
          <div className="relative px-5 py-8 sm:px-10 md:flex md:min-h-[32rem] md:max-w-[34rem] md:flex-col md:justify-center">
            <h2 className="text-3xl sm:text-5xl">Your readings stay in your&nbsp;tab.</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">Everything is worked out and shown on your own device. Camera and microphone stop when you leave the page.</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              What does go out: the speed test sends test data to Cloudflare when you press Start, Google counts page views and serves the ads, and game pictures load from Steam. Details are in the{" "}
              <Link href="/privacy/" className="font-semibold text-accent underline underline-offset-4">privacy policy</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ with a useful sidebar. */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
          <div>
            <h2 id="faq" className="text-3xl sm:text-4xl">Frequently asked questions</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {FAQS.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="shrink-0 text-2xl leading-none text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="border-t border-line pt-5">
              <div className="flex items-center gap-3">
                <div>
                  <p className="font-display text-lg font-bold leading-tight">Ready to look?</p>
                  <p className="text-sm text-muted">Takes about five seconds.</p>
                </div>
              </div>
              <Link href="/check-my-pc/" className="btn-signal mt-4 flex justify-center rounded-xl px-5 py-3 font-bold">Scan this PC</Link>
            </div>
            <div className="border-t border-line pt-5">
              <p className="font-display text-lg font-bold">Latest guides</p>
              <HomeAside posts={allPosts} />
              <Link href="/blog/" className="mt-2 inline-block text-sm font-semibold text-accent hover:underline">All guides</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
