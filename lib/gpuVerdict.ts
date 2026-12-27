/** The "does this card meet the requirement" rule, shared by the game pages and scripts/check-games.mjs. */

export interface RefGpu { slug: string; name: string; vendor: string; perf: number; memoryGB: number | null }
export interface TierRefs { needsRt: boolean; unsupported: string[]; rtxOnly: boolean; label: string; refs: RefGpu[]; ramGB: number | null; vramGB: number | null }
export type Verdict = "meets" | "borderline" | "below" | "unknown";
export interface TierVerdict {
  verdict: Verdict;
  ref: RefGpu | null;
  /** Compared with another brand's card because none of the same brand is in our data. */
  cross: boolean;
  ratio: number | null;
  vramShort: boolean;
  vramNeed: number | null;
  /** Settled by the recommended requirement: a card that meets that one meets the minimum too. */
  viaRecommended?: boolean;
  /** The game requires ray tracing hardware and the card has none. */
  noRt?: boolean;
  /** The publisher does not support this card family. */
  noFamily?: boolean;
}

const RANK: Record<Verdict, number> = { unknown: -1, below: 0, borderline: 1, meets: 2 };

function judge(card: { vendor: string; perf: number; rt: boolean; architecture: string | null; memoryGB: number | null }, tier: TierRefs): TierVerdict {
  if (tier.needsRt && !card.rt) return { verdict: "below", ref: null, cross: false, ratio: null, vramShort: false, vramNeed: null, noRt: true };
  if (tier.unsupported.includes(card.architecture ?? "") || (tier.rtxOnly && !card.rt)) return { verdict: "below", ref: null, cross: false, ratio: null, vramShort: false, vramNeed: null, noFamily: true };
  if (!tier.refs.length) return { verdict: "unknown", ref: null, cross: false, ratio: null, vramShort: false, vramNeed: null };
  const same = tier.refs.filter((r) => r.vendor === card.vendor);
  const pool = same.length ? same : tier.refs;
  const ref = pool.reduce((a, b) => (a.perf <= b.perf ? a : b));
  const ratio = card.perf / ref.perf;
  const vramNeed = tier.vramGB ?? ref.memoryGB;
  const vramShort = vramNeed != null && card.memoryGB != null && card.memoryGB < vramNeed;
  let verdict: Verdict = ratio >= 1 ? "meets" : ratio >= 0.9 ? "borderline" : "below";
  if (vramShort && verdict === "meets") verdict = "borderline";
  return { verdict, ref, cross: !same.length, ratio, vramShort, vramNeed };
}

export function judgeGame(card: { vendor: string; perf: number; rt: boolean; architecture: string | null; memoryGB: number | null }, tiers: { min: TierRefs | null; rec: TierRefs | null }) {
  let min = tiers.min && judge(card, tiers.min);
  const rec = tiers.rec && judge(card, tiers.rec);
  // Only a same-brand recommended result is solid enough to overrule the minimum.
  if (min && rec && !(rec.cross && !min.cross) && RANK[rec.verdict] > RANK[min.verdict]) min = { ...min, verdict: rec.verdict, viaRecommended: true };
  return { min, rec: rec && min && RANK[rec.verdict] > RANK[min.verdict] ? { ...rec, verdict: min.verdict } : rec };
}
