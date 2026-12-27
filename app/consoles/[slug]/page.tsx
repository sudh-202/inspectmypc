import Link from "@/components/Link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ConsoleCompare from "@/components/tools/ConsoleCompare";
import { Badge, Note } from "@/components/ui";
import {
  CONSOLES, PC_MATCH_BAND, consoleBySlug, consolePath, consoleMeta, consoleSummary, consoleFaqs, cpuThreadsLabel,
  fmtConsoleDate, memoryLabel, otherConsoles, pcEquivalent, sameFamilySlugs, tflopsLabel,
  type GameConsole, type PcEquivalent,
} from "@/lib/consoleData";
import { tflops as gpuTflops } from "@/lib/gpuData";
import { pageMeta, breadcrumbLd, faqLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return CONSOLES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = consoleBySlug(slug)!;
  return pageMeta({ ...consoleMeta(c), path: consolePath(c) });
}

const BAND_PCT = Math.round((PC_MATCH_BAND - 1) * 100);

interface SpecRow {
  label: string;
  value: string | null;
  note?: string | null;
  /** Shown instead of the default when value is null. */
  empty?: string;
  /** Descriptive text rather than a figure: set in the body face, not mono. */
  prose?: boolean;
}

function specRows(c: GameConsole): SpecRow[] {
  const familySource = c.gpu.familySource === "Wikipedia" ? `Identified by Wikipedia; ${c.maker} doesn't name the GPU generation.` : null;
  return [
    { label: "Maker", value: c.maker },
    { label: "Type", value: c.formFactor },
    { label: "Models covered", value: c.models, prose: true },
    { label: "Launch date", value: fmtConsoleDate(c.launch), note: c.launchNote },
    { label: "CPU", value: `${c.cpu.vendor === "NVIDIA" ? "" : `${c.cpu.vendor} `}${c.cpu.architecture} (${c.cpu.isa})`, note: c.cpu.notes },
    { label: "CPU cores", value: cpuThreadsLabel(c), note: c.cpu.threads == null ? "Thread count not published." : null },
    { label: "CPU clock speed", value: c.cpu.clockText },
    { label: "GPU", value: c.gpu.description, note: c.gpu.detail, prose: true },
    {
      label: "GPU architecture family",
      value: c.gpu.family ? `${c.gpu.vendor} ${c.gpu.family}` : null,
      note: c.gpu.family ? familySource : "Not a single desktop GPU generation. See the note under GPU compute.",
      empty: "Mixed generations",
    },
    { label: "GPU compute (FP32)", value: tflopsLabel(c) ? `${tflopsLabel(c)}, stated by ${c.gpu.tflopsSource}` : null, note: c.gpu.notes },
    { label: "Memory", value: memoryLabel(c), note: [c.memory.detail, c.memory.notes].filter(Boolean).join(". ").replace(/\.\./g, ".") || null },
    { label: "Storage", value: c.storage, prose: true },
    ...(c.display ? [{ label: "Built-in screen", value: c.display, prose: true }] : []),
    { label: "Video output", value: c.output.text, note: c.output.notes, prose: true },
    { label: "Disc drive", value: c.opticalDrive, prose: true },
  ];
}

function PcEquivalentBody({ c, eq }: { c: GameConsole; eq: PcEquivalent }) {
  if (eq.status === "none") {
    return (
      <Note>
        <p className="font-medium text-ink">We don&apos;t name a PC equivalent for the {c.name}.</p>
        <p className="mt-1">
          {eq.reason === "no-compute"
            ? `Our method needs a compute figure that the maker has published and that our sources agree on. The ${c.shortName} doesn't have one.`
            : eq.reason === "no-family"
              ? `The ${c.shortName}'s GPU doesn't belong to a single desktop GPU generation, so there is no like-for-like family of cards to compare it with.`
              : `${c.gpu.tflopsSource} states ${c.gpu.tflops} TFLOPS, but the GPU family (${c.gpu.family}) has no desktop cards in our database, and we don't compare across GPU generations.`}
        </p>
        {eq.reason !== "no-cards" && <p className="mt-2">The GPU compute row in the spec sheet above sets out what each source says.</p>}
      </Note>
    );
  }
  const close = eq.status === "ok";
  return (
    <>
      <p className="mb-3 text-sm text-muted">
        {close
          ? `${eq.vendor} ${eq.family} desktop cards whose published FP32 compute is within ${BAND_PCT}% of the ${c.shortName}'s ${c.gpu.tflops} TFLOPS, nearest first.`
          : `None of the ${eq.poolSize} ${eq.vendor} ${eq.family} desktop cards in our database is within ${BAND_PCT}% of the ${c.shortName}'s ${c.gpu.tflops} TFLOPS. The nearest is shown for scale only.`}
      </p>
      <div className="overflow-x-auto rounded-xl border border-line bg-surface">
        <table className="w-full min-w-[480px] text-sm">
          <thead className="bg-surface-2 text-left text-muted">
            <tr>
              <th className="px-3 py-2 font-medium">Desktop card</th>
              <th className="px-3 py-2 font-medium">FP32 compute</th>
              <th className="px-3 py-2 font-medium">vs {c.shortName}</th>
              <th className="px-3 py-2 font-medium">Video memory</th>
            </tr>
          </thead>
          <tbody>
            {eq.cards.map((p) => (
              <tr key={p.gpu.slug} className="border-t border-line">
                <td className="px-3 py-2"><Link className="font-medium hover:text-accent" href={`/gpu/${p.gpu.slug}/`}>{p.gpu.fullName}</Link></td>
                <td className="px-3 py-2 font-mono">{gpuTflops(p.gpu)} TFLOPS</td>
                <td className="px-3 py-2 font-mono">{Math.round(p.ratio * 100)}%</td>
                <td className="px-3 py-2 font-mono">{p.gpu.memoryGB ? `${p.gpu.memoryGB} GB` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!close && (
        <p className="mt-3 text-sm text-muted">
          A gap this large means the comparison stops being useful, so we don&apos;t call this card an equivalent.
        </p>
      )}
    </>
  );
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = consoleBySlug(slug);
  if (!c) notFound();
  const eq = pcEquivalent(c);
  const faqs = consoleFaqs(c);
  const others = otherConsoles(c);
  const rows = specRows(c);
  const path = consolePath(c);
  const hasEq = eq.status === "ok";
  const isPc = c.formFactor === "Handheld PC";
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Console specs", path: "/consoles/" }, { name: c.name, path }]),
          faqLd(faqs),
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span>
        <Link href="/consoles/" className="hover:text-ink">Console specs</Link><span className="mx-2">/</span>
        <span className="text-ink">{c.name}</span>
      </nav>
      <h1 className="text-[2rem] leading-[1.02] sm:text-5xl">{c.name} specs and PC {hasEq ? "equivalent" : "comparison"}</h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">{consoleSummary(c)}</p>
      <div className="mt-6">
        <ConsoleCompare
          target={{
            name: c.name,
            shortName: c.shortName,
            gpuVendor: c.gpu.vendor,
            gpuFamily: c.gpu.family,
            tflops: c.gpu.tflops,
            tflopsSource: c.gpu.tflopsSource,
            sameFamilySlugs: sameFamilySlugs(c),
          }}
        />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-10">
          <section>
            <h2 className="mb-3 text-xl font-semibold">{c.shortName} specifications</h2>
            <dl className="overflow-hidden rounded-xl border border-line bg-surface">
              {rows.map((r) => (
                <div key={r.label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-4 border-b border-line px-4 py-2.5 text-sm last:border-0">
                  <dt className="text-muted">{r.label}</dt>
                  <dd className="min-w-0 break-words">
                    {r.value ? <span className={r.prose ? undefined : "font-mono"}>{r.value}</span> : <span className="text-muted">{r.empty ?? "No confirmed figure"}</span>}
                    {r.note && <span className="mt-1 block text-xs leading-relaxed text-muted">{r.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-semibold">PC equivalent of the {c.shortName}</h2>
              {eq.status !== "none" && <Badge tone="neutral">Approximate</Badge>}
            </div>
            <PcEquivalentBody c={c} eq={eq} />
          </section>

          <section className="prose-site">
            <h2>How we work this out, and where it stops</h2>
            <p>
              We take two things about the {c.shortName}&apos;s GPU: its architecture family and the compute figure its
              maker states. We then look in our{" "}<Link href="/gpu/">GPU database</Link>{" "}for desktop cards from the same
              GPU maker and the same family, and list the nearest by published FP32 compute, provided they are within{" "}
              {BAND_PCT}% either way. The result is calculated from the data each time this page is built. If either
              input is missing or disputed, we name no card.
            </p>
            <ul>
              <li><strong>FLOPS aren&apos;t frame rates.</strong> The figure is peak arithmetic throughput. It doesn&apos;t measure memory speed, drivers or how a game engine uses the chip.</li>
              <li>
                <strong>{isPc ? "Fixed hardware." : "Console optimisation."}</strong>{" "}
                {isPc
                  ? `Every ${c.shortName} has the same chip, so games can be tested and tuned for it in a way they can't be for an arbitrary desktop PC.`
                  : "Games are built and tuned for one fixed set of console hardware, so a console often gets more out of the same compute than a PC with a matching card."}
              </li>
              <li><strong>Upscaling.</strong> Many games render below the output resolution and upscale, so the output resolution in the spec sheet isn&apos;t the resolution every game renders at.</li>
              <li><strong>Unified memory.</strong> The {c.shortName}&apos;s {memoryLabel(c)} is shared by the system and graphics. A desktop card&apos;s video memory is separate from system RAM, so the gigabytes don&apos;t compare one to one.</li>
              <li><strong>Same family only.</strong> FLOPS are counted differently across brands and GPU generations, so we don&apos;t match across them, even where a newer card would be a sensible buy today.</li>
              <li><strong>The rest of the PC.</strong> CPU, storage speed and the specific board maker&apos;s card all change real performance. Desktop figures here use the boost clock.</li>
            </ul>
            <p>
              For a PC-side check that uses real requirements, try{" "}
              <Link href="/can-my-gpu-run/">Can my GPU run it?</Link>, which compares your card with the graphics cards
              publishers list for each game. The{" "}<Link href="/gpu-detector/">GPU detector</Link>{" "}shows what your browser
              reports, and the{" "}<Link href="/check-my-pc-performance/">performance test</Link>{" "}measures it.
            </p>

            <h2 id="faq">Frequently asked questions</h2>
            <div className="not-prose space-y-2">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-lg border border-line bg-surface px-4 py-3">
                  <summary className="cursor-pointer list-none font-medium [&::-webkit-details-marker]:hidden">
                    <span className="mr-2 inline-block text-accent transition-transform group-open:rotate-90">›</span>
                    {f.q}
                  </summary>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>

            <h2>Sources</h2>
            <p>
              Figures on this page come from the sources below, read on {fmtConsoleDate("2026-12-06")}. The maker&apos;s
              own pages take priority. Anything taken from Wikipedia (CC BY-SA 4.0) is labelled in the spec sheet, and
              figures we couldn&apos;t confirm are left out and marked. Desktop card figures come from our{" "}
              <Link href="/gpu/">GPU database</Link>. Spot an error? <Link href="/contact/">Tell us</Link>.
            </p>
            <ul>
              {c.sources.map((s) => (
                <li key={s.url}><a href={s.url} rel="noopener">{s.label}</a></li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
          <div>
            <p className="mb-2 text-xs font-medium text-muted">Compare with other consoles</p>
            <ul className="space-y-2.5 text-sm">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link className="font-medium hover:text-accent" href={consolePath(o)}>{o.name}</Link>
                  <span className="block font-mono text-xs text-muted">{tflopsLabel(o) ?? "No confirmed GPU figure"} · {memoryLabel(o)}</span>
                </li>
              ))}
            </ul>
          </div>
          {eq.status !== "none" && (
            <div>
              <p className="mb-2 text-xs font-medium text-muted">{hasEq ? "Closest desktop cards on paper" : "Nearest desktop card"}</p>
              <ul className="space-y-1.5 text-sm">
                {eq.cards.map((p) => (
                  <li key={p.gpu.slug} className="flex justify-between gap-3">
                    <Link className="hover:text-accent" href={`/gpu/${p.gpu.slug}/`}>{p.gpu.name}</Link>
                    <span className="font-mono text-muted">{gpuTflops(p.gpu)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link href="/consoles/" className="inline-block text-sm text-accent underline">All consoles</Link>
        </aside>
      </div>
    </div>
  );
}
