import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import {
  CONSOLES, CONSOLE_GROUPS, PC_MATCH_BAND, consolePath, consoleLaunchYear, cpuLabel, memoryLabel, pcEquivalent,
  type GameConsole,
} from "@/lib/consoleData";
import { tflops as gpuTflops } from "@/lib/gpuData";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { abs } from "@/lib/site";

const PATH = "/consoles/";
const BAND_PCT = Math.round((PC_MATCH_BAND - 1) * 100);
const DESC = `Specs for ${CONSOLES.length} consoles and handhelds side by side: CPU, GPU compute, memory, storage and video output, plus the closest PC graphics cards by published compute.`;
export const metadata = pageMeta({ title: "Console Specs and PC Equivalents: PS5, Xbox, Switch 2", description: DESC, path: PATH });

const SOURCES = Array.from(new Map(CONSOLES.flatMap((c) => c.sources).map((s) => [s.url, s])).values());

function Missing({ children = "No confirmed figure" }: { children?: React.ReactNode }) {
  return <span className="font-sans text-muted">{children}</span>;
}

function gpuCell(c: GameConsole) {
  return `${c.gpu.vendor} ${c.gpu.family ?? "(mixed generations)"}`;
}

function PcCell({ c }: { c: GameConsole }) {
  const eq = pcEquivalent(c);
  if (eq.status === "none")
    return (
      <Missing>
        {eq.reason === "no-compute" ? "None named: no confirmed compute figure" : eq.reason === "no-family" ? "None named: GPU isn't one desktop generation" : `None named: no ${c.gpu.family} cards in our database`}
      </Missing>
    );
  if (eq.status === "out-of-range") {
    const p = eq.cards[0];
    return (
      <Missing>
        No close match. Nearest is the <Link className="underline hover:text-accent" href={`/gpu/${p.gpu.slug}/`}>{p.gpu.name}</Link> at {Math.round(p.ratio * 100)}%
      </Missing>
    );
  }
  return (
    <ul className="space-y-0.5 font-sans">
      {eq.cards.map((p) => (
        <li key={p.gpu.slug}>
          <Link className="font-medium hover:text-accent" href={`/gpu/${p.gpu.slug}/`}>{p.gpu.name}</Link>{" "}
          <span className="font-mono text-muted">{gpuTflops(p.gpu)} TFLOPS, {Math.round(p.ratio * 100)}%</span>
        </li>
      ))}
    </ul>
  );
}

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Console specs", path: PATH }]),
          {
            "@type": "ItemList",
            name: "Game console specifications",
            itemListElement: CONSOLES.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: abs(consolePath(c)), name: c.name })),
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span><span className="text-ink">Console specs</span></nav>
      <h1 className="text-[2rem] leading-[1.02] sm:text-5xl">Console specs and PC equivalents</h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">
        Published specifications for {CONSOLES.length} consoles and handhelds, side by side, with the desktop graphics
        cards that come closest on paper. Figures come from each maker&apos;s own pages first. Where a maker hasn&apos;t
        published a number, or sources disagree, we say so instead of filling the gap.
      </p>

      {CONSOLE_GROUPS.map((grp) => {
        const list = CONSOLES.filter((c) => c.group === grp.id);
        if (!list.length) return null;
        return (
          <section key={grp.id} className="mt-10">
            <h2 className="mb-3 text-xl font-semibold">{grp.label}</h2>
            <div className="overflow-x-auto rounded-xl border border-line bg-surface">
              <table className="w-full min-w-[1040px] text-sm">
                <thead className="bg-surface-2 text-left text-muted">
                  <tr>
                    <th className="px-3 py-2 font-medium">Console</th>
                    <th className="px-3 py-2 font-medium">Launched</th>
                    <th className="px-3 py-2 font-medium">CPU</th>
                    <th className="px-3 py-2 font-medium">GPU</th>
                    <th className="px-3 py-2 font-medium">GPU compute</th>
                    <th className="px-3 py-2 font-medium">Memory</th>
                    <th className="px-3 py-2 font-medium">Storage</th>
                    <th className="px-3 py-2 font-medium">Video output</th>
                    <th className="px-3 py-2 font-medium">Disc drive</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((c) => (
                    <tr key={c.slug} className="border-t border-line align-top hover:bg-surface-2/60">
                      <td className="px-3 py-2"><Link className="font-medium hover:text-accent" href={consolePath(c)}>{c.name}</Link></td>
                      <td className="px-3 py-2 font-mono">{consoleLaunchYear(c)}</td>
                      <td className="px-3 py-2 font-mono">{cpuLabel(c)}{c.cpu.clockGHz ? `, ${c.cpu.clockGHz} GHz` : ""}</td>
                      <td className="px-3 py-2 font-mono">{gpuCell(c)}</td>
                      <td className="px-3 py-2 font-mono">{c.gpu.tflops != null ? `${c.gpu.tflops} TFLOPS` : <Missing />}</td>
                      <td className="px-3 py-2 font-mono">{memoryLabel(c)}</td>
                      <td className="px-3 py-2 font-mono">{c.storageShort}</td>
                      <td className="px-3 py-2 font-mono">{c.output.short}</td>
                      <td className="px-3 py-2">{c.opticalShort}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
      <p className="mt-3 max-w-3xl text-xs text-muted">
        GPU compute is the maker&apos;s own peak FP32 figure. &ldquo;No confirmed figure&rdquo; means the maker hasn&apos;t
        published one or our sources disagree; each console&apos;s page explains which. CPU clock speeds are shown only
        where the maker states one. Scroll the tables sideways on a small screen.
      </p>

      <section className="mt-12">
        <h2 className="mb-1 text-xl font-semibold">Approximate PC graphics card for each console</h2>
        <p className="mb-3 max-w-3xl text-sm text-muted">
          Desktop cards from the same GPU maker and the same architecture family whose published FP32 compute is within{" "}
          {BAND_PCT}% of the console&apos;s stated figure. Percentages are the card&apos;s compute relative to the console.
          This is a paper comparison, not a frame-rate prediction.
        </p>
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-surface-2 text-left text-muted">
              <tr>
                <th className="px-3 py-2 font-medium">Console</th>
                <th className="px-3 py-2 font-medium">GPU family</th>
                <th className="px-3 py-2 font-medium">Stated compute</th>
                <th className="px-3 py-2 font-medium">Closest desktop cards on paper</th>
              </tr>
            </thead>
            <tbody>
              {CONSOLES.map((c) => (
                <tr key={c.slug} className="border-t border-line align-top">
                  <td className="px-3 py-2"><Link className="font-medium hover:text-accent" href={consolePath(c)}>{c.name}</Link></td>
                  <td className="px-3 py-2 font-mono">{gpuCell(c)}</td>
                  <td className="px-3 py-2 font-mono">{c.gpu.tflops != null ? `${c.gpu.tflops} TFLOPS` : <Missing />}</td>
                  <td className="px-3 py-2"><PcCell c={c} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="prose-site mt-14 max-w-3xl">
        <h2>How to read these specs</h2>
        <p>
          <strong>GPU compute</strong>{" "}is peak single-precision (FP32) arithmetic, in trillions of operations per
          second (TFLOPS). It&apos;s the one number console makers and graphics card listings have in common, which is
          why we use it. It is not a frame rate, and it says nothing about memory speed, drivers or how well a game
          uses the hardware.
        </p>
        <p>
          <strong>Memory</strong>{" "}on a console is one pool shared by the system and the graphics. A PC splits it into
          system RAM and the card&apos;s own video memory, so the two figures don&apos;t line up one to one.{" "}
          <strong>Video output</strong>{" "}is what the HDMI or USB-C port can send to a screen. Many games render at a
          lower resolution and upscale to it.
        </p>
        <h2>How the PC equivalent is worked out</h2>
        <p>
          For each console we take the GPU architecture family and the compute figure its maker states. We then look in
          our{" "}<Link href="/gpu/">GPU database</Link>{" "}for desktop cards from the same GPU maker and the same family, and
          list the nearest ones by published FP32 compute, as long as they fall within {BAND_PCT}% either way. The
          calculation runs from the data on this site every time the page is built; nothing is picked by hand.
        </p>
        <p>The limits matter as much as the method:</p>
        <ul>
          <li>We only compare within one GPU family from one maker. FLOPS are counted differently across brands and generations, so we don&apos;t cross those lines.</li>
          <li>If a maker hasn&apos;t published a compute figure, or sources disagree about it, we name no equivalent at all.</li>
          <li>Console games are built for one fixed set of hardware, so a console often gets more out of the same compute than a PC does.</li>
          <li>Upscaling, memory layout, CPU speed and storage all affect real performance, and none of them are in this number.</li>
          <li>Desktop card figures use the boost clock, and cards from different board makers vary.</li>
        </ul>
        <p>
          To see how your own card compares, open a console&apos;s page: it reads your GPU in the browser and puts it
          next to the console&apos;s figure. The{" "}<Link href="/gpu-detector/">GPU detector</Link>{" "}shows what your browser
          reports, and{" "}<Link href="/can-my-gpu-run/">Can my GPU run it?</Link>{" "}checks it against PC game requirements.
        </p>
        <h2>Sources</h2>
        <p>
          Console figures come from the makers&apos; own pages and announcements. Fields a maker doesn&apos;t publish are
          taken from English Wikipedia (CC BY-SA 4.0) and labelled as such on each console&apos;s page. Desktop card
          figures come from our GPU database, which is derived from Wikipedia&apos;s GPU comparison tables. No prices
          are listed. Spot an error?{" "}<Link href="/contact/">Tell us</Link>.
        </p>
        <ul>
          {SOURCES.map((s) => (
            <li key={s.url}><a href={s.url} rel="noopener">{s.label}</a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
