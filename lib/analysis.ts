import { GPUS, gamesForGpu, isRuledOut, needsRt, similarGpus, tflops, launchYear, type Gpu } from "@/lib/gpuData";
import { CPUS, CPU_PAIRS, blenderCpu, blenderPair, gpuPairs, ghz, sameSpeed, type Cpu } from "@/lib/cpuData";
import { isIndexable } from "@/lib/indexTier";
import { an, classOf, list, real } from "@/lib/cardText";

/**
 * Page-specific text for the indexable CPU and GPU pages (game pages: lib/gameText.ts). Verdict first, in plain words;
 * figures stay in one table per page. Everything follows from our own data files (requirements, spec tables, Blender
 * Open Data medians); nothing is invented and no performance number appears that the data does not contain.
 */

export type Rich = (string | { t: string; href: string })[];
export interface Block { heading: string; paras: Rich[]; table?: { head: string[]; rows: string[][] } }
export interface Analysis { blocks: Block[]; faqs: { q: string; a: string }[] }

const fmt = (n: number, d = 0) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: 0 });
const pctMore = (a: number, b: number) => Math.round((a / b - 1) * 100);
const plain = (r: Rich) => r.map((x) => (typeof x === "string" ? x : x.t)).join("");
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const rotate = <T,>(xs: T[], key: string) => (xs.length ? [...xs.slice(hash(key) % xs.length), ...xs.slice(0, hash(key) % xs.length)] : xs);
const gpuLink = (g: Gpu, label = g.name): Rich[number] => ({ t: label, href: `/gpu/${g.slug}/` });
const cpuLink = (c: Cpu): Rich[number] => ({ t: c.name, href: `/cpu/${c.slug}/` });

// ------------------------------------------------------------------ GPUs

type GameRow = ReturnType<typeof gamesForGpu>[number];

export function gpuAnalysis(g: Gpu): Analysis {
  const blocks: Block[] = [];
  const faqs: { q: string; a: string }[] = [];
  const n = g.name;
  const year = launchYear(g);
  const cls = classOf(n);
  const all = gamesForGpu(g).filter((x) => isIndexable("game", x.game.slug));
  const recRows = all.filter((x) => x.rec != null);
  const meetsRec = recRows.filter((x) => x.rec);
  const judged = all.filter((x) => x.min != null);
  const below = judged.filter((x) => !x.min);
  const between = all.filter((x) => x.min && x.rec === false);
  const share = recRows.length ? meetsRec.length / recRows.length : 0;
  const names = (xs: GameRow[], k: number): Rich => {
    const pick = rotate(xs, g.slug).slice(0, k);
    return pick.flatMap((x, i) => [i ? (i === pick.length - 1 ? " and " : ", ") : "", { t: x.game.name, href: `/can-my-gpu-run/${x.game.slug}/` }]);
  };

  // Verdict
  if (recRows.length >= 5) {
    const what = `${cls ? `${an(cls)} ${cls} card` : "a card"}${year ? ` from ${year}` : ""}`;
    const count = `${meetsRec.length} of the ${recRows.length} popular games we can compare it with`;
    const p: Rich[] = [];
    if (share >= 0.95) p.push([`Fast enough for practically any game out now. The ${n}, ${what}, reaches the recommended graphics card in ${meetsRec.length === recRows.length ? `all ${recRows.length} popular games we can compare it with` : count}.`]);
    else if (share >= 0.75) p.push([`Yes, the ${n} is still a good gaming card. As ${what} it reaches the recommended level in ${count}, and only the heaviest releases ask for more.`]);
    else if (share >= 0.45) p.push([`The ${n} plays most things, with the settings turned down in newer games. It is ${what} and reaches the recommended level in ${count}.`]);
    else if (below.length <= judged.length * 0.4) p.push([`Expect low to medium settings in recent games. The ${n} is ${what}: it reaches the recommended level in ${count}, but gets past the minimum in most of them.`]);
    else p.push([`Best kept for older and lighter games. The ${n}, ${what}, misses even the minimum card in ${below.length} of ${judged.length} popular games we can compare it with.`]);
    if (between.length) p.push([`In between are games where it passes the minimum but not the recommended card, such as `, ...names(between, 3), `. Start those on medium and lower shadows and resolution before textures.`]);
    const noRt = g.rt ? [] : below.filter((x) => needsRt(x.game));
    if (noRt.length) p.push([`It has no ray tracing hardware, so games that require it, such as `, ...names(noRt, 2), `, will not run on it at any setting.`]);
    const family = below.filter((x) => isRuledOut(x.game, g) && !(needsRt(x.game) && !g.rt));
    if (family.length) p.push([`The publisher of `, ...names(family, 2), ` does not support its card family, however fast the card.`]);
    if (below.length) p.push([below.length === 1 ? "One game is out of reach by the official numbers: " : "By the official numbers it falls short for ", ...names(below, 3), "."]);
    else if (meetsRec.length) p.push([`Among the games it handles as recommended are `, ...names(meetsRec, 4), "."]);
    blocks.push({ heading: `Is the ${n} good for gaming?`, paras: p });
  }

  // What limits it
  const lim: Rich[] = [];
  if (g.memoryGB) {
    const wants = recRows.filter((x) => (x.game.recommended?.vramGB ?? 0) > g.memoryGB!);
    const m = g.memoryGB;
    lim.push([
      m >= 16 ? `Memory is not the weak spot: ${m} GB covers the highest texture settings${wants.length ? " in nearly every game" : ""} and leaves room for video work.`
        : m >= 12 ? `Its ${m} GB of memory is comfortable at 1440p. At 4K the biggest new games can fill it.`
          : m >= 10 ? `${m} GB of memory is fine for 1440p, with textures a step below the top in the largest games.`
            : m >= 8 ? `${share >= 0.75 ? "The memory runs out before the speed does" : "Watch the memory"}: ${m} GB suits 1080p, but new games at their highest texture setting can need more and then stutter.`
              : m >= 6 ? `${m} GB of memory is the limit that shows first. Keep textures on medium in games from the last few years.`
                : `With ${m} GB of memory, textures have to stay low in recent games, whatever the rest of the card could do.`,
      ...(wants.length ? [` ${wants.length === 1 ? "One popular game recommends" : `${wants.length} popular games recommend`} more, among them `, ...names(wants, 2), "."] as Rich : []),
    ]);
  }
  if (g.tdpW) lim.push([
    g.tdpW <= 75 ? `Power is easy. At ${g.tdpW} W many versions of the ${n} run from the motherboard slot without an extra cable, so it suits an old office desktop.`
      : g.tdpW <= 170 ? `It draws up to ${g.tdpW} W, which an ordinary power supply in a gaming PC can feed. Check that yours has a free graphics card connector.`
        : g.tdpW <= 260 ? `Under load the ${n} can draw ${g.tdpW} W. Compare your power supply with the wattage the card maker recommends, above all in a ready-made PC.`
          : `Plan for heat and power: ${g.tdpW} W for the card alone calls for a strong power supply and a case with good airflow. Measure the length of the card too.`,
  ]);
  if (lim.length) blocks.push({ heading: "Memory and power", paras: lim });

  // Buy, keep or replace
  // Cards from before late 2022 are hard to buy new, so they are no advice.
  const newer = GPUS.filter((x) => x.fp32Gflops && (x.launch ?? "") >= "2022-09" && (x.launch ?? "") > (g.launch ?? "") && real(x) >= real(g) * 1.5 && (x.memoryGB ?? 0) >= (g.memoryGB ?? 0));
  const up = (v: (x: Gpu) => boolean) => newer.filter(v).sort((a, b) => real(a) - real(b) || (b.launch ?? "").localeCompare(a.launch ?? ""))[0];
  const own = up((x) => x.vendor === g.vendor), rival = up((x) => x.vendor !== g.vendor && x.vendor !== "Intel");
  const move: Rich[] = [];
  if (own) move.push([share >= 0.75 ? `There is little reason to replace ${an(n)} ${n} yet. When you do, the ` : `To notice a real difference, skip the cards right above it. From ${an(n)} ${n} the `, gpuLink(own), ` (${launchYear(own)}${own.memoryGB ? `, ${own.memoryGB} GB` : ""}) is the first ${g.vendor} step that is big enough`, ...(rival ? [", and the ", gpuLink(rival, `${rival.vendor} ${rival.name}`), " is a similar move on the other side"] as Rich : []), "."]);
  else if (g.fp32Gflops) move.push([`No newer ${g.vendor} card in our data is a big step up from the ${n}, so there is nothing sensible to upgrade to yet.`]);
  const pairHit = gpuPairs(GPUS).filter((p) => p.a === g.slug || p.b === g.slug).slice(0, 2);
  if (pairHit.length) {
    const r: Rich = ["Choosing between two cards? See "];
    pairHit.forEach((p, k) => {
      const other = GPUS.find((x) => x.slug === (p.a === g.slug ? p.b : p.a));
      if (other) r.push(k ? " and " : "", { t: `${n} vs ${other.name}`, href: `/compare/gpu/${p.slug}/` });
    });
    r.push(".");
    move.push(r);
  }
  if (move.length) blocks.push({ heading: `Upgrading from the ${n}`, paras: move });

  // Numbers, in a table only
  const stack = GPUS.filter((x) => x.fp32Gflops && x.vendor === g.vendor && (g.architecture ? x.architecture === g.architecture : launchYear(x) === year)).sort((a, b) => b.fp32Gflops! - a.fp32Gflops!);
  const i = stack.findIndex((x) => x.slug === g.slug);
  if (i >= 0) {
    const near = [...new Set([stack[i - 1], g, stack[i + 1], ...similarGpus(g, 2).filter((x) => x.vendor === g.vendor), own])].filter((x): x is Gpu => !!x).sort((a, b) => b.fp32Gflops! - a.fp32Gflops!);
    if (near.length > 1) blocks.push({
      heading: `The ${n} next to its neighbours`,
      paras: [["Speed is the maker's calculated peak in teraflops. Use it to compare cards of one brand and generation; it is not a frame rate."]],
      table: { head: ["Card", "Year", "Memory", "Power", "Speed"], rows: near.map((x) => [x.name, launchYear(x) ?? "", x.memoryGB ? `${x.memoryGB} GB` : "", x.tdpW ? `${x.tdpW} W` : "", tflops(x) ?? ""]) },
    });
  }

  // FAQs
  const heavy = judged.filter((x) => HEAVY.includes(x.game.slug)).slice(0, 2);
  for (const x of heavy) faqs.push({ q: `Can the ${n} run ${x.game.name}?`, a: needsRt(x.game) && !g.rt ? `No: the game requires ray tracing hardware, and the ${n} has none.` : isRuledOut(x.game, g) ? `No: the publisher does not support this card family.` : x.rec == null ? `${x.min ? "Yes, it meets the minimum graphics card" : "Not by the official requirements"}. We can't judge the recommended level, because the ${g.vendor} card the publisher lists there isn't in our data.` : x.rec ? `Yes, and it reaches the recommended graphics card. RAM, processor and storage still have to fit.` : x.min ? `Yes. It meets the minimum graphics card but not the recommended one, so plan on lower settings.` : `Not by the official requirements: it is below the ${g.vendor} card the publisher lists as the minimum.` });
  if (own) faqs.push({ q: `What is a worthwhile upgrade from the ${n}?`, a: `Within ${g.vendor}, the ${own.name} from ${launchYear(own)}${own.tdpW && g.tdpW ? own.tdpW > g.tdpW + 25 ? `. It needs more power, ${own.tdpW} W against ${g.tdpW} W, so check the power supply first` : `. At ${own.tdpW} W it needs ${own.tdpW < g.tdpW - 25 ? "less" : "about the same"} power` : ""}.` });
  if (g.tdpW && g.tdpW > 75) faqs.push({ q: `Will my power supply handle ${an(n)} ${n}?`, a: `The card can draw ${g.tdpW} W by itself, and the processor and the rest come on top. Follow the wattage printed on the box or product page of your exact model.` });
  return { blocks, faqs };
}

/** Well-known demanding games, used for the "Can it run" questions on card pages. */
const HEAVY = ["cyberpunk-2077", "monster-hunter-wilds", "black-myth-wukong", "battlefield-6", "resident-evil-requiem"];

// ------------------------------------------------------------------ CPUs

const x3d = (c: Cpu) => /X3D/.test(c.name);

export function cpuAnalysis(c: Cpu): Analysis {
  const blocks: Block[] = [];
  const faqs: { q: string; a: string }[] = [];
  const n = c.name;
  const own = blenderCpu(c.slug);
  const score = (x: Cpu) => (own ? blenderCpu(x.slug, own.version)?.median ?? null : null);
  const kin = CPUS.filter((x) => x.slug !== c.slug && x.vendor === c.vendor && x.family === c.family && x.segment === c.segment && x.launch && c.launch && x3d(x) === x3d(c) && x.generation !== c.generation);
  const dist = (x: Cpu) => Math.abs((x.cores ?? 0) - (c.cores ?? 0));
  // Order by the generation in the model number (7800X3D comes after 5700X3D although it launched first), else by launch.
  const gen = (x: Cpu) => { const m = x.name.match(/\b(\d{4,5})/); return m ? Math.floor(+m[1] / 1000) : null; };
  const order = (a: Cpu, b: Cpu) => (gen(a) != null && gen(b) != null ? gen(a)! - gen(b)! : a.launch!.localeCompare(b.launch!));
  const prev = kin.filter((x) => order(x, c) < 0 && (x.year ?? 0) <= (c.year ?? 0)).sort((a, b) => order(b, a) || dist(a) - dist(b))[0];
  const next = kin.filter((x) => order(x, c) > 0 && (x.year ?? 0) >= (c.year ?? 0)).sort((a, b) => order(b, a) || dist(a) - dist(b))[0];
  const pool = own ? CPUS.map((x) => score(x)).filter((x): x is number => x != null) : [];
  const share = own ? pool.filter((x) => x < own.median).length / pool.length : null;
  const cores = c.cores ?? 0;
  const laptop = c.segment === "laptop";

  // Verdict
  const v: Rich[] = [];
  const era = c.year ? ` from ${c.year}` : "";
  if (c.segment === "soc") v.push([`The ${n} is a complete chip for Macs and iPads, so you choose it with the device and can't add or swap it later. ${cores >= 12 ? "Its core count is aimed at video, code and 3D work" : "It is built for everyday work and light creative jobs"}.`]);
  else if (x3d(c)) v.push([`If games come first, this is the kind of processor to buy. The ${n} has extra cache stacked on the chip${c.l3MB ? `, ${c.l3MB} MB in all` : ""}, and that helps most games more than extra cores do.${cores >= 12 ? ` With ${cores} cores it is also strong at rendering and compiling.` : ` For rendering all day, a chip with more cores is the better buy.`}`]);
  else if (laptop) v.push([`The ${n} is a laptop processor${era}. ${cores >= 14 ? "It is meant for heavier work, and in a thin case it slows down sooner than in a thick one" : cores >= 8 ? "It has enough cores for work, study and gaming next to a separate graphics chip" : "It suits everyday work and study"}. How fast it feels depends on the cooling and power limit the laptop maker chose.`]);
  else if (cores >= 16) v.push([`Buy the ${n} for work, not just for games. Its ${cores} cores pay off in video export, 3D rendering and compiling code; games rarely use more than eight of them well.`]);
  else if (cores >= 10) v.push([`The ${n}${era} is an all-rounder: enough fast cores for games, with spare ones for streaming, editing or a crowded desktop.`]);
  else if (cores >= 8) v.push([`Eight cores are plenty for gaming, and the ${n}${era} rarely needs more unless you render or compile for a living.`]);
  else if (cores === 6) v.push([`${(c.year ?? 0) >= 2022 ? `For a gaming PC on a budget the ${n} makes sense` : `The ${n} still does its job in a gaming PC`}: six cores are enough for current games, and the graphics card decides most of the frame rate.`]);
  else if (cores) v.push([`With ${cores} cores the ${n} is fine for browsing, office work and older games. Newer games can stutter on it, however good the graphics card is.`]);
  if (share != null && c.segment !== "soc") v.push([share >= 0.9 ? "In all-core work such as rendering it is among the fastest chips we list." : share >= 0.65 ? "In all-core work such as rendering it beats most of the chips we list." : share >= 0.35 ? "For rendering and other all-core work it lands in the middle of the chips we list." : "For rendering and other all-core work, most chips we list are quicker.", ` That says little about games: there the speed of a few cores${x3d(c) ? " and the big cache" : ""} matters more.`]);
  if (c.hasIgpu === false) v.push([`One trap: the ${n} has no graphics of its own, so the PC shows no picture until a graphics card is fitted.`]);
  if (v.length) blocks.push({ heading: c.segment === "soc" ? `What the ${n} is made for` : `Is the ${n} good for gaming and work?`, paras: v });

  // Older and newer relatives
  const versus = (a: Cpu, b: Cpu) => {
    const bits: string[] = [];
    if (a.cores && b.cores && a.cores !== b.cores) bits.push(`${a.cores} cores instead of ${b.cores}`);
    if (a.l3MB && b.l3MB && Math.abs(a.l3MB / b.l3MB - 1) >= 0.25) bits.push(`${a.l3MB > b.l3MB ? "more" : "less"} cache`);
    if (a.tdpW && b.tdpW && Math.abs(a.tdpW / b.tdpW - 1) >= 0.25) bits.push(`a ${a.tdpW > b.tdpW ? "higher" : "lower"} power rating`);
    const bp = blenderPair("cpu", a.slug, b.slug);
    const p = bp ? pctMore(bp.a.median, bp.b.median) : null;
    const speed = p == null ? "" : p >= 60 ? "Rendering is far quicker" : p >= 25 ? "Rendering is clearly quicker" : p >= 8 ? "Rendering is a little quicker" : p > -8 ? "Rendering speed is about the same" : "Rendering is slower";
    return { bits, speed, p };
  };
  const board = (a: Cpu, b: Cpu) => (a.segment !== "desktop" || !a.socket || !b.socket ? "" : a.socket === b.socket ? `Both use socket ${a.socket}, so the motherboard can often stay after a BIOS update.` : `The socket changes from ${a.socket} to ${b.socket}, so a swap also means a new motherboard.`);
  const fam: Rich[] = [];
  if (prev) { const d = versus(c, prev); fam.push([`Coming from the `, cpuLink(prev), `? ${d.speed ? `${d.speed} on the ${n}` : `The ${n} is the newer design`}${d.bits.length ? `, and you get ${list(d.bits)}` : ""}. ${board(prev, c)}`.trim()]); }
  if (next) { const d = versus(next, c); fam.push([`The latest ${c.family} we list is the `, cpuLink(next), next.year ? ` from ${next.year}` : "", d.bits.length ? `, with ${list(d.bits)}` : "", `. ${d.speed ? `${d.speed} on it. ` : ""}${board(c, next)}`.trimEnd()]); }
  if (fam.length) blocks.push({ heading: prev && next ? `The ${n} against older and newer ${c.family} chips` : prev ? `Is the ${n} worth it over the last one?` : `Is there a newer ${c.family}?`, paras: fam });

  // Upgrades. The scores we have measure rendering, so say so, and never offer a chip without stacked cache as a gaming upgrade to an X3D.
  const better = (x: Cpu) => !!own && x.slug !== c.slug && x.segment === c.segment && (x.year ?? 0) >= (c.year ?? 0) && (x.cores ?? 0) >= cores && (score(x) ?? 0) >= own.median * 1.25;
  const least = (xs: Cpu[]) => xs.filter((x) => better(x) && (x3d(c) || !x3d(x)) && !/\dG$/.test(x.name)).sort((a, b) => score(a)! - score(b)!)[0];
  const picks: Cpu[] = [];
  if (c.segment === "desktop" && own) {
    const p: Rich[] = [];
    const same = c.socket ? CPUS.filter((x) => x.socket === c.socket && x.slug !== c.slug) : [];
    const game = !x3d(c) ? same.filter((x) => x3d(x) && (x.year ?? 0) >= (c.year ?? 0) && (x.cores ?? 0) >= Math.min(cores, 8)).sort((a, b) => (a.cores ?? 0) - (b.cores ?? 0) || (b.year ?? 0) - (a.year ?? 0) || (score(b) ?? 0) - (score(a) ?? 0))[0] : undefined;
    const work = least(same);
    if (game) { picks.push(game); p.push([`For games, look at the `, cpuLink(game), `. It fits the same ${c.socket} socket and has the large stacked cache that games like.`]); }
    if (x3d(c)) p.push([`For games there is no need to move on from the ${n} on core count alone. More cores without the stacked cache can even be a step back.`]);
    if (work && work !== game) { picks.push(work); p.push([`For rendering, exporting and compiling, the `, cpuLink(work), ` is the nearest clear step up on ${c.socket}${work.cores !== c.cores ? `, with ${work.cores} cores` : ""}.`]); }
    if (!work && !game) {
      const o = least(CPUS.filter((x) => x.socket !== c.socket && x.vendor !== "Apple"));
      if (o) { picks.push(o); p.push([`Nothing on socket ${c.socket ?? "of this chip"} in our data is a clear step up, so the next upgrade means a new motherboard, and often new RAM. The `, cpuLink(o), ` is the nearest one that is clearly quicker at all-core work.`]); }
      else p.push([`Nothing we list is a clear step up from the ${n} in all-core work.`]);
    }
    if (!x3d(c)) p.push([cores >= 6 && (c.year ?? 0) >= 2020 ? `If your goal is a higher frame rate, check the graphics card before you replace the ${n}. At 1440p and above it is nearly always the part that limits.` : `In a gaming PC with a recent graphics card, a chip of this age or size can be the part that holds it back.`]);
    if (p.length) blocks.push({ heading: `Upgrading from the ${n}`, paras: p });
  } else if (laptop) blocks.push({ heading: "Can you upgrade it?", paras: [[`No. Like nearly all laptop processors, the ${n} is soldered to the board. More RAM or a larger SSD, where the laptop allows it, is what you can still change.`]] });

  // The figures, in a table only
  const rows = [...new Set([prev, c, next, ...picks])].filter((x): x is Cpu => !!x);
  if (rows.length > 1) blocks.push({
    heading: `The ${n} in numbers`,
    paras: own ? [[`The last column is the median Blender ${own.version} score that users submitted. Higher is faster at rendering; it is not a gaming score.`]] : [],
    table: {
      head: ["Processor", "Year", "Cores / threads", "Cache", "Top clock", "Power", ...(own ? ["Blender"] : [])],
      rows: rows.map((x) => [x.name, String(x.year ?? ""), x.cores ? `${x.cores}${x.threads ? ` / ${x.threads}` : ""}` : "", x.l3MB ? `${x.l3MB} MB` : "", ghz(x.maxGhz) ?? "", x.tdpW ? `${x.tdpW} W` : "", ...(own ? [score(x) ? fmt(score(x)!) : ""] : [])]),
    },
  });

  const pairHit = CPU_PAIRS.filter((p) => p.a === c.slug || p.b === c.slug).slice(0, 3);
  if (pairHit.length) {
    const r: Rich = [`Still deciding? Compare `];
    pairHit.forEach((p, k) => {
      const o = CPUS.find((x) => x.slug === (p.a === c.slug ? p.b : p.a));
      if (o) r.push(k ? ", " : "", { t: `${n} vs ${o.name}`, href: `/compare/cpu/${p.slug}/` });
    });
    r.push(".");
    blocks.push({ heading: "Direct comparisons", paras: [r] });
  }

  // FAQs (the page adds the plain spec questions)
  if (prev && c.segment === "desktop" && prev.socket && c.socket) faqs.push({ q: `Can I put the ${n} in a board that runs ${an(prev.name)} ${prev.name}?`, a: prev.socket === c.socket ? `The socket is the same (${c.socket}), so often yes. Look up your board on its maker's support page, because it needs a BIOS version that knows the ${n}.` : `No. The ${prev.name} uses ${prev.socket} and the ${n} uses ${c.socket}.` });
  if (c.segment === "desktop" && c.tdpW) faqs.push({ q: `What cooler does the ${n} need?`, a: (c.turboPowerW ?? c.tdpW) >= 170 ? `A strong one: a large tower cooler or liquid cooling. The chip is rated for ${c.turboPowerW && c.turboPowerW > c.tdpW ? `up to ${c.turboPowerW} W when it boosts` : `${c.tdpW} W`}, and a small cooler makes it slow down.` : (c.turboPowerW ?? c.tdpW) >= 100 ? `A decent tower cooler. The rating is ${c.turboPowerW && c.turboPowerW > c.tdpW ? `up to ${c.turboPowerW} W when it boosts` : `${c.tdpW} W`}, more than most small coolers handle quietly.` : `Nothing special. At ${c.turboPowerW && c.turboPowerW > c.tdpW ? c.turboPowerW : c.tdpW} W a simple tower cooler keeps it cool and quiet.` });
  return { blocks, faqs };
}

export const richToPlain = plain;

// ------------------------------------------------------------------ compare pairs

type Metric = {
  label: string; a: number | null | undefined; b: number | null | undefined; higher: boolean; unit?: string; d?: number;
  /** A speed: two values that sameSpeed() calls the same are level, so this line agrees with the text above it. */
  speed?: boolean;
  /** What the figure is measured on, after the numbers. */
  scale?: string;
};

/** One "who wins at what" sentence for a pair page, from the same data as the spec table and the lines above it. */
function verdict(A: string, B: string, ms: Metric[]) {
  const aWins: string[] = [], bWins: string[] = [], level: string[] = [];
  for (const m of ms) {
    if (m.a == null || m.b == null) continue;
    const f = (v: number) => `${fmt(v, m.d ?? 0)}${m.unit ?? ""}`;
    const name = m.higher ? m.label : `a lower ${m.label}`;
    const scale = m.scale ? `, ${m.scale}` : "";
    if (f(m.a) === f(m.b)) level.push(`${m.label} (${f(m.a)}${scale})`);
    else if (m.speed && sameSpeed(m.a, m.b)) level.push(`${m.label} (${f(m.a)} and ${f(m.b)}${scale})`);
    else if ((m.a > m.b) === m.higher) aWins.push(`${name} (${f(m.a)} against ${f(m.b)}${scale})`);
    else bWins.push(`${name} (${f(m.b)} against ${f(m.a)}${scale})`);
  }
  const parts: string[] = [];
  if (aWins.length) parts.push(`the ${A} comes out ahead on ${list(aWins)}`);
  if (bWins.length) parts.push(`the ${B} comes out ahead on ${list(bWins)}`);
  if (!parts.length && !level.length) return null;
  return `Who wins at what, on these figures: ${parts.length ? parts.join(", while ") : "neither chip leads on any listed figure"}${level.length ? `; they are about level on ${list(level)}` : ""}. Where one side is better on price or power but behind on speed, which one wins depends on what you value, and none of this replaces testing in your own software.`;
}

export function cpuPairVerdict(a: Cpu, b: Cpu) {
  const bp = blenderPair("cpu", a.slug, b.slug);
  return verdict(a.name, b.name, [
    { label: "core count", a: a.cores, b: b.cores, higher: true },
    { label: "thread count", a: a.threads, b: b.threads, higher: true },
    { label: "L3 cache", a: a.l3MB, b: b.l3MB, higher: true, unit: " MB" },
    { label: "boost clock", a: a.maxGhz, b: b.maxGhz, higher: true, unit: " GHz", d: 2 },
    { label: "Blender median", a: bp?.a.median, b: bp?.b.median, higher: true, speed: true },
    { label: "rated power", a: a.tdpW, b: b.tdpW, higher: false, unit: " W" },
    { label: "launch price", a: a.msrpUsd, b: b.msrpUsd, higher: false, unit: " USD" },
  ]);
}

export function gpuPairVerdict(a: Gpu, b: Gpu) {
  const bp = blenderPair("gpu", a.slug, b.slug);
  const ppw = (g: Gpu) => (g.perf && g.tdpW ? (g.perf * 100) / g.tdpW : null);
  return verdict(a.name, b.name, [
    { label: "estimated gaming speed", a: a.perf, b: b.perf, higher: true, speed: true, scale: "where an RTX 5090 is 100" },
    { label: "video memory", a: a.memoryGB, b: b.memoryGB, higher: true, unit: " GB" },
    { label: "memory bandwidth", a: a.bandwidthGBs, b: b.bandwidthGBs, higher: true, unit: " GB/s" },
    { label: "Blender median", a: bp?.a.median, b: bp?.b.median, higher: true, speed: true },
    { label: "gaming speed per 100 W", a: ppw(a), b: ppw(b), higher: true, d: 1 },
    { label: "board power", a: a.tdpW, b: b.tdpW, higher: false, unit: " W" },
    { label: "launch price", a: a.msrpUsd, b: b.msrpUsd, higher: false, unit: " USD" },
  ]);
}
