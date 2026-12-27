import factsRaw from "@/data/game-facts.json";
import { UNSUPPORTED, gameMeeting, gpuBySlug, isRuledOut, launchYear, needsRt, resolvedReqGpus, tflops, type Game, type Gpu, type ReqGpu, type ReqTier } from "@/lib/gpuData";
import { NEWER, an, classOf, list, real, short, type Class } from "@/lib/cardText";
import { CONSOLES } from "@/lib/consoleData";
import type { Analysis, Block, Rich } from "@/lib/analysis";

/**
 * The text on the indexable "Can I run" pages: a verdict first, then what kind of PC that is, what to check, what to
 * do when a PC falls short, and what laptops and handhelds can expect. The shape of each part follows from the game's
 * own situation (light or heavy, small or wide gap, SSD or ray tracing required, listed cards we don't know).
 * Everything comes from the Steam requirements, our card data and the launch years of card generations. Frame rates
 * appear only where the publisher states them. Speed figures stay in the table.
 */

interface Facts { genres: string[]; dev: string[]; pub: string[]; released: string | null; free: boolean; priceUsd: number | null; platforms: string[]; single: boolean; multi: boolean; coop: boolean }
const FACTS = factsRaw as unknown as Record<string, Facts>;
const DECK = CONSOLES.find((c) => c.slug === "steam-deck")!.gpu.tflops! * 1000;

/** Systems Steam lists for the game, or null for games we have no store facts for. */
export function gamePlatforms(g: Game): string[] | null {
  return FACTS[g.slug]?.platforms ?? null;
}

/** Speed of the weakest minimum card we know as a multiple of the Steam Deck's graphics. */
export function deckTimes(g: Game): number | null {
  const speeds = resolvedReqGpus(g.minimum).map((r) => real(r.gpu));
  // An unknown card in the list may well be the weakest one, so say nothing rather than overstate the requirement.
  const old = g.minimum.gpus.some((r) => !gpuBySlug(r.gpuSlug)?.fp32Gflops && (nameYear(r) ?? 9999) < 2014);
  return speeds.length && !old ? Math.min(...speeds) / DECK : null;
}

// ---------------------------------------------------------------- reading the requirement lines

const uniq = (xs: string[]) => xs.filter((x, i) => x && xs.indexOf(x) === i);
const num = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 1 });

function row(t: ReqTier | null, re: RegExp) {
  return (t?.text ?? []).filter((l) => re.test(l)).map((l) => l.replace(/^[^:]*:\s*/, "")).join(" ");
}
function sizeGB(t: ReqTier | null) {
  const m = row(t, /^(?:Storage|Hard Drive)/i).match(/(\d+(?:[.,]\d+)?)\s*(?:SSD\s*)?(TB|GB|MB)/i);
  if (!m) return null;
  const v = parseFloat(m[1].replace(",", "."));
  return m[2].toUpperCase() === "TB" ? v * 1000 : m[2].toUpperCase() === "MB" ? v / 1000 : v;
}
type Ssd = "nvme" | "required" | "recommended" | null;
function ssd(t: ReqTier | null): Ssd {
  const s = (t?.text ?? []).join(" ");
  if (!/SSD|NVMe|solid.state/i.test(s)) return null;
  if (/NVMe[^.;]{0,20}(?:required|SSD$)|NVMe SSD/i.test(s)) return "nvme";
  if (/(?:HDD|hard)[^.;]{0,12}supported|(?:SSD|solid.state)[^.;]{0,30}(?:recommend|prefer|advise)|(?:recommend|advise|best experienced)[^.;]{0,60}(?:SSD|solid.state)/i.test(s)) return "recommended";
  if (/(?:SSD|solid.state)[^.;]{0,30}requir|requir[^.;]{0,20}SSD|must be installed on a SSD|\d+\s*(?:GB SSD|SSD GB)|SSD with/i.test(s)) return "required";
  return "recommended";
}

/** What the publisher says a tier is meant to deliver: resolution, frame rate, preset. Null unless it names both of the first two. */
function target(t: ReqTier | null): string | null {
  const s = row(t, /^Additional Notes/i).replace(/["“”]+/g, "").replace(/processing load is high/gi, "");
  if (!s || /VR/.test(s)) return null;
  const res = [...s.matchAll(/(\d{3,4})p\b|(\d{4})\s?x\s?(\d{3,4})/gi)].map((m) => Number(m[1] ?? m[3]));
  const fps = [...s.matchAll(/(\d{2,3}(?:-\d{2,3})?)\s?fps|target fps: (\d+)|native fps: (\d+)|(\d{2,3})fps target/gi)].map((m) => m[1] ?? m[2] ?? m[3] ?? m[4]);
  if (!res.length || uniq(fps).length !== 1) return null;
  const preset = s.match(/\b(lowest|low|medium|high|ultra)(?=\s*(?:graphics|quality|settings|preset|,|\/| \/|\.|$))/i)?.[1] ?? s.match(/preset:? ?(low|medium|high|ultra)/i)?.[1];
  const up = /upscal|TSR|DLSS|render resolution/i.test(s);
  const gen = /frame generation enabled/i.test(s);
  return `${res[0]}p at ${fps[0]} fps${preset ? ` on ${preset.toLowerCase()} settings` : ""}${up ? ", with upscaling" : gen ? ", with frame generation" : ""}`;
}

// ---------------------------------------------------------------- cards

interface Card { name: string; year: number | null; cls: Class | null; gpu: Gpu | null; vendor: string }

/** Launch year of a generation, for listed cards that are not in our data. */
function nameYear(r: { name: string }): number | null {
  const n = r.name;
  const table: [RegExp, number][] = [
    [/GTX 750/, 2014], [/G(?:T|TX) 1030/, 2017], [/RTX? ?20\d0|GTX 20\d0/, 2019], [/(?:GTX|GT|GeForce) 7\d0/, 2013], [/(?:GTX|GT|GeForce) 6\d0/, 2012], [/(?:GTX|GT|GeForce) 5\d0/, 2011],
    [/(?:GTX|GT|GeForce) 4\d0/, 2010], [/GTX 9\d\d/, 2014], [/GeForce 9\d00/, 2008], [/GeForce 8\d00/, 2007], [/HD 7\d{3}/, 2012], [/HD 6\d{3}/, 2011], [/HD 5\d{3}/, 2009],
    [/HD [234]\d{3}/, 2008], [/R[79] 2\d\d/i, 2013], [/R[79] 3\d\d/i, 2015], [/Vega 1?1\b/, 2018], [/Vega/, 2017], [/VII/, 2019], [/RX 5[3-7]00/, 2019], [/RX 90\d0/, 2025],
  ];
  return table.find(([re]) => re.test(n))?.[1] ?? null;
}

function card(r: ReqGpu): Card {
  const gpu = gpuBySlug(r.gpuSlug) ?? null;
  const name = gpu ? short(gpu.name) : short(r.name);
  return { name, gpu, vendor: r.vendor, cls: classOf(gpu?.name ?? r.name), year: gpu ? Number(launchYear(gpu)) || null : nameYear(r) };
}

/** One listed card per brand (the weakest we know, or the first named), NVIDIA first. */
function perBrand(t: ReqTier | null): Card[] {
  if (!t) return [];
  return ["NVIDIA", "AMD", "Intel"].flatMap((v) => {
    const mine = t.gpus.filter((r) => r.vendor === v && r.name).map(card);
    const known = mine.filter((c) => c.gpu?.fp32Gflops).sort((a, b) => a.gpu!.perf! - b.gpu!.perf!);
    return known[0] ?? mine[0] ?? [];
  });
}

/** The slowest newer NVIDIA and AMD card that clears a tier by our count and also in practice terms. */
function newerPicks(g: Game, tier: "min" | "rec"): Gpu[] {
  const groups = gameMeeting(g)[tier];
  const bars = groups.filter((x) => !x.fromRecommended).map((x) => real(x.reference));
  if (!bars.length) return [];
  return ["NVIDIA", "AMD"].flatMap((v) => {
    const own = groups.find((x) => x.vendor === v);
    // Judge a brand by its own listed card, and only without one by the other brand's.
    const bar = own && !own.fromRecommended ? real(own.reference) : Math.max(...bars);
    const vram = Math.max((tier === "min" ? g.minimum : g.recommended)?.vramGB ?? 0, own && !own.fromRecommended ? own.reference.memoryGB ?? 0 : 0);
    return NEWER.filter((c) => c.vendor === v && real(c) >= bar && (c.memoryGB ?? 0) >= Math.min(vram, 16) && (!own || own.gpus.includes(c))).sort((a, b) => real(a) - real(b)).slice(0, 1);
  });
}

const link = (g: Gpu): Rich[number] => ({ t: short(g.name), href: `/gpu/${g.slug}/` });
const cardLink = (c: Card): Rich[number] => (c.gpu ? link(c.gpu) : c.name);
function linkList(xs: Rich[number][], word = "or"): Rich {
  return xs.flatMap((x, i) => [i === 0 ? "" : i === xs.length - 1 ? ` ${word} ` : ", ", x]).filter((x) => x !== "");
}

// ---------------------------------------------------------------- processor

const INTEL_YEAR: Record<string, number> = { 2: 2011, 3: 2012, 4: 2013, 5: 2015, 6: 2015, 7: 2017, 8: 2018, 9: 2019, 10: 2020, 11: 2021, 12: 2022, 13: 2023, 14: 2024 };
const RYZEN_YEAR: Record<string, number> = { 1: 2017, 2: 2018, 3: 2019, 5: 2020, 7: 2022, 9: 2024 };

function cpu(t: ReqTier | null) {
  const s = row(t, /^Processor/i).replace(/[®™]|\(R\)|\(TM\)/g, "").replace(/\s+/g, " ").replace(/‑/g, "-");
  const i = s.match(/i([3579])[- ]?(\d{4,5})([A-Z]{0,2})\b/i);
  const r = s.match(/Ryzen\s?R?([3579])\s(\d)(\d{3})(X3D|XT|X|G|)?/i);
  const names = [i && `Core i${i[1]}-${i[2]}${i[3].toUpperCase()}`, r && `Ryzen ${r[1]} ${r[2]}${r[3]}${(r[4] ?? "").toUpperCase()}`].filter(Boolean) as string[];
  const years = [i && INTEL_YEAR[i[2].length === 5 ? i[2].slice(0, 2) : i[2][0]], r && RYZEN_YEAR[r[2]]].filter(Boolean) as number[];
  return { names, year: years.length ? Math.min(...years) : null };
}

// ---------------------------------------------------------------- the page text

export function gameAnalysis(g: Game): Analysis {
  const { minimum: min, recommended: rec, name } = g;
  const f = FACTS[g.slug];
  const lows = perBrand(min), highs = perBrand(rec);
  const low = lows[0] ?? null, high = highs[0] ?? null;
  const speeds = lows.flatMap((c) => (c.gpu ? [real(c.gpu)] : []));
  const ancient = lows.some((c) => !c.gpu && (c.year ?? 9999) < 2015);
  const need = ancient ? 0 : speeds.length ? (low?.gpu ? real(low.gpu) : speeds[0]) : null;
  const level = need == null ? 1 : need < 2600 ? 0 : need < 4600 ? 1 : need < 8500 ? 2 : 3;
  const gap = low?.gpu && high?.gpu && low.vendor === high.vendor ? real(high.gpu) / real(low.gpu) : null;
  const lowB = lows.find((x) => x.vendor === "AMD")?.gpu, highB = highs.find((x) => x.vendor === "AMD")?.gpu;
  const otherGap = highB && (lowB ?? low?.gpu) ? real(highB) / real((lowB ?? low!.gpu)!) : null;
  const ram = min.ramGB, ramRec = rec?.ramGB ?? null;
  const size = sizeGB(min), sizeRec = sizeGB(rec);
  const disk = ssd(min), diskRec = ssd(rec);
  const c = cpu(min);
  const text = [...min.text, ...(rec?.text ?? [])].join(" ");
  const rayTracing = needsRt(g);
  const family = UNSUPPORTED[g.slug];
  const secure = /secure boot/i.test(text);
  const vram = min.vramGB ?? low?.gpu?.memoryGB ?? null;
  const tMin = target(min), tRec = target(rec);
  const deck = deckTimes(g);
  const blocks: Block[] = [];
  const faqs: { q: string; a: string }[] = [];
  const cards = linkList(lows.slice(0, 2).map(cardLink));
  const cardNames = list(lows.slice(0, 2).map((x) => x.name), "or");
  const recCards = linkList(highs.slice(0, 2).map(cardLink));

  // ---- 1. The verdict, and what kind of PC it takes
  const one: Rich[] = [];
  const year = Math.max(low?.year ?? 0, c.year ?? 0) || null;
  const kind = low?.cls && low.year ? `${an(low.cls)} ${low.cls} model from ${low.year}` : low?.year ? `a card from ${low.year}` : null;
  const beside = [c.names.length ? `${an(c.names[0])} ${list(c.names, "or")} processor` : null, ram ? `${ram} GB of RAM` : null].filter(Boolean) as string[];
  if (low) {
    const opener = rayTracing ? `Only with a fairly new graphics card. ${name} refuses cards without ray tracing hardware, and starts at the `
      : family ? `Only with a supported graphics card, whatever its speed. The bar for ${name} is the `
      : level === 0 ? `Very likely, if the PC has any gaming graphics card at all. ${name} starts at the `
        : level === 1 ? `Yes on most gaming PCs, including older ones. The bar for ${name} is the `
          : level === 2 ? `Yes on a decent gaming PC, no on an office machine or an old budget build. ${name} wants at least the `
            : `Only on a strong gaming PC. Even the lowest settings of ${name} call for the `;
    one.push([opener, ...cards, kind ? `, ${kind}` : "", beside.length ? `, with ${list(beside)}` : "", "."]);
    if (year && year >= 2015 && low.cls) {
      const era = low.cls === "entry-level" ? "an inexpensive gaming PC" : low.cls === "mid-range" ? "a mid-range gaming desktop" : low.cls === "upper mid-range" ? "a better-than-average gaming desktop" : "a top gaming desktop";
      one.push([level === 0 ? `In other words, ${era} from about ${year} still passes.` : level === 3 ? `Think of ${era} from about ${year}, as the entry ticket.` : `That describes ${era} from about ${year}.`]);
    } else if (year) one.push([`Parts like these were current around ${year}, so age alone rarely rules a gaming PC out.`]);
  }
  if (tMin && tRec) one.push([`The publisher says what that buys: ${tMin}. On the recommended PC the goal is ${tRec}.`, /upscaling/.test(tMin + tRec) ? " Upscaling means the game draws a smaller picture and enlarges it, which looks softer than the full resolution." : ""]);
  else if (tMin) one.push([`According to the publisher, the minimum is meant for ${tMin}.`]);
  else if (tRec) one.push([`The publisher ties the recommended PC to ${tRec} and gives no figure for the minimum.`]);

  if (!rec || !highs.length) one.push([rec ? "The recommended column on Steam names no graphics card, so only the minimum can be checked." : `There is no recommended column for ${name} on Steam, so nobody outside the studio can say how much more helps.`]);
  else if (gap != null && gap >= 2.4) one.push(["The recommended PC is a different class of machine, built around the ", ...recCards, high!.cls && high!.year ? `, ${an(high!.cls)} ${high!.cls} card from ${high!.year}` : "", `${ramRec && ramRec !== ram ? `, and ${ramRec} GB of RAM` : ""}. Many PCs land between the two, and there the settings menu decides how ${name} looks.`]);
  else if (gap != null && gap <= 1.45 && (otherGap ?? 0) <= 2) one.push(["The recommended card, ", ...recCards, `, is only a small step up${ramRec && ramRec !== ram ? `, though the RAM goes to ${ramRec} GB` : ""}. If you pass the minimum with something to spare, you are nearly there.`]);
  else one.push(["To play the way the publisher recommends, plan on the ", ...recCards, high!.year && low?.year && high!.year > low.year + 1 ? `, which is ${high!.year - low.year} years newer than the minimum card` : "", ramRec && ramRec !== ram ? `${high!.year && low?.year && high!.year > low.year + 1 ? "," : ""} and ${ramRec} GB of RAM` : "", "."]);
  blocks.push({
    heading: rayTracing || level === 3 ? `${name} needs a strong PC` : level === 2 ? `${name} needs a proper gaming PC` : level === 1 ? `An older gaming PC can handle ${name}` : `${name} runs on modest PCs`,
    paras: one,
  });

  // ---- 2. The lines that decide it besides the card
  const checks: Rich[] = [];
  if (family) checks.push([`Check the card family first. ${family.note}`]);
  if (rayTracing) checks.push(["The graphics card comes first. A ray tracing requirement rules out every GTX card and every Radeon before the RX 6000 series, however fast, and no setting gets around it."]);
  if (secure) checks.push(["Before the hardware, look at Windows: TPM 2.0 and Secure Boot must be switched on, or the game won't start on a PC that is otherwise fast enough. Both are settings in the PC's firmware menu."]);
  if (min.vramGB && min.vramGB >= 8 || (!min.vramGB && vram && vram >= 8 && level >= 2)) checks.push([`Video memory is the line that catches fast older cards here: ${name} starts at ${vram} GB${rec?.vramGB && rec.vramGB > vram! ? ` and recommends ${rec.vramGB} GB` : ""}, and a 6 GB card can miss that however quick it is.`]);
  if (ram && ram >= 16) checks.push([ramRec && ramRec >= 32 ? `RAM is easy to overlook. 16 GB is the floor and ${ramRec} GB the recommendation, twice or more what many ready-made PCs came with.` : level <= 1 ? `The RAM is stricter than the graphics card. ${ram} GB is already the minimum, so an older PC with a good enough card can still fail on 8 GB.` : `Next to the card, check the RAM: ${ram} GB is the minimum, not the ideal, and a PC sold with 8 GB fails even if everything else fits.`]);
  if (disk === "nvme") checks.push([`An NVMe SSD is required, the kind that plugs straight into the motherboard. A hard drive is out${size ? `, and so is a drive without ${num(size)} GB free` : ""}.`]);
  else if (disk === "required") checks.push([size ? `The ${num(size)} GB must sit on an SSD. A PC that starts Windows from an SSD but keeps its games on a hard drive needs to make room on the fast one${size >= 100 ? `, and ${name} alone fills about ${Math.round((size / 465) * 100)}% of a 500 GB drive` : ""}.` : "An SSD is required, so installing to a hard drive is not an option. The publisher doesn't list a size on Steam, so check the download before you make room."]);
  else if (diskRec === "required" || diskRec === "nvme") checks.push([`A hard drive is tolerated at the minimum, but the recommended PC needs an SSD${size ? ` with ${num(sizeRec ?? size)} GB free` : ""}. Expect longer loading without one.`]);
  else if (size && size >= 90) checks.push([`Make room first. ${num(size)} GB is about ${Math.round((size / 465) * 100)}% of a 500 GB drive${disk ? ", and the publisher advises an SSD" : ""}.`]);
  else if (size && size <= 12) checks.push([`Space is no issue: ${num(size)} GB fits almost anywhere${disk ? ", though the publisher suggests an SSD" : ""}.`]);
  else if (size) checks.push([`Keep ${num(size)} GB free${sizeRec && sizeRec > size + 1 ? ` (${num(sizeRec)} GB for the recommended setup)` : ""}${disk ? ", on an SSD if you can" : ""}.`]);
  else checks.push(["The publisher doesn't list a size on Steam, so look at the download before you make room for it."]);
  const missing = lows.filter((x) => !x.gpu);
  if (missing.length) checks.push([missing.length === lows.length
    ? `We have no speed figures for the ${list(missing.map((x) => x.name), "or")}. ${ancient ? `${missing.length === 1 ? "It is" : "They are"} older than anything in our data, so the count above is on the careful side: slower cards than those listed can be enough.` : "The count above only holds cards that reach the recommended level."}`
    : `The ${list(missing.map((x) => x.name), "and")} ${missing.length === 1 ? "is" : "are"} missing from our data, so owners of similar ${uniq(missing.map((x) => x.vendor)).join(" and ")} cards should read the result as a rough guide.`]);
  blocks.push({ heading: rayTracing || secure || (disk === "required" && level <= 1) ? "What rules a PC out" : "What to check first", paras: checks });

  // ---- 3. Falling short
  const pMin = newerPicks(g, "min"), pRec = rec ? newerPicks(g, "rec") : [];
  const fix: Rich[] = [];
  const same = pMin.length > 0 && pMin.map((x) => x.slug).join() === pRec.map((x) => x.slug).join();
  if (pMin.length && same) fix.push([`One new card settles both columns: the `, ...linkList(pMin.map(link)), ` ${pMin.length > 1 ? "each clear" : "clears"} the recommended level of ${name}, not just the minimum.`]);
  else if (pMin.length) fix.push([level >= 2 ? "If the graphics card is what fails, the smallest newer cards that pass are the " : "Almost any gaming card sold today will do. Even the ", ...linkList(pMin.map(link), level >= 2 ? "and" : "or"), level >= 2 ? "." : ` clears the minimum of ${name}.`, ...(pRec.length ? [" For the recommended level, start at the ", ...linkList(pRec.map(link)), "."] as Rich : [])]);
  if (ram && ram >= 16) fix.push([`Short on RAM only? In a desktop that is the cheapest thing to fix, usually by adding a matching stick. Many thin laptops have it soldered in, so check before you buy.`]);
  if (rayTracing) fix.push(["Lower settings won't rescue a card without ray tracing hardware. A streaming service that carries the game is the way to play it on that PC."]);
  else if (family) fix.push(["Lower settings are no fix for an unsupported card family."]);
  else if (level >= 2) fix.push([`Just under the line? Drop the resolution first${/upscal|DLSS|FSR|TSR/i.test(text) ? ` and turn on upscaling, which ${name} supports` : ""}: that takes the most work off the card. It does nothing for missing ${vram && vram >= 6 ? "video memory or " : ""}RAM.`]);
  else if (level === 1) fix.push([`A card slightly below the ${low?.name ?? "listed one"} is worth a try at 720p or 900p with everything on low.`]);
  else fix.push([`A PC that fails here most likely has no separate graphics card, or one from before ${low?.year && low.year < 2016 ? low.year : 2014}.`]);
  blocks.push({ heading: "If your PC falls short", paras: fix });

  // ---- 4. Laptops, built-in graphics, Steam Deck
  const small: Rich[] = [];
  const lap = need != null && !ancient ? ["geforce-rtx-3050", "geforce-rtx-3060", "geforce-rtx-4060", "geforce-rtx-4070", "geforce-rtx-4080"].map((s) => gpuBySlug(s)!).find((x) => real(x) * 0.75 >= Math.max(...speeds.slice(0, 1), need) && (x.memoryGB ?? 0) * (x.slug.endsWith("3050") ? 0.5 : x.slug.endsWith("3060") ? 0.5 : 1) >= (vram ?? 0)) : null;
  if (deck == null) small.push([ancient ? `Recent laptops without a gaming card have a fair chance, because the listed ${low && !low.gpu ? low.name : "minimum card"} is so old. We can't put a number on it, so try it within the refund window.` : `We can't rate built-in graphics for ${name}, because the minimum card isn't in our data.`]);
  else if ((need ?? 0) >= 3300) small.push([level >= 2 ? `Don't plan on graphics built into the processor, such as Intel UHD or Iris Xe: the ${low?.name ?? "minimum card"} is far ahead of them.` : `Graphics built into the processor, such as Intel UHD or Iris Xe, fall well short of the ${low?.name ?? "minimum card"}.`, " On paper the Steam Deck misses the minimum too; Valve's rating on the store page is the better guide."]);
  else if (deck >= 1.15) small.push([`Built-in graphics are a gamble. The strongest recent ones get near the ${low?.name ?? "minimum card"}, ordinary office laptops don't. The Steam Deck sits below the minimum too, but its small screen needs fewer pixels; Valve's rating is on the store page.`]);
  else small.push([`This is one of the games where recent built-in graphics can be enough at low settings, and the Steam Deck reaches the slowest listed card on paper. Valve's rating on the store page tells you whether text and controls work there too.`]);
  if (lap) small.push([level >= 2 ? `For a gaming laptop, take the ` : `On a gaming laptop the `, link(lap), level >= 2 ? ` or better as the safe line for ${name}. Laptop cards share their names with desktop ones and run slower, so a laptop card that only just matches the ${low?.name ?? "minimum"} on paper will struggle.` : ` or better has room to spare.`]);
  if (f?.platforms.includes("mac")) small.push([`Mac owners are not shut out: Steam lists a macOS version${f.platforms.includes("linux") ? " and a Linux one" : ""}, with its own requirements on the store page.`]);
  blocks.push({ heading: deck != null && deck < 1.15 ? "Laptops and the Steam Deck" : "Laptops, built-in graphics and the Steam Deck", paras: small });

  // ---- 5. The figures, once
  const known = [...lows.map((x) => ["Minimum", x] as const), ...highs.map((x) => ["Recommended", x] as const)].filter(([, x]) => x.gpu);
  if (known.length) {
    const rows = known.map(([k, x]) => [k, x.gpu!.name, String(x.year ?? ""), x.gpu!.memoryGB ? `${x.gpu!.memoryGB} GB` : "", tflops(x.gpu!) ?? ""]);
    const facts: string[] = [];
    if (f) {
      const dev = uniq(f.dev.map(cleanName));
      const modes = [f.single ? "alone" : null, f.coop ? "in co-op" : null, f.multi && !f.coop ? "online" : null].filter(Boolean) as string[];
      if (f.released && dev.length) facts.push(`${name} by ${list(dev)} has ${f.released} as its Steam date${f.free ? " and is free to play" : ""}${modes.length ? `; you play it ${list(modes, "or")}` : ""}.`);
    }
    blocks.push({
      heading: "The listed cards in numbers",
      paras: [["Speed is the maker's peak figure in teraflops, not a frame rate."], ...(facts.length ? [facts as Rich] : [])],
      table: { head: ["", "Card", "Year", "Memory", "Speed"], rows },
    });
  }

  // ---- FAQs: only what the data can answer, and nothing the text above already says word for word
  if (ram && ram > 8) faqs.push({ q: `Is 8 GB of RAM enough for ${name}?`, a: `No. The publisher asks for at least ${ram} GB${ramRec && ramRec > ram ? ` and recommends ${ramRec} GB` : ""}. With 8 GB, expect stutter or a game that won't start.` });
  else if (ram && ramRec && ramRec > ram && ramRec > 8) faqs.push({ q: `Is ${Math.max(ram, 8)} GB of RAM enough for ${name}?`, a: `Yes to get in: the minimum is ${ram} GB. The recommended figure is ${ramRec} GB.` });
  const edge = edgeCards(g);
  if (edge.fail && !isRuledOut(g, edge.fail)) faqs.push({ q: `Can ${an(short(edge.fail.name))} ${short(edge.fail.name)} run ${name}?`, a: `Not by the official numbers. The ${short(edge.fail.name)} is below the ${low?.name ?? cardNames} on ${real(edge.fail) < real(edge.bar!) ? "speed" : "video memory"}${level >= 2 && !rayTracing ? ", so at best you get low settings at a reduced resolution" : ""}.` });
  else if (edge.fail) faqs.push({ q: `Can ${an(short(edge.fail.name))} ${short(edge.fail.name)} run ${name}?`, a: rayTracing && !edge.fail.rt ? `No. ${name} requires ray tracing hardware, and the ${short(edge.fail.name)} has none.` : `Not officially. ${family!.note}` });
  if (edge.pass) faqs.push({ q: `Is the ${short(edge.pass.name)} good enough for ${name}?`, a: edge.full ? `Yes. It clears the recommended ${high?.name}, so you can start from the settings the publisher recommends.` : `Yes, for the minimum. It passes the ${low?.name} but not the recommended ${high?.name ?? "card"}, so start with low or medium settings and work up.` });
  if (f) faqs.push(f.platforms.includes("mac")
    ? { q: `Is there a Mac version of ${name}?`, a: `Yes, Steam lists macOS${f.platforms.includes("linux") ? ", Linux" : ""} and Windows. The check on this page is for Windows PCs; the Mac requirements are on the store page.` }
    : { q: `Can I play ${name} on a Mac?`, a: `No, Steam lists ${f.platforms.includes("linux") ? "Windows and Linux" : "Windows"} only. That leaves streaming.` });
  if (disk && size) faqs.push({ q: `Can I install ${name} on a hard drive?`, a: disk === "recommended" ? `Yes, the minimum allows it${diskRec === "required" || diskRec === "nvme" ? ", but the recommended setup does not" : ""}. The ${num(size)} GB load faster from an SSD, which is what the publisher advises.` : `No. The requirements call for ${disk === "nvme" ? "an NVMe SSD" : "an SSD"}, and the game needs ${num(size)} GB of it.` });
  else if (size) faqs.push({ q: `How much space does ${name} take?`, a: `Steam lists ${num(size)} GB${sizeRec && sizeRec > size + 1 ? `, and ${num(sizeRec)} GB for the recommended setup` : ""}.` });
  // Names such as "R.E.P.O." bring their own full stop.
  const tidy = (t: string) => t.replace(/\.\.(?=\s|$)/g, ".");
  return {
    blocks: blocks.map((b) => ({ ...b, paras: b.paras.map((p) => p.map((x) => (typeof x === "string" ? tidy(x) : x))) })),
    faqs: faqs.map((x) => ({ q: x.q, a: tidy(x.a) })),
  };
}

const cleanName = (n: string) => n.replace(/\s*\([^)]*\)/g, "").replace(/,? (?:Co\.?,? ?Ltd|Inc|LLC|Ltd|GmbH|S\.?A)\.?$/i, "").replace(/[?!\s]+$/, "").trim();

/** Common NVIDIA cards closest to the line: the best one that misses the minimum and the first that passes it. */
function edgeCards(g: Game) {
  const { min, rec } = gameMeeting(g);
  const a = min.find((x) => x.vendor === "NVIDIA"), b = rec.find((x) => x.vendor === "NVIDIA");
  if (!a || a.fromRecommended) return {};
  const common = ["geforce-gtx-1050-ti", "geforce-gtx-1650", "geforce-gtx-1060", "geforce-gtx-1660-super", "geforce-rtx-2060", "geforce-rtx-3050", "geforce-rtx-3060", "geforce-rtx-4060", "geforce-rtx-3070", "geforce-rtx-4070"].map((s) => gpuBySlug(s)!);
  const bar = a.reference;
  const listed = new Set([...g.minimum.gpus, ...(g.recommended?.gpus ?? [])].map((r) => r.gpuSlug));
  const fail = common.filter((c) => !a.gpus.includes(c) && real(c) < real(bar) && !listed.has(c.slug)).pop();
  const ok = common.filter((c) => a.gpus.includes(c) && real(c) >= real(bar) && !listed.has(c.slug));
  const clears = (c: Gpu) => !!b && b.gpus.includes(c) && real(c) >= real(b.reference);
  const pass = ok.find((c) => b && !b.gpus.includes(c)) ?? ok.find(clears);
  return { fail, pass, bar, full: pass ? clears(pass) : false };
}

