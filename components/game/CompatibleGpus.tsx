import Link from "@/components/Link";
import { ChevronDown } from "lucide-react";
import { gpusMeeting, VENDOR_ORDER, type ReqTier } from "@/lib/gpuData";

/*
 * Graphics cards that meet one requirement tier, summarised per brand: the starting card, a count, the first few
 * cards as chips and the rest behind a native <details> (still in the HTML, so every card link stays crawlable).
 */

const PREVIEW = 6;

function Chip({ slug, name }: { slug: string; name: string }) {
  return (
    <li className="min-w-0">
      <Link
        className="inline-block max-w-full break-words rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-medium transition-colors hover:border-accent hover:text-accent"
        href={`/gpu/${slug}/`}
      >
        {name}
      </Link>
    </li>
  );
}

export default function CompatibleGpus({ tier, label, compact = false }: { tier: ReqTier | null; label: string; compact?: boolean }) {
  const groups = gpusMeeting(tier);
  const vendors = Object.keys(groups).sort((a, b) => {
    const ia = VENDOR_ORDER.indexOf(a), ib = VENDOR_ORDER.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  if (!vendors.length) return null;
  const total = vendors.reduce((n, v) => n + groups[v].gpus.length, 0);
  return (
    <div className="min-w-0 rounded-3xl border border-line bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="text-lg leading-snug">Graphics cards that meet the {label.toLowerCase()} requirement</h3>
        <span className="font-mono text-xs text-muted">{total} cards</span>
      </div>
      <div className="mt-4 space-y-3">
        {vendors.map((v) => {
          const { reference, gpus } = groups[v];
          const first = gpus.slice(0, compact ? 4 : PREVIEW);
          const rest = compact ? [] : gpus.slice(PREVIEW);
          return (
            <div key={v} className="min-w-0 rounded-2xl bg-surface-2 p-4">
              <p className="text-sm">
                <span className="font-display font-bold">{v}</span>
                <span className="text-muted">
                  {" "}from{" "}
                  <Link className="text-ink underline decoration-line underline-offset-4 hover:text-accent" href={`/gpu/${reference.slug}/`}>{reference.name}</Link>
                  {`, ${gpus.length} ${gpus.length === 1 ? "card" : "cards"}`}{compact && gpus.length > 4 ? <>{" "}(<Link className="underline underline-offset-4" href="/gpu/">all in the GPU database</Link>)</> : null}
                </span>
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {first.map((x) => <Chip key={x.slug} slug={x.slug} name={x.name} />)}
              </ul>
              {rest.length > 0 && (
                <details className="group/more mt-2">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-lg py-1 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
                    <span className="group-open/more:hidden">Show all {gpus.length}</span>
                    <span className="hidden group-open/more:inline">Show fewer</span>
                    <ChevronDown className="size-4 transition-transform group-open/more:rotate-180" aria-hidden="true" />
                  </summary>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {rest.map((x) => <Chip key={x.slug} slug={x.slug} name={x.name} />)}
                  </ul>
                </details>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
