import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import ReportShowcase from "@/components/ReportShowcase";
import { pageMeta, faqLd, webAppLd } from "@/lib/seo";
import { TOOLS, CATEGORY_LABELS, type ToolCategory } from "@/lib/site";
import { getPosts, searchableGuides } from "@/lib/blog";
import { GuideCount } from "@/components/Scheduled";
import { HomeFeature, HomeAside } from "@/components/HomeGuides";
import LiveBento from "@/components/LiveBento";
import HeroChip from "@/components/HeroChip";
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

      {/* Hero: headline and game search on the left, a photographed chip engraved with this machine on the right. */}
      <section className="overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-12 lg:py-16">
          <div>
            <h1 className="text-[2.6rem] leading-[1.0] sm:text-6xl lg:text-[4.25rem]">
              Put your PC on the&nbsp;bench.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              See what your computer is made of, run benchmarks and stress tests, check your screen for dead pixels, and
              find out which games it can run. Nothing to install. Nothing uploaded.
            </p>
            <GameSearch games={gameOptions} guides={searchableGuides()} className="mt-7 max-w-xl" />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/check-my-pc/" className="btn-signal inline-flex items-center rounded-xl px-5 py-3 text-base font-bold">Scan this PC</Link>
              <Link href="/benchmarks/" className="inline-flex items-center rounded-xl border border-line bg-surface px-5 py-3 text-base font-semibold hover:border-ink">Run a benchmark</Link>
            </div>
            <p className="mt-4 text-sm text-muted">{TOOLS.length} free tools, all running in your browser</p>
          </div>
          <HeroChip />
        </div>
      </section>

      {/* Live readout of this device, as a glass bento. */}
      <section id="scan" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-12 sm:px-6">
        <LiveBento
          stats={[
            [String(TOOLS.length), "tools"],
            [String(CPUS.length), "CPUs"],
            [String(GPUS.length), "graphics cards"],
            [String(CONSOLES.length), "consoles"],
            [String(GAMES.length), "games"],
            [<GuideCount key="guides" items={stamps} />, "guides"],
          ]}
        />
      </section>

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
                <div className="overflow-hidden rounded-2xl border border-line transition-transform group-hover:-translate-y-0.5">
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

      {/* Guides: the six newest released ones. Scheduled guides are in the HTML but hidden at the edge until their publish time. */}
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

      {/* What this check can and can't see: intro left, six fact cards right. */}
      <section className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-3xl sm:text-4xl">What this check can and can&apos;t see</h2>
            <p className="mt-4 leading-relaxed text-muted">
              When the page loads, your browser answers a handful of standard questions that every website is allowed to ask.
              InspectMyPC turns those answers into a readable report. The work happens in your browser tab; the readings are not uploaded.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              Browsers deliberately hide some details to make people harder to track. Where one is hidden, the report says so instead of guessing.
            </p>
            <Link href="/check-my-pc/" className="btn-signal mt-6 inline-flex rounded-xl px-5 py-3 font-bold">Scan this PC</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              ["cpu", "CPU", "You get the thread count (for example 12 on a 6-core, 12-thread chip), not the model name or clock speed."],
              ["memory-stick", "RAM", "Chromium rounds memory down to 0.25, 0.5, 1, 2, 4 or 8 GB and never reports more than 8. Firefox and Safari report nothing."],
              ["box", "GPU", "Usually the real model name, but Safari and some privacy settings show a generic label, and laptops often show the integrated chip."],
              ["hard-drive", "Storage", "The browser reports how much it would let a website store, not the size of your drive."],
              ["monitor", "Screen", "Resolution, pixel density and colour depth are all readable, so the screen tools can be precise."],
              ["fingerprint", "Not visible at all", "TPM, Secure Boot, motherboard, drive health, temperatures and exact RAM speed need the operating system's own tools."],
            ].map(([icon, title, text]) => (
              <li key={title} className="rounded-2xl border border-line bg-surface p-5">
                <span className="grid size-10 place-items-center rounded-xl bg-surface-2 text-accent"><Icon name={icon} className="size-5" /></span>
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How scores work. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="grid gap-8 rounded-3xl border border-line bg-surface p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h2 className="text-3xl sm:text-4xl">How to read the device scores</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Scores combine three inputs on a 0 to 100 scale. Each use-case score weights them differently, and the weights are printed under every bar.
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              Treat them as a quick sanity check: a 35 in Gaming on a thin-and-light laptop is expected, and a high Developer score tells you thread count and memory aren&apos;t the bottleneck.
              For measured numbers, the <Link href="/check-my-pc-performance/" className="text-accent underline">performance test</Link> runs real CPU and GPU workloads for about 20 seconds.
            </p>
          </div>
          <ul className="grid content-start gap-3">
            {[
              ["CPU threads", "4 threads is about 50, 16 threads is about 94."],
              ["Browser RAM", "8 GB (meaning 8 GB or more) is the top value, at 85."],
              ["GPU compute", "From our GPU database on a log scale: four times the compute adds 25 points."],
            ].map(([t, d]) => (
              <li key={t} className="rounded-2xl bg-surface-2 p-4">
                <p className="font-bold">{t}</p>
                <p className="mt-0.5 text-sm text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who uses it. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">Who uses a browser-based PC check</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["gamepad", "Before buying a game", "Confirm your GPU and memory, then compare with the publisher's requirements.", "/can-my-gpu-run/", "Can my GPU run it?"],
            ["smartphone", "Remote help", "Ask someone to open the page and press Copy report, instead of walking them through dxdiag by phone.", "/check-my-pc/", "Open the report"],
            ["monitor", "Buying used", "Run the dead pixel, keyboard and battery checks on the spot before you pay.", "/dead-pixel-test/", "Dead pixel test"],
            ["camera", "Before a call or exam", "Check the webcam, microphone and connection a minute before you join.", "/webcam-test/", "Webcam test"],
          ].map(([icon, title, text, href, cta]) => (
            <li key={title} className="flex flex-col rounded-2xl border border-line bg-surface p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-signal text-signal-ink"><Icon name={icon} className="size-5" /></span>
              <h3 className="mt-3 text-lg font-bold">{title}</h3>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{text}</p>
              <Link href={href} className="mt-4 text-sm font-semibold text-accent hover:underline">{cta}</Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Privacy band. */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="rounded-md bg-signal p-6 text-signal-ink sm:p-10">
          <div>
            <h2 className="text-3xl sm:text-4xl">Your readings stay in your tab.</h2>
            <p className="mt-3 max-w-3xl leading-relaxed opacity-90">
              Device readings are computed and displayed locally. Camera and microphone streams stay in the page and stop when you leave it.
              The internet speed test is the one tool that transfers data, to Cloudflare&apos;s public speed-test servers, and only when you press Start.
              We use Google Analytics to count page views. Details are in the <Link href="/privacy/" className="font-semibold underline">privacy policy</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ with a useful sidebar. */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
          <div>
            <h2 id="faq" className="text-3xl sm:text-4xl">Frequently asked questions</h2>
            <div className="mt-8 space-y-3">
              {FAQS.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-line bg-surface px-5 py-4 open:border-ink/40">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-2 text-accent transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-line bg-surface p-5">
              <div className="flex items-center gap-3">
                <div>
                  <p className="font-display text-lg font-bold leading-tight">Ready to look?</p>
                  <p className="text-sm text-muted">Takes about five seconds.</p>
                </div>
              </div>
              <Link href="/check-my-pc/" className="btn-signal mt-4 flex justify-center rounded-xl px-5 py-3 font-bold">Scan this PC</Link>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-5">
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
