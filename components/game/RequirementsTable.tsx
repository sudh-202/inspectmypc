import { Info } from "lucide-react";
import Icon from "@/components/Icon";
import type { ReqTier } from "@/lib/gpuData";

/*
 * Minimum vs recommended as one comparison table. Built from the Steam requirement lines ("Label: value").
 * Desktop: three columns (spec, minimum, recommended). Mobile: the spec name becomes a full-width row label with the
 * two values side by side underneath, so nothing overflows at 375px. Long "Additional Notes" go in a <details>.
 */

const CORE = ["OS", "Processor", "Memory", "Graphics", "DirectX", "Storage"];
const ICONS: Record<string, string> = {
  OS: "monitor", Processor: "cpu", Memory: "memory-stick", Graphics: "gamepad", DirectX: "layers", Storage: "hard-drive",
  Network: "wifi", "Sound Card": "volume", "VR Support": "box",
};

export interface ParsedTier { rows: Record<string, string>; order: string[]; notes: string | null; plain: string[] }

export function parseTier(t: ReqTier | null): ParsedTier {
  const out: ParsedTier = { rows: {}, order: [], notes: null, plain: [] };
  for (const line of t?.text ?? []) {
    const m = line.match(/^([^:]{2,30}):\s*(.*)$/);
    if (!m) { out.plain.push(line); continue; }
    let k = m[1].replace(/\s*\*+$/, "").trim();
    if (k === "Hard Drive") k = "Storage";
    if (k === "Additional Notes") { out.notes = out.notes ? `${out.notes} ${m[2]}` : m[2]; continue; }
    if (out.rows[k]) out.rows[k] += `; ${m[2]}`;
    else { out.rows[k] = m[2]; out.order.push(k); }
  }
  return out;
}

export default function RequirementsTable({ minimum, recommended }: { minimum: ReqTier; recommended: ReqTier | null }) {
  const min = parseTier(minimum);
  const rec = recommended ? parseTier(recommended) : null;
  const keys = [
    ...CORE.filter((k) => min.rows[k] || rec?.rows[k]),
    ...[...min.order, ...(rec?.order ?? [])].filter((k, i, a) => !CORE.includes(k) && a.indexOf(k) === i),
  ];
  const plain = [...min.plain, ...(rec?.plain ?? [])].filter((l, i, a) => a.indexOf(l) === i);
  const sameNotes = rec && rec.notes === min.notes;
  const rowGrid = rec
    ? "grid grid-cols-2 sm:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)]"
    : "grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[10rem_minmax(0,1fr)]";

  return (
    <div className="min-w-0">
      {plain.length > 0 && (
        <p className="mb-3 flex items-start gap-2 text-sm text-muted">
          <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
          <span className="min-w-0 break-words">{plain.join(" ")}</span>
        </p>
      )}
      <div role="table" aria-label="Minimum and recommended system requirements" className="overflow-hidden rounded-2xl border border-line">
        <div role="row" className={`${rowGrid} bg-surface-2`}>
          <div role="columnheader" className="hidden px-4 py-3 text-sm text-muted sm:block">Spec</div>
          <div role="columnheader" className="px-4 py-3 font-display font-bold">Minimum</div>
          {rec && <div role="columnheader" className="border-l border-line px-4 py-3 font-display font-bold sm:border-l-0">Recommended</div>}
        </div>
        {keys.map((k) => (
          <div role="row" key={k} className={`${rowGrid} border-t border-line`}>
            <div role="rowheader" className={`flex items-center gap-2 px-4 pt-3 text-sm font-semibold text-muted sm:py-3 ${rec ? "col-span-2 sm:col-span-1" : ""}`}>
              <Icon name={ICONS[k] ?? "box"} className="size-4 shrink-0 text-accent" />
              {k}
            </div>
            <div role="cell" className={`min-w-0 break-words px-4 pt-1 pb-3 text-sm sm:py-3 ${k === "Graphics" ? "font-semibold" : ""}`}>
              {min.rows[k] ?? <span className="text-muted">Not listed</span>}
            </div>
            {rec && (
              <div role="cell" className={`min-w-0 break-words border-l border-line px-4 pt-1 pb-3 text-sm sm:border-l-0 sm:py-3 ${k === "Graphics" ? "font-semibold" : ""}`}>
                {rec.rows[k] ?? <span className="text-muted">Not listed</span>}
              </div>
            )}
          </div>
        ))}
      </div>
      {!rec && <p className="mt-3 text-sm text-muted">The publisher lists no recommended specs.</p>}
      {(min.notes || rec?.notes) && (
        <details className="group mt-3 rounded-2xl bg-surface-2 px-4 py-3">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
            Additional notes from the publisher
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-surface text-accent transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <div className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            {sameNotes ? (
              <p className="break-words">{min.notes}</p>
            ) : (
              <>
                {min.notes && <p className="break-words"><span className="font-semibold text-ink">Minimum:</span> {min.notes}</p>}
                {rec?.notes && <p className="break-words"><span className="font-semibold text-ink">Recommended:</span> {rec.notes}</p>}
              </>
            )}
          </div>
        </details>
      )}
    </div>
  );
}
