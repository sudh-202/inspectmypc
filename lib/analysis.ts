import factsRaw from "@/data/game-facts.json";
import { GAMES, GPUS, gpusMeeting, resolvedReqGpus, gamesForGpu, similarGpus, tflops, launchYear, type Game, type Gpu, type ReqTier } from "@/lib/gpuData";
import { CPUS, CPU_PAIRS, blenderCpu, blenderGpu, blenderPair, gpuPairs, ghz, type Cpu } from "@/lib/cpuData";
import { CONSOLES } from "@/lib/consoleData";
import { isIndexable } from "@/lib/indexTier";

/**
 * Page-specific analysis text for the indexable game, CPU and GPU pages. Every sentence is computed from our own
 * data files (requirements, spec tables, Blender Open Data medians, console specs) and a small set of Steam facts;
 * nothing is invented and no performance number appears that the data does not contain.
 */

export type Rich = (string | { t: string; href: string })[];
export interface Block { heading: string; paras: Rich[] }
export interface Analysis { blocks: Block[]; faqs: { q: string; a: string }[] }

const fmt = (n: number, d = 0) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: 0 });
const pctMore = (a: number, b: number) => Math.round((a / b - 1) * 100);
const ratio = (a: number, b: number) => (a / b).toFixed(a / b >= 10 ? 0 : 1) + "×";
const plain = (r: Rich) => r.map((x) => (typeof x === "string" ? x : x.t)).join("");
const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : xs.length === 2 ? xs.join(" and ") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const rotate = <T,>(xs: T[], key: string) => (xs.length ? [...xs.slice(hash(key) % xs.length), ...xs.slice(0, hash(key) % xs.length)] : xs);
const gpuLink = (g: Gpu, label = g.name): Rich[number] => ({ t: label, href: `/gpu/${g.slug}/` });
const cpuLink = (c: Cpu): Rich[number] => ({ t: c.name, href: `/cpu/${c.slug}/` });
const ord = (n: number) => `${n}${[11, 12, 13].includes(n % 100) ? "th" : ({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[n % 10] ?? "th"}`;
const an = (w: string) => (/^[aeiou]/i.test(w) ? "an" : "a");
const signed = (n: number, unit = "") => `${n > 0 ? "+" : n < 0 ? "−" : "±"}${fmt(Math.abs(n), 1)}${unit}`;

// ------------------------------------------------------------------ games

interface Facts {
  genres: string[]; dev: string[]; pub: string[]; released: string | null; free: boolean; priceUsd: number | null;
  platforms: string[]; single: boolean; multi: boolean; coop: boolean; controller: string | null; langs: number | null; achievements: number | null;
}
const FACTS = factsRaw as unknown as Record<string, Facts>;

/** Steam requirement lines ("Label: value") as a label -> value map. */
function parseTier(t: ReqTier | null) {
  const rows: Record<string, string> = {};
  for (const line of t?.text ?? []) {
    const m = line.match(/^([^:]{2,30}):\s*(.*)$/);
    if (!m) continue;
    let k = m[1].replace(/\s*\*+$/, "").trim();
    if (k === "Hard Drive") k = "Storage";
    if (k === "Additional Notes") continue;
    rows[k] = rows[k] ? `${rows[k]}; ${m[2]}` : m[2];
  }
  return { rows };
}

function sizeGB(line?: string) {
  const m = line?.match(/(\d+(?:[.,]\d+)?)\s*(TB|GB|MB)/i);
  if (!m) return null;
  const v = parseFloat(m[1].replace(",", "."));
  return m[2].toUpperCase() === "TB" ? v * 1024 : m[2].toUpperCase() === "MB" ? v / 1024 : v;
}

function weakestPerVendor(t: ReqTier | null) {
  const m = new Map<string, Gpu>();
  for (const r of resolvedReqGpus(t)) {
    const cur = m.get(r.gpu.vendor);
    if (!cur || (cur.fp32Gflops ?? 0) > (r.gpu.fp32Gflops ?? 0)) m.set(r.gpu.vendor, r.gpu);
  }
  return m;
}

function vendorRank(g: Gpu) {
  const same = GPUS.filter((x) => x.vendor === g.vendor && x.fp32Gflops).sort((a, b) => b.fp32Gflops! - a.fp32Gflops!);
  return { rank: same.findIndex((x) => x.slug === g.slug) + 1, of: same.length };
}

export function gameAnalysis(g: Game): Analysis {
  const f = FACTS[g.slug];
  const min = g.minimum, rec = g.recommended;
  const pm = parseTier(min), pr = rec ? parseTier(rec) : null;
  const blocks: Block[] = [];
  const faqs: { q: string; a: string }[] = [];

  // About
  if (f) {
    const bits: Rich = [];
    const genreTxt = list(f.genres.filter((x) => !/free to play|early access/i.test(x)).map((x) => (/^[A-Z]{2,}$/.test(x) ? x : x.toLowerCase())));
    const who = f.dev.length ? `${g.name} is ${genreTxt ? `${/^[aeiou]/i.test(genreTxt) ? "an" : "a"} ${genreTxt} game` : "a game"} developed by ${list(f.dev)}${f.pub.length && f.pub.join() !== f.dev.join() ? ` and published by ${list(f.pub)}` : ""}${f.released ? `, released on ${f.released}` : ""}.` : "";
    bits.push(who);
    const modes = [f.single ? "single-player" : null, f.coop ? "co-op" : f.multi ? "multiplayer" : null].filter(Boolean) as string[];
    const extras = [
      modes.length ? `It supports ${list(modes)} play` : null,
      f.platforms.length ? `is available for ${list(f.platforms.map((p) => ({ windows: "Windows", mac: "macOS", linux: "Linux" })[p] ?? p))}` : null,
      f.langs ? `has ${f.langs} interface languages on Steam` : null,
      f.controller ? `lists ${f.controller} controller support` : null,
    ].filter(Boolean) as string[];
    if (extras.length) bits.push(" " + extras[0] + (extras.length > 1 ? ", " + list(extras.slice(1)) : "") + ".");
    const price = f.free ? "It is free to play." : f.priceUsd ? `The Steam list price in our data is $${fmt(f.priceUsd, 2)}.` : "";
    if (price) bits.push(" " + price);
    if (f.achievements) bits.push(` Steam shows ${f.achievements} achievements.`);
    blocks.push({ heading: `About ${g.name}`, paras: [bits.filter(Boolean)] });
  }

  // Requirements in numbers
  const paras: Rich[] = [];
  const ramLine = min.ramGB ? (rec?.ramGB && rec.ramGB !== min.ramGB ? `${g.name} asks for ${min.ramGB} GB of system memory at the minimum and ${rec.ramGB} GB recommended, a ${rec.ramGB > min.ramGB ? `${pctMore(rec.ramGB, min.ramGB)}% step up` : "lower figure than the minimum, which suggests the publisher's numbers are not strictly cumulative"}.` : `${g.name} lists ${min.ramGB} GB of system memory${rec ? " for both the minimum and recommended tiers" : ""}.`) : null;
  const sMin = sizeGB(pm.rows.Storage), sRec = sizeGB(pr?.rows.Storage);
  const ssd = /SSD/i.test([...min.text, ...(rec?.text ?? [])].join(" "));
  const storageLine = sMin ? `It needs ${fmt(sMin, 1)} GB of free disk space${sRec && Math.abs(sRec - sMin) > 0.5 ? ` at the minimum and ${fmt(sRec, 1)} GB for the recommended setup` : ""}${ssd ? ", and the requirements mention an SSD" : ", and the requirements do not mention an SSD"}.` : null;
  const os = pm.rows.OS ? `The operating system line reads "${pm.rows.OS.replace(/\s+/g, " ").slice(0, 90)}"${pm.rows.DirectX ? ` and DirectX is listed as ${pm.rows.DirectX.replace(/^DirectX\s*/i, "").replace(/\s+/g, " ").slice(0, 40)}` : ""}.` : null;
  const memTxt = [ramLine, storageLine, os].filter(Boolean).join(" ");
  if (memTxt) paras.push([memTxt]);

  const vMin = weakestPerVendor(min), vRec = weakestPerVendor(rec);
  const gapBits: string[] = [];
  for (const [vendor, a] of vMin) {
    const b = vRec.get(vendor);
    if (b && a.fp32Gflops && b.fp32Gflops && a.slug !== b.slug) {
      gapBits.push(`on ${vendor}'s side the step from the ${a.name} (${tflops(a)} TFLOPS${a.memoryGB ? `, ${a.memoryGB} GB` : ""}) to the ${b.name} (${tflops(b)} TFLOPS${b.memoryGB ? `, ${b.memoryGB} GB` : ""}) is ${ratio(b.fp32Gflops, a.fp32Gflops)} the peak FP32 compute`);
    }
  }
  if (gapBits.length) paras.push([`Between minimum and recommended, ${list(gapBits)}. Peak FP32 is a rough yardstick: it ignores drivers, memory bandwidth and the game's own engine.`]);
  if (paras.length) blocks.push({ heading: `${g.name} requirements in numbers`, paras });

  // Processor and graphics lines as published, and how many card names we can place
  const lines: Rich[] = [];
  const clip = (v?: string) => (v ? v.replace(/\s+/g, " ").slice(0, 110) : null);
  const cpuMin = clip(pm.rows.Processor), cpuRec = clip(pr?.rows.Processor);
  if (cpuMin) lines.push([`The processor line reads "${cpuMin}" for the minimum${cpuRec && cpuRec !== cpuMin ? ` and "${cpuRec}" for the recommended tier` : ""}. Browsers cannot read a CPU model, so this one has to be checked by hand.`]);
  const listed = [...min.gpus, ...(rec?.gpus ?? [])];
  const placed = listed.filter((x) => x.gpuSlug && GPUS.some((y) => y.slug === x.gpuSlug && y.fp32Gflops));
  if (listed.length) {
    const weakest = GPUS.filter((x) => x.fp32Gflops).sort((a, b) => a.fp32Gflops! - b.fp32Gflops!)[0];
    lines.push([`Of the ${listed.length} graphics card name${listed.length === 1 ? "" : "s"} Steam lists for ${g.name}, ${placed.length === 0 ? "none" : `${placed.length}`} match${placed.length === 1 ? "es" : ""} a card in our database with a published compute figure.${placed.length === listed.length ? "" : ` ${placed.length ? "The rest" : "They"} are older, rarer or not covered by our source, and the weakest card we do list is the ${weakest.name} (${tflops(weakest)} TFLOPS), so for those the counts below cannot be given.`}`]);
  }
  if (lines.length) blocks.push({ heading: `${g.name}: the processor and graphics lines`, paras: lines });

  // Where the listed cards sit
  const sit: Rich[] = [];
  const shown = new Map<string, Gpu>();
  for (const m of [vMin, vRec]) for (const gpu of m.values()) shown.set(gpu.slug, gpu);
  const sitBits: Rich = [];
  [...shown.values()].slice(0, 4).forEach((gpu, i) => {
    const { rank, of } = vendorRank(gpu);
    if (i) sitBits.push(" ");
    sitBits.push("The ", gpuLink(gpu), ` is ranked ${rank} of ${of} ${gpu.vendor} cards in our database by peak FP32${launchYear(gpu) ? ` and launched in ${launchYear(gpu)}` : ""}.`);
  });
  if (sitBits.length) sit.push(sitBits);
  const meetMin = gpusMeeting(min), meetRec = gpusMeeting(rec);
  const counts = (m: ReturnType<typeof gpusMeeting>) => Object.entries(m).map(([v, x]) => `${x.gpus.length} ${v}`);
  if (Object.keys(meetMin).length)
    sit.push([`In our database, ${list(counts(meetMin))} card${Object.values(meetMin).reduce((n, x) => n + x.gpus.length, 0) === 1 ? "" : "s"} reach the listed minimum${Object.keys(meetRec).length ? `, and ${list(counts(meetRec))} reach the recommended tier` : ""}. Each count only compares a card with a listed card from the same brand.`]);
  if (sit.length) blocks.push({ heading: `Where the listed graphics cards sit`, paras: sit });

  // Integrated / laptop / consoles
  const dev: Rich[] = [];
  const refs = [...resolvedReqGpus(min)];
  const minFlops = refs.length ? Math.min(...refs.map((r) => r.gpu.fp32Gflops!)) : null;
  const deck = CONSOLES.find((c) => c.slug === "steam-deck");
  let igpuVerdict: string | null = null;
  if (minFlops && deck?.gpu.tflops) {
    const r = minFlops / (deck.gpu.tflops * 1000);
    const weakest = refs.find((x) => x.gpu.fp32Gflops === minFlops)!.gpu;
    igpuVerdict = r >= 3
      ? `The weakest minimum card, the ${weakest.name}, has ${ratio(minFlops, deck.gpu.tflops * 1000)} the peak FP32 of the Steam Deck's integrated RDNA 2 graphics (${deck.gpu.tflops} TFLOPS), so ordinary integrated graphics are unlikely to meet the minimum.`
      : r >= 1
        ? `The weakest minimum card, the ${weakest.name} (${tflops(weakest)} TFLOPS), is only ${ratio(minFlops, deck.gpu.tflops * 1000)} the Steam Deck's integrated RDNA 2 graphics (${deck.gpu.tflops} TFLOPS), so only the strongest recent integrated chips are close and settings will need to be low.`
        : `The weakest minimum card, the ${weakest.name} (${tflops(weakest)} TFLOPS), has less peak FP32 than the Steam Deck's integrated RDNA 2 graphics (${deck.gpu.tflops} TFLOPS), so modern integrated graphics are within reach of the minimum at low settings.`;
    dev.push([igpuVerdict]);
  }
  const tdpRef = refs.find((x) => x.gpu.tdpW);
  if (tdpRef) dev.push([`Laptop versions of a card usually run at lower power than the desktop board: the ${tdpRef.gpu.name} is rated ${tdpRef.gpu.tdpW} W, so a laptop that only just matches the listed card name may need lower settings than the table suggests.`]);
  const tierName = rec ? "recommended" : "minimum";
  const refTier = rec ? vRec : vMin;
  const consoleBits: string[] = [];
  const con = CONSOLES.filter((c) => c.gpu.tflops && refTier.has(c.gpu.vendor) && c.group === "current" && c.slug !== "steam-deck");
  for (const c of con.slice(0, 2)) {
    const ref = refTier.get(c.gpu.vendor)!;
    if (!ref.fp32Gflops) continue;
    const r = (c.gpu.tflops! * 1000) / ref.fp32Gflops;
    consoleBits.push(`The ${c.shortName} (${c.gpu.tflops} TFLOPS, ${c.memory.sizeGB} GB shared memory) has ${ratio(c.gpu.tflops! * 1000, ref.fp32Gflops)} the peak FP32 of the ${tierName} ${ref.name} (${tflops(ref)} TFLOPS), ${r > 1.1 ? "so on raw numbers it sits above that tier" : r < 0.9 ? "so on raw numbers it sits below that tier" : "so on raw numbers it is about level with that tier"}`);
  }
  if (consoleBits.length) dev.push([`Against our console data: ${consoleBits.join(". ")}.`]);
  if (dev.length) blocks.push({ heading: `Integrated graphics, laptops and consoles`, paras: dev });

  // FAQs
  const names = (t: ReqTier | null) => (t ? t.gpus.map((x) => x.name).join(" or ") : "");
  faqs.push({
    q: `Which graphics cards can run ${g.name}?`,
    a: `Steam lists ${names(min) || "no specific card"} as the minimum${rec ? ` and ${names(rec)} as recommended` : ""}. ${Object.keys(meetMin).length ? `In our database ${list(counts(meetMin))} card${Object.values(meetMin).reduce((n, x) => n + x.gpus.length, 0) === 1 ? "" : "s"} reach the minimum${Object.keys(meetRec).length ? ` and ${list(counts(meetRec))} the recommended tier` : ""}.` : "Our database does not have a matching card to count."}`,
  });
  faqs.push({
    q: `How much RAM and disk space does ${g.name} need?`,
    a: `${min.ramGB ? `${min.ramGB} GB of RAM at the minimum${rec?.ramGB ? ` and ${rec.ramGB} GB recommended` : ""}` : "Steam does not list a RAM figure"}${sMin ? `, with ${fmt(sMin, 1)} GB of free storage${sRec && Math.abs(sRec - sMin) > 0.5 ? ` (${fmt(sRec, 1)} GB recommended)` : ""}` : ""}. ${ssd ? "The listed requirements mention an SSD." : "The listed requirements do not mention an SSD."}`,
  });
  if (igpuVerdict) faqs.push({ q: `Can ${g.name} run on integrated graphics or a laptop?`, a: `${igpuVerdict}${tdpRef ? ` Laptop cards also tend to run below the ${tdpRef.gpu.tdpW} W of the desktop ${tdpRef.gpu.name}.` : ""}` });
  if (gapBits.length) faqs.push({ q: `How big is the jump from minimum to recommended in ${g.name}?`, a: `${gapBits[0][0].toUpperCase() + gapBits[0].slice(1)}.${min.ramGB && rec?.ramGB && rec.ramGB !== min.ramGB ? ` System memory goes from ${min.ramGB} GB to ${rec.ramGB} GB.` : ""}` });
  if (consoleBits.length) faqs.push({ q: `Is ${g.name} better on PC or console?`, a: `On raw compute alone: ${consoleBits[0]}. That is only peak FP32; console versions are tuned separately and may not match the PC settings.` });
  else if (f) faqs.push({ q: `Which platforms and languages does ${g.name} support?`, a: `Steam lists ${f.platforms.length ? list(f.platforms.map((p) => ({ windows: "Windows", mac: "macOS", linux: "Linux" })[p] ?? p)) : "no platform data"}${f.langs ? ` and ${f.langs} interface languages` : ""}${f.free ? "; it is free to play" : f.priceUsd ? `; the list price in our data is $${fmt(f.priceUsd, 2)}` : ""}.` });
  return { blocks, faqs: faqs.slice(0, 5) };
}

// ------------------------------------------------------------------ GPUs

/** What card `g` has compared with `g2`, as a phrase. */
function gpuPer(g: Gpu, g2: Gpu) {
  const bits: string[] = [];
  if (g.fp32Gflops && g2.fp32Gflops) {
    const p = pctMore(g.fp32Gflops, g2.fp32Gflops);
    bits.push(p === 0 ? "about the same peak FP32" : `${Math.abs(p)}% ${p > 0 ? "more" : "less"} peak FP32`);
  }
  if (g.memoryGB && g2.memoryGB) bits.push(g.memoryGB === g2.memoryGB ? `the same ${g.memoryGB} GB of memory` : `${g.memoryGB} GB of memory against ${g2.memoryGB} GB`);
  if (g.tdpW && g2.tdpW) bits.push(g.tdpW === g2.tdpW ? `the same ${g.tdpW} W board power` : `${g.tdpW} W board power against ${g2.tdpW} W`);
  return list(bits);
}

export function gpuAnalysis(g: Gpu): Analysis {
  const blocks: Block[] = [];
  const faqs: { q: string; a: string }[] = [];
  const withF = GPUS.filter((x) => x.fp32Gflops);
  const stack = withF.filter((x) => x.vendor === g.vendor && (g.architecture ? x.architecture === g.architecture : launchYear(x) === launchYear(g))).sort((a, b) => b.fp32Gflops! - a.fp32Gflops!);
  const i = stack.findIndex((x) => x.slug === g.slug);
  const slower = i >= 0 ? stack[i + 1] : undefined;
  const faster = i > 0 ? stack[i - 1] : undefined;
  const { rank, of } = vendorRank(g);

  // Position in the stack
  const pos: Rich[] = [];
  if (g.fp32Gflops) {
    const lead: Rich = [`The ${g.name} ranks ${rank} of ${of} ${g.vendor} cards in our database by peak FP32 compute (${fmt(g.fp32Gflops)} GFLOPS).`];
    if (i >= 0 && stack.length > 1) lead.push(` Inside the ${g.architecture ?? launchYear(g) + " "} ${g.architecture ? "generation" : "lineup"} it is number ${i + 1} of ${stack.length}.`);
    pos.push(lead);
    const nb: Rich = [];
    if (faster) nb.push("The next faster card is the ", gpuLink(faster), `, with ${gpuPer(faster, g)} than the ${g.name}. `);
    if (slower) nb.push("The next slower card is the ", gpuLink(slower), `, with ${gpuPer(slower, g)} than the ${g.name}.`);
    if (nb.length) pos.push(nb);
  }
  if (pos.length) blocks.push({ heading: `Where the ${g.name} sits`, paras: pos });

  // Efficiency and price
  const eff: Rich[] = [];
  const perW = g.fp32Gflops && g.tdpW ? g.fp32Gflops / g.tdpW : null;
  let perWRank: { rank: number; of: number } | null = null;
  if (perW) {
    const all = withF.filter((x) => x.tdpW).map((x) => ({ s: x.slug, v: x.fp32Gflops! / x.tdpW! })).sort((a, b) => b.v - a.v);
    perWRank = { rank: all.findIndex((x) => x.s === g.slug) + 1, of: all.length };
    const nbW = (faster ?? slower)?.tdpW && (faster ?? slower)?.fp32Gflops ? (faster ?? slower)!.fp32Gflops! / (faster ?? slower)!.tdpW! : null;
    eff.push([`At ${g.tdpW} W the ${g.name} delivers ${fmt(perW, 1)} GFLOPS of peak FP32 per watt of board power, which ranks ${perWRank.rank} of ${perWRank.of} cards with a listed power figure${nbW ? `; the neighbouring ${(faster ?? slower)!.name} manages ${fmt(nbW, 1)}` : ""}.`]);
  }
  if (g.msrpUsd && g.fp32Gflops) eff.push([`The launch price was $${fmt(g.msrpUsd)}, or ${fmt(g.fp32Gflops / g.msrpUsd, 1)} GFLOPS of peak FP32 per launch dollar. Launch prices are not today's street prices.`]);
  const bs = blenderGpu(g.slug);
  if (bs) {
    const all = GPUS.map((x) => blenderGpu(x.slug, bs.version)).filter((x): x is NonNullable<typeof x> => !!x);
    const below = all.filter((x) => x.median < bs.median).length;
    eff.push([`In Blender Open Data (Blender ${bs.version}${bs.backend ? `, ${bs.backend}` : ""}) its median score is ${fmt(bs.median, 1)} from ${bs.n} run${bs.n === 1 ? "" : "s"}, ahead of ${below} of the ${all.length} graphics cards in our data that have a score for that version. That measures rendering, not gaming.`]);
  }
  if (eff.length) blocks.push({ heading: `Efficiency, price and rendering`, paras: eff });

  // Games
  const rows = gamesForGpu(g).filter((x) => isIndexable("game", x.game.slug));
  const gm: Rich[] = [];
  const meetsRec = rows.filter((x) => x.rec);
  const metMinOnly = rows.filter((x) => x.min && x.rec === false);
  const below = rows.filter((x) => !x.min);
  let gameFaq: string | null = null;
  if (rows.length) {
    const link = (xs: typeof rows, n: number): Rich => { const pick = rotate(xs, g.slug).slice(0, n); return pick.flatMap((x, k) => [k ? (k === pick.length - 1 ? " and " : ", ") : "", { t: x.game.name, href: `/can-my-gpu-run/${x.game.slug}/` }]); };
    const p1: Rich = [`Among the ${rows.length} games in our curated library whose publishers list ${an(g.vendor)} ${g.vendor} card, the ${g.name} meets the minimum GPU of ${rows.length - below.length} and the recommended GPU of ${meetsRec.length}.`];
    if (meetsRec.length) p1.push(" Games where it clears the recommended card include ", ...link(meetsRec, 5), ".");
    gm.push(p1);
    if (metMinOnly.length) gm.push(["It clears the minimum but not the recommended card in ", ...link(metMinOnly, 4), metMinOnly.length > 4 ? ` and ${metMinOnly.length - 4} more.` : "."]);
    if (below.length) gm.push([`${below.length} game${below.length === 1 ? "" : "s"} list a minimum card it falls short of on compute or memory, for example `, ...link(below, 3), ". Each check compares only with a card from the same brand, and ignores CPU, RAM and storage."]);
    gameFaq = `Among ${rows.length} curated games with a listed ${g.vendor} card, the ${g.name} meets ${rows.length - below.length} minimum and ${meetsRec.length} recommended GPU requirements.${below.length ? ` It falls short of the minimum card in ${below.length}.` : " It does not fall short of any minimum card."}`;
  }
  if (gm.length) blocks.push({ heading: `Which games list this card or a weaker one`, paras: gm });

  // Comparable cards
  const sim = similarGpus(g, 3);
  const pairHit = gpuPairs(GPUS).filter((p) => p.a === g.slug || p.b === g.slug).slice(0, 2);
  const cmp: Rich[] = [];
  if (sim.length) {
    const r: Rich = ["The closest cards by peak FP32 are "];
    sim.forEach((s, k) => r.push(k ? "; " : "", gpuLink(s, `${s.vendor} ${s.name}`), ` (${tflops(s)} TFLOPS${s.memoryGB ? `, ${s.memoryGB} GB` : ""}${s.tdpW ? `, ${s.tdpW} W` : ""})`));
    r.push(".");
    cmp.push(r);
  }
  if (pairHit.length) {
    const r: Rich = ["Head-to-head pages: "];
    pairHit.forEach((p, k) => {
      const other = GPUS.find((x) => x.slug === (p.a === g.slug ? p.b : p.a));
      if (other) r.push(k ? ", " : "", { t: `${g.name} vs ${other.name}`, href: `/compare/gpu/${p.slug}/` });
    });
    r.push(".");
    cmp.push(r);
  }
  if (cmp.length) blocks.push({ heading: `Comparable cards`, paras: cmp });

  // FAQs
  if (faster || slower) {
    const n = faster ?? slower!;
    faqs.push({ q: `How does the ${g.name} compare with the ${n.name}?`, a: `Compared with the ${n.name}, the ${g.name} has ${gpuPer(g, n)}. ${faster ? `The ${n.name} is the next faster card in the same ${g.architecture ?? "launch-year"} group.` : `The ${n.name} is the next slower card in the same ${g.architecture ?? "launch-year"} group.`}` });
  }
  if (gameFaq) faqs.push({ q: `How many games does the ${g.name} meet the requirements for?`, a: gameFaq });
  if (g.tdpW)
    faqs.push({ q: `How much power does the ${g.name} need?`, a: `Its board power is ${g.tdpW} W${perW && perWRank ? `, which gives ${fmt(perW, 1)} GFLOPS per watt and ranks ${perWRank.rank} of ${perWRank.of} cards for efficiency in our data` : ""}. Check the card maker's recommended power supply for the exact model.` });
  if (g.memoryGB) {
    const recRefs = new Map<string, Gpu>();
    for (const gm2 of GAMES) if (isIndexable("game", gm2.slug)) for (const r of resolvedReqGpus(gm2.recommended)) if (r.gpu.memoryGB) recRefs.set(r.gpu.slug, r.gpu);
    const arr = [...recRefs.values()];
    const ok = arr.filter((x) => x.memoryGB! <= g.memoryGB!).length;
    if (arr.length) faqs.push({ q: `Is ${g.memoryGB} GB of video memory enough on the ${g.name}?`, a: `${ok} of the ${arr.length} different cards that curated games list as recommended have ${g.memoryGB} GB of video memory or less, so the ${g.name} ${ok === arr.length ? "matches or exceeds the memory of every one of them" : `has at least as much memory as ${Math.round((ok / arr.length) * 100)}% of them`}.` });
  }
  const up = withF.filter((x) => x.vendor === g.vendor && g.fp32Gflops && x.fp32Gflops! >= g.fp32Gflops * 1.5 && (x.launch ?? "") > (g.launch ?? "")).sort((a, b) => a.fp32Gflops! - b.fp32Gflops!)[0];
  if (up && g.fp32Gflops) faqs.push({ q: `What is a sensible upgrade from the ${g.name}?`, a: `The nearest newer ${g.vendor} card in our database with at least 1.5× the peak FP32 is the ${up.name} (${tflops(up)} TFLOPS against ${tflops(g)}, ${up.memoryGB ?? "?"} GB against ${g.memoryGB ?? "?"} GB)${up.msrpUsd ? `, which launched at $${fmt(up.msrpUsd)}` : ""}.` });
  return { blocks, faqs: faqs.slice(0, 5) };
}

// ------------------------------------------------------------------ CPUs

function cpuDelta(c: Cpu, o: Cpu) {
  const bits: string[] = [];
  if (c.cores != null && o.cores != null) bits.push(c.cores === o.cores ? `the same ${c.cores} cores` : `${c.cores} cores against ${o.cores}`);
  if (c.threads != null && o.threads != null && c.threads !== o.threads) bits.push(`${c.threads} threads against ${o.threads}`);
  if (c.l3MB != null && o.l3MB != null) bits.push(c.l3MB === o.l3MB ? `the same ${c.l3MB} MB of L3 cache` : `${c.l3MB} MB of L3 cache against ${o.l3MB} MB`);
  if (c.maxGhz != null && o.maxGhz != null && c.maxGhz !== o.maxGhz) bits.push(`a ${ghz(c.maxGhz)} boost clock against ${ghz(o.maxGhz)}`);
  if (c.tdpW != null && o.tdpW != null) bits.push(c.tdpW === o.tdpW ? `the same ${c.tdpW} W rated power` : `${c.tdpW} W rated power against ${o.tdpW} W`);
  const bp = blenderPair("cpu", c.slug, o.slug);
  if (bp) {
    const p = pctMore(bp.a.median, bp.b.median);
    bits.push(`a Blender median of ${fmt(bp.a.median, 0)} against ${fmt(bp.b.median, 0)} (${p === 0 ? "level" : `${Math.abs(p)}% ${p > 0 ? "higher" : "lower"}`})`);
  }
  return list(bits);
}

export function cpuAnalysis(c: Cpu): Analysis {
  const blocks: Block[] = [];
  const faqs: { q: string; a: string }[] = [];
  const own = blenderCpu(c.slug);
  const kin = CPUS.filter((x) => x.slug !== c.slug && x.vendor === c.vendor && x.family === c.family && x.segment === c.segment && x.launch && c.launch);
  const dist = (x: Cpu) => Math.abs((x.cores ?? 0) - (c.cores ?? 0));
  const prev = kin.filter((x) => x.launch! < c.launch!).sort((a, b) => dist(a) - dist(b) || b.launch!.localeCompare(a.launch!))[0];
  const next = kin.filter((x) => x.launch! > c.launch!).sort((a, b) => dist(a) - dist(b) || a.launch!.localeCompare(b.launch!))[0];

  // Family
  const fam: Rich[] = [];
  const fl: Rich = [];
  if (prev) fl.push("The closest earlier ", c.family, " chip in our data is the ", cpuLink(prev), `. Compared with it, the ${c.name} has ${cpuDelta(c, prev)}. `);
  if (next) fl.push("The closest later one is the ", cpuLink(next), `, which has ${cpuDelta(next, c)} compared with the ${c.name}.`);
  if (fl.length) fam.push(fl);
  const gen = CPUS.filter((x) => x.vendor === c.vendor && x.generation === c.generation && x.segment === c.segment);
  const scored = gen.map((x) => ({ x, b: own ? blenderCpu(x.slug, own.version) : null })).filter((y) => y.b).sort((a, b) => b.b!.median - a.b!.median);
  if (own && scored.length > 1) {
    const r = scored.findIndex((y) => y.x.slug === c.slug) + 1;
    fam.push([`Within ${c.generation ?? c.family} ${c.segment === "soc" ? "system-on-chip" : c.segment} parts that have a Blender ${own.version} score, the ${c.name} ranks ${r} of ${scored.length}; the top one is the `, cpuLink(scored[0].x), ` at ${fmt(scored[0].b!.median, 0)}.`]);
  } else if (gen.length > 1) {
    const byCores = [...gen].sort((a, b) => (b.cores ?? 0) - (a.cores ?? 0) || (b.maxGhz ?? 0) - (a.maxGhz ?? 0));
    fam.push([`Among the ${gen.length} ${c.generation ?? c.family} ${c.segment === "soc" ? "system-on-chip" : c.segment} chips in our data, it ranks ${byCores.findIndex((x) => x.slug === c.slug) + 1} by core count and boost clock.`]);
  }
  if (fam.length) blocks.push({ heading: `How the ${c.name} fits its family`, paras: fam });

  // Rendering, efficiency, platform
  const perf: Rich[] = [];
  let pctile: number | null = null;
  if (own) {
    const all = CPUS.map((x) => blenderCpu(x.slug, own.version)).filter((x): x is NonNullable<typeof x> => !!x);
    const below = all.filter((x) => x.median < own.median).length;
    pctile = Math.round((below / all.length) * 100);
    perf.push([`In Blender Open Data (Blender ${own.version}) the ${c.name} has a median of ${fmt(own.median, 0)} from ${own.n} run${own.n === 1 ? "" : "s"}, ahead of ${below} of the ${all.length} chips that have a score (the ${ord(pctile)} percentile) and ${Math.round((own.median / Math.max(...all.map((x) => x.median))) * 100)}% of the best score in the set. This is multi-core rendering, not gaming speed.`]);
  }
  const wattBits: string[] = [];
  if (c.tdpW && c.cores) wattBits.push(`${fmt(c.tdpW / c.cores, 1)} W of rated power per core (${c.tdpW} W across ${c.cores} cores)`);
  let ptw: number | null = null;
  if (own && c.tdpW) {
    ptw = own.median / c.tdpW;
    const pool = CPUS.filter((x) => x.tdpW && blenderCpu(x.slug, own.version)).map((x) => blenderCpu(x.slug, own.version)!.median / x.tdpW!);
    wattBits.push(`${fmt(ptw, 1)} Blender points per rated watt, better than ${Math.round((pool.filter((v) => v < ptw!).length / pool.length) * 100)}% of scored chips with a listed power figure`);
  }
  if (wattBits.length) perf.push([`On power: ${list(wattBits)}. Rated power is a cooling guideline, not measured draw.`]);
  const plat: string[] = [];
  if (c.socket && c.segment === "desktop") plat.push(`It fits socket ${c.socket}${c.process ? ` and is built on ${c.process}` : ""}.`);
  else if (c.process) plat.push(`It is built on ${c.process}.`);
  if (c.hasIgpu != null) plat.push(c.hasIgpu ? `It includes integrated graphics${c.igpu ? ` (${c.igpu})` : ""}.` : "It has no integrated graphics, so you need a separate graphics card for a picture.");
  if (c.msrpUsd) plat.push(`It launched at $${fmt(c.msrpUsd)}.`);
  if (plat.length) perf.push([plat.join(" ")]);
  if (perf.length) blocks.push({ heading: `Rendering, power and platform`, paras: perf });

  // Upgrade paths
  const bOf = (x: Cpu) => (own ? blenderCpu(x.slug, own.version)?.median ?? null : null);
  const better = (x: Cpu) => (own ? (bOf(x) ?? -1) >= own.median * 1.1 : (x.cores ?? 0) > (c.cores ?? 0));
  const gap = (x: Cpu) => (own ? (bOf(x) ?? 1e9) - own.median : (x.cores ?? 0) - (c.cores ?? 0));
  const picks: { why: string; x: Cpu }[] = [];
  const used = new Set([c.slug]);
  const take = (why: string, pool: Cpu[]) => {
    const x = pool.filter((p) => !used.has(p.slug) && better(p)).sort((a, b) => gap(a) - gap(b))[0];
    if (x) { used.add(x.slug); picks.push({ why, x }); }
  };
  if (c.segment === "desktop" && c.socket) take(`on the same ${c.socket} socket`, CPUS.filter((x) => x.socket === c.socket && x.segment === "desktop"));
  take("a newer chip from the same brand", CPUS.filter((x) => x.vendor === c.vendor && x.segment === c.segment && (x.year ?? 0) > (c.year ?? 0)));
  take("from the rival brand", CPUS.filter((x) => x.vendor !== c.vendor && x.segment === c.segment && x.vendor !== "Apple" && c.vendor !== "Apple"));
  if (picks.length < 3) take("a further step up", CPUS.filter((x) => x.segment === c.segment));
  if (picks.length < 3) take("a further step up", CPUS.filter((x) => x.segment === c.segment));
  if (picks.length) {
    const r: Rich[] = picks.map(({ why, x }) => [cpuLink(x), `, ${why}, has ${cpuDelta(x, c)} compared with the ${c.name}.`]);
    blocks.push({ heading: `Upgrade paths from the ${c.name}`, paras: [["Nearest step-ups in our own data (at least 10% more Blender score where we have one), ordered by how small the jump is:"], ...r] });
  }

  // Pair pages
  const pairHit = CPU_PAIRS.filter((p) => p.a === c.slug || p.b === c.slug).slice(0, 3);
  if (pairHit.length) {
    const r: Rich = ["Head-to-head pages: "];
    pairHit.forEach((p, k) => {
      const o = CPUS.find((x) => x.slug === (p.a === c.slug ? p.b : p.a));
      if (o) r.push(k ? ", " : "", { t: `${c.name} vs ${o.name}`, href: `/compare/cpu/${p.slug}/` });
    });
    r.push(".");
    blocks.push({ heading: "Direct comparisons", paras: [r] });
  }

  // FAQs
  const n = c.name;
  if (prev) faqs.push({ q: `How does the ${n} differ from the ${prev.name}?`, a: `Compared with the ${prev.name}, the closest earlier ${c.family} chip in our data, the ${n} has ${cpuDelta(c, prev)}.` });
  if (own && pctile != null) faqs.push({ q: `Where does the ${n} rank for rendering among the chips in our data?`, a: `Its Blender ${own.version} median is ${fmt(own.median, 0)}, ahead of ${pctile}% of the chips that have a score${scored.length > 1 ? `, and ${scored.findIndex((y) => y.x.slug === c.slug) + 1} of ${scored.length} within ${c.generation ?? c.family}` : ""}.` });
  if (wattBits.length) faqs.push({ q: `Is the ${n} power efficient?`, a: `It works out to ${list(wattBits)}.` });
  if (picks[0]) faqs.push({ q: `What is a good upgrade from the ${n}?`, a: `The nearest step up in our data is the ${picks[0].x.name}, ${picks[0].why}, which has ${cpuDelta(picks[0].x, c)} compared with the ${n}.` });
  if (next) faqs.push({ q: `Is there a newer chip than the ${n} in the same family?`, a: `The closest later ${c.family} chip in our data is the ${next.name}, which has ${cpuDelta(next, c)} compared with the ${n}.` });
  if (!faqs.length && plat.length) faqs.push({ q: `What platform does the ${n} use?`, a: plat.join(" ") });
  return { blocks, faqs: faqs.slice(0, 5) };
}

export const richToPlain = plain;

// ------------------------------------------------------------------ compare pairs

type Metric = { label: string; a: number | null | undefined; b: number | null | undefined; higher: boolean; unit?: string; d?: number };

/** One "who wins at what" sentence for a pair page, read from the same fields as the spec table (no percent claims). */
function verdict(A: string, B: string, ms: Metric[]) {
  const aWins: string[] = [], bWins: string[] = [], level: string[] = [];
  for (const m of ms) {
    if (m.a == null || m.b == null) continue;
    const f = (v: number) => `${fmt(v, m.d ?? 0)}${m.unit ?? ""}`;
    const name = m.higher ? m.label : `a lower ${m.label}`;
    if (m.a === m.b) level.push(`${m.label} (${f(m.a)})`);
    else if ((m.a > m.b) === m.higher) aWins.push(`${name} (${f(m.a)} against ${f(m.b)})`);
    else bWins.push(`${name} (${f(m.b)} against ${f(m.a)})`);
  }
  const parts: string[] = [];
  if (aWins.length) parts.push(`the ${A} comes out ahead on ${list(aWins)}`);
  if (bWins.length) parts.push(`the ${B} comes out ahead on ${list(bWins)}`);
  if (!parts.length && !level.length) return null;
  return `Who wins at what, on these figures: ${parts.length ? parts.join(", while ") : "neither chip leads on any listed figure"}${level.length ? `; they are level on ${list(level)}` : ""}. Where one side is better on price or power but behind on speed, which one wins depends on what you value, and none of this replaces testing in your own software.`;
}

export function cpuPairVerdict(a: Cpu, b: Cpu) {
  const bp = blenderPair("cpu", a.slug, b.slug);
  return verdict(a.name, b.name, [
    { label: "core count", a: a.cores, b: b.cores, higher: true },
    { label: "thread count", a: a.threads, b: b.threads, higher: true },
    { label: "L3 cache", a: a.l3MB, b: b.l3MB, higher: true, unit: " MB" },
    { label: "boost clock", a: a.maxGhz, b: b.maxGhz, higher: true, unit: " GHz", d: 2 },
    { label: "Blender median", a: bp?.a.median, b: bp?.b.median, higher: true, d: 0 },
    { label: "rated power", a: a.tdpW, b: b.tdpW, higher: false, unit: " W" },
    { label: "launch price", a: a.msrpUsd, b: b.msrpUsd, higher: false, unit: " USD" },
  ]);
}

export function gpuPairVerdict(a: Gpu, b: Gpu) {
  const bp = blenderPair("gpu", a.slug, b.slug);
  const ppw = (g: Gpu) => (g.fp32Gflops && g.tdpW ? g.fp32Gflops / g.tdpW : null);
  return verdict(a.name, b.name, [
    { label: "peak FP32 compute", a: a.fp32Gflops, b: b.fp32Gflops, higher: true, unit: " GFLOPS" },
    { label: "video memory", a: a.memoryGB, b: b.memoryGB, higher: true, unit: " GB" },
    { label: "memory bandwidth", a: a.bandwidthGBs, b: b.bandwidthGBs, higher: true, unit: " GB/s" },
    { label: "Blender median", a: bp?.a.median, b: bp?.b.median, higher: true, d: 0 },
    { label: "FP32 per watt", a: ppw(a), b: ppw(b), higher: true, unit: " GFLOPS/W", d: 1 },
    { label: "board power", a: a.tdpW, b: b.tdpW, higher: false, unit: " W" },
    { label: "launch price", a: a.msrpUsd, b: b.msrpUsd, higher: false, unit: " USD" },
  ]);
}
