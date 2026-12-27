import { gpuBySlug, type Gpu } from "@/lib/gpuData";

/** Helpers shared by the page texts for games, graphics cards and processors. */

export const list = (xs: string[], word = "and") => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ${word} ${xs[xs.length - 1]}`);
/** Model names are read letter by letter: an RTX, an RX, an NVIDIA, an Arc, but a GTX, a Ryzen. */
export const an = (w: string) => (/^(?:[aeiou]|8|11\b|18\b|R[TX]|NVIDIA|HD|R\d)/i.test(w) && !/^(?:Ryzen|Radeon)/.test(w) ? "an" : "a");

export type Class = "entry-level" | "mid-range" | "upper mid-range" | "high-end";
export const short = (n: string) => n.replace(/^(?:GeForce|Radeon)\s+(?=GTX|RTX|GT |RX|R\d|HD|VII|Vega)/, "").replace(/\bR([79]) (\d{3})x\b/, "R$1 $2X").replace(/\s\d+\s?GB$/i, "");

/** Where the maker placed the card, read from its model number. */
export function classOf(n: string): Class | null {
  let m = n.match(/(?:GTX|RTX|GT|GeForce)\s?\d{1,2}([3-9])0\b/);
  if (m) return +m[1] <= 5 ? "entry-level" : +m[1] === 6 ? "mid-range" : +m[1] === 7 ? "upper mid-range" : "high-end";
  m = n.match(/RX [5-7]([3-9])\d0/);
  if (m) return +m[1] <= 5 ? "entry-level" : +m[1] === 6 ? "mid-range" : +m[1] === 7 ? "upper mid-range" : "high-end";
  m = n.match(/RX 90([567])0/);
  if (m) return m[1] === "5" ? "entry-level" : m[1] === "6" ? "mid-range" : "upper mid-range";
  m = n.match(/RX [45]([4-9])0/);
  if (m) return +m[1] <= 6 ? "entry-level" : "mid-range";
  m = n.match(/Arc [AB]([357])/);
  if (m) return m[1] === "3" ? "entry-level" : "mid-range";
  if (/HD 7[89]|R9 (?:27|28|37|38)/i.test(n)) return "mid-range";
  if (/R9 (?:29|39)|Vega 64|VII/i.test(n)) return "high-end";
  if (/Vega 56/.test(n)) return "upper mid-range";
  if (/HD 77|R7 /i.test(n)) return "entry-level";
  return null;
}

/**
 * Gaming speed (`perf`) on a teraflop-like scale, for picking example cards and sorting games into light and heavy.
 * Never shown.
 */
export function real(g: Gpu) {
  return (g.perf ?? 0) * 290;
}

export const NEWER = ["geforce-rtx-3050", "geforce-rtx-5050", "geforce-rtx-4060", "geforce-rtx-5060", "geforce-rtx-4070", "geforce-rtx-5070", "geforce-rtx-4070-ti-super", "geforce-rtx-5080", "radeon-rx-6600", "radeon-rx-7600", "radeon-rx-7700-xt", "radeon-rx-7800-xt", "radeon-rx-7900-xt"]
  .map((s) => gpuBySlug(s)).filter((g): g is Gpu => !!g);
