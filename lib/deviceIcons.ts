import type { DeviceInfo } from "./useDevice";
import { badgeFor } from "./brandBadge";
import { countryForZone } from "./tzCountry";

/** A small picture shown next to a detected value. */
export interface IconRef {
  src: string;
  alt: string;
  /** Muted text appended after the value, e.g. "Sequoia" or "India". */
  label?: string;
  /** Short pill drawn beside the icon, e.g. "M4". */
  badge?: string;
  /** Flags have no tile, just rounded corners and a ring. */
  flag?: boolean;
  /** Wordmarks and brand badges are wider than tall. */
  wide?: boolean;
}

const I = "/images/icons/";
const APPLE = "/images/brands/apple.svg";

const MAC_NAMES: Record<number, string> = {
  11: "Big Sur", 12: "Monterey", 13: "Ventura", 14: "Sonoma", 15: "Sequoia", 26: "Tahoe",
};

function macName(version: string | null): string | undefined {
  if (!version) return undefined;
  const [maj, min] = version.split(".").map((n) => parseInt(n, 10));
  if (maj === 10 && min === 15) return "Catalina";
  return MAC_NAMES[maj];
}

/** Operating system logo. Windows 10 and 11 share the current four-pane logo. */
export function osIcon(d: DeviceInfo): IconRef | null {
  const { os, osVersion } = d.ua;
  switch (os) {
    case "Windows": return { src: I + "windows.svg", alt: "Windows logo" };
    case "macOS": return { src: APPLE, alt: "Apple logo", label: macName(osVersion) };
    case "iOS":
    case "iPadOS": return { src: APPLE, alt: "Apple logo" };
    case "Android": return { src: I + "android.svg", alt: "Android logo" };
    case "ChromeOS": return { src: I + "chromeos.svg", alt: "ChromeOS logo" };
    case "Linux": {
      const ua = typeof navigator === "undefined" ? "" : navigator.userAgent;
      if (/Ubuntu/i.test(ua)) return { src: I + "ubuntu.svg", alt: "Ubuntu logo", label: "Ubuntu" };
      if (/Fedora/i.test(ua)) return { src: I + "fedora.svg", alt: "Fedora logo", label: "Fedora" };
      if (/Debian/i.test(ua)) return { src: I + "debian.svg", alt: "Debian logo", label: "Debian" };
      return { src: I + "linux.svg", alt: "Tux, the Linux mascot" };
    }
    default: return null;
  }
}

const BROWSERS: Record<string, [string, string]> = {
  Chrome: ["chrome.svg", "Chrome logo"],
  Firefox: ["firefox.svg", "Firefox logo"],
  Safari: ["safari.svg", "Safari compass"],
  Edge: ["edge.svg", "Edge logo"],
  Opera: ["opera.svg", "Opera logo"],
  Brave: ["brave.svg", "Brave logo"],
  "Samsung Internet": ["samsung.svg", "Samsung Internet logo"],
  Vivaldi: ["vivaldi.svg", "Vivaldi logo"],
};

export function browserIcon(name: string | null | undefined): IconRef | null {
  const b = name ? BROWSERS[name] : undefined;
  return b ? { src: I + b[0], alt: b[1] } : null;
}

/** Apple silicon (M1 to M4 and later) from the GPU string, or from an ARM Mac. */
export function chipIcon(d: DeviceInfo): IconRef | null {
  const gpu = d.gpu.cleanName ?? d.gpu.renderer ?? "";
  const m = gpu.match(/\bApple (M\d+)(?: (Pro|Max|Ultra))?/i);
  if (m) return { src: APPLE, alt: "Apple silicon", badge: [m[1].toUpperCase(), m[2]].filter(Boolean).join(" ") };
  if (d.ua.os === "macOS" && /arm/i.test(d.ua.architecture ?? "")) return { src: APPLE, alt: "Apple silicon", badge: "Apple silicon" };
  return null;
}

/** ARM wordmark or a neutral chip glyph for x86-64. Takes the text from `archLabel`. */
export function archIcon(archLabel: string | null | undefined): IconRef | null {
  if (!archLabel) return null;
  if (/arm/i.test(archLabel)) return { src: I + "arm.svg", alt: "Arm logo", wide: true };
  if (/x86|x64|amd64/i.test(archLabel)) return { src: I + "chip.svg", alt: "x86 processor chip" };
  return null;
}

/** Brand badge (Intel, AMD, NVIDIA, Apple, Snapdragon) for a GPU name. */
export function gpuIcon(name: string | null | undefined): IconRef | null {
  const b = name ? badgeFor(name) : null;
  return b ? { src: b.src, alt: b.alt, wide: true } : null;
}

let names: Intl.DisplayNames | null | undefined;

/** Country flag for an IANA time zone such as "Asia/Calcutta". */
export function flagFor(timezone: string | null | undefined): IconRef | null {
  const cc = countryForZone(timezone);
  if (!cc) return null;
  if (names === undefined) {
    try { names = new Intl.DisplayNames(["en"], { type: "region" }); } catch { names = null; }
  }
  let country: string | undefined;
  try { country = names?.of(cc.toUpperCase()); } catch { country = undefined; }
  return { src: `/images/flags/${cc}.svg`, alt: country ? `Flag of ${country}` : "Country flag", label: country, flag: true };
}
