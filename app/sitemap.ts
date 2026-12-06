import type { MetadataRoute } from "next";
import { TOOLS, abs } from "@/lib/site";
import { getPosts } from "@/lib/blog";
import { GPUS, GAMES } from "@/lib/gpuData";

export const dynamic = "force-static";

// Every URL here is a final 200 URL with a trailing slash, matching its canonical.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-05");
  const posts = getPosts();
  return [
    { url: abs("/"), lastModified: now, priority: 1 },
    ...TOOLS.map((t) => ({ url: abs(t.path), lastModified: now, priority: 0.9 })),
    { url: abs("/gpu/"), lastModified: now, priority: 0.7 },
    ...GPUS.map((g) => ({ url: abs(`/gpu/${g.slug}/`), lastModified: now, priority: 0.5 })),
    { url: abs("/can-my-gpu-run/"), lastModified: now, priority: 0.7 },
    ...GAMES.map((g) => ({ url: abs(`/can-my-gpu-run/${g.slug}/`), lastModified: new Date(g.fetched), priority: 0.5 })),
    { url: abs("/blog/"), lastModified: now, priority: 0.7 },
    ...posts.map((p) => ({ url: abs(`/blog/${p.slug}/`), lastModified: new Date(p.updated ?? p.date), priority: 0.7 })),
    ...["/about/", "/contact/", "/privacy/", "/terms/"].map((p) => ({ url: abs(p), lastModified: now, priority: 0.2 })),
  ];
}
