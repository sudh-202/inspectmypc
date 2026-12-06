export interface Badge { src: string; alt: string }

const B = "/images/brands/";

// Ordered: first match wins. Files live in public/images/brands/ (see SOURCES.md).
// Ryzen 3/5/7/9 tier badges are not on Wikimedia Commons, so all Ryzen share one logo.
const RULES: Array<[RegExp, string, string]> = [
  // Intel CPUs
  [/core\s*ultra\s*9/i, "intel-core-ultra-9.webp", "Intel Core Ultra 9"],
  [/core\s*ultra\s*7/i, "intel-core-ultra-7.webp", "Intel Core Ultra 7"],
  [/core\s*ultra\s*5/i, "intel-core-ultra-5.webp", "Intel Core Ultra 5"],
  [/core\s*i9/i, "intel-core-i9.webp", "Intel Core i9"],
  [/core\s*i7/i, "intel-core-i7.webp", "Intel Core i7"],
  [/core\s*i5/i, "intel-core-i5.webp", "Intel Core i5"],
  [/core\s*i3/i, "intel-core-i3.webp", "Intel Core i3"],
  [/core\s*7\b/i, "intel-core-7.webp", "Intel Core 7"],
  [/pentium/i, "intel-pentium.webp", "Intel Pentium"],
  [/celeron/i, "intel-celeron.webp", "Intel Celeron"],
  [/xeon/i, "intel-xeon.webp", "Intel Xeon"],
  // AMD CPUs
  [/threadripper/i, "amd-threadripper.svg", "AMD Ryzen Threadripper"],
  [/ryzen/i, "amd-ryzen.svg", "AMD Ryzen"],
  // Others
  [/snapdragon/i, "snapdragon.svg", "Snapdragon"],
  [/\bapple\b|\bM[1-9]\b/i, "apple.svg", "Apple"],
  // GPUs
  [/geforce\s*rtx|\brtx\b/i, "nvidia-geforce-rtx.svg", "NVIDIA GeForce RTX"],
  [/geforce\s*gtx|\bgtx\b/i, "nvidia-geforce-gtx.webp", "NVIDIA GeForce GTX"],
  [/radeon/i, "amd-radeon.png", "AMD Radeon"],
  [/\barc\b/i, "intel-arc.webp", "Intel Arc"],
];

export function badgeFor(name: string, vendor = ""): Badge | null {
  void vendor;
  for (const [re, file, label] of RULES) {
    if (re.test(name)) {
      return { src: B + file, alt: `${label} badge` };
    }
  }
  return null;
}
