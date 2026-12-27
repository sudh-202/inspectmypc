import lite from "@/data/gpus-lite.json";

export interface LiteGpu {
  slug: string;
  name: string;
  vendor: string;
  fp32Gflops: number | null;
  perf: number | null;
  rt: boolean;
  architecture: string | null;
  memoryGB: number | null;
  aliases: string[];
}

export interface GpuMatch {
  gpu: LiteGpu;
  /** The renderer string names a laptop part; the database entry is the desktop card. */
  laptopVariant: boolean;
}

const GPUS = lite as LiteGpu[];

function norm(s: string) {
  return " " + s.toLowerCase().replace(/\(tm\)|\(r\)|®|™/g, "").replace(/[^a-z0-9]+/g, " ").trim() + " ";
}

const INDEX = GPUS.flatMap((g) => [g.name, ...g.aliases].map((a) => ({ key: norm(a), g })))
  .filter((x) => x.key.trim().length >= 4)
  .sort((a, b) => b.key.length - a.key.length);

/** Match a WebGL renderer name to a GPU in our database. Longest alias wins, so "RTX 3060 Ti" beats "RTX 3060". */
export function matchGpu(renderer: string | null): GpuMatch | null {
  if (!renderer) return null;
  const n = norm(renderer);
  for (const { key, g } of INDEX) {
    if (n.includes(key)) {
      const laptopVariant = / (laptop|mobile|max q|notebook) /.test(n) && !/ (laptop|mobile|max q) /.test(key);
      return { gpu: g, laptopVariant };
    }
  }
  return null;
}

export function allGpus(): LiteGpu[] {
  return GPUS;
}
