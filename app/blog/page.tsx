import AdSlot from "@/components/AdSlot";
import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import { getPosts, formatDate, CATEGORIES } from "@/lib/blog";
import { GuideCount } from "@/components/Scheduled";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { abs } from "@/lib/site";
import BlogGrid from "@/components/BlogGrid";

export const metadata = pageMeta({
  title: "PC Hardware Guides: Specs, Benchmarks, Gaming and Consoles",
  description: "Plain-English guides to checking your PC specs, reading benchmarks, fixing slow hardware, choosing upgrades and comparing gaming PCs with consoles.",
  path: "/blog/",
});

export default function Page() {
  const posts = getPosts();
  const cats = CATEGORIES.filter((c) => posts.some((p) => p.category === c));
  // Structured data lists only guides that are already live at build time, so it never names a scheduled URL.
  const builtAt = new Date().toISOString();
  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/blog/" }]),
          {
            "@type": "Blog",
            name: "InspectMyPC guides",
            url: abs("/blog/"),
            blogPost: posts.filter((p) => p.publishAt <= builtAt).slice(0, 30).map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}/`), datePublished: p.date })),
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span><span className="text-ink">Guides</span></nav>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl leading-[1.02] sm:text-6xl">Guides</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted">How to find out what&apos;s inside your computer, test that it works, and decide what to upgrade or buy next.</p>
        </div>
        <p className="text-sm text-muted"><GuideCount items={posts.map((p) => ({ publishAt: p.publishAt }))} /> guides</p>
      </div>

      <div className="mt-8">
        <BlogGrid
          cats={cats}
          posts={posts.map((p) => ({
            slug: p.slug, title: p.title, description: p.description, image: p.image, imageAlt: p.imageAlt,
            category: p.category, dateLabel: formatDate(p.date), date: p.date, minutes: Math.max(1, Math.round(p.words / 230)), publishAt: p.publishAt,
            find: [p.title, ...p.searchNames, [p.title, p.category, ...p.searchNames, ...p.keywords, p.description].join(" ")],
          }))}
        />
        <AdSlot slot="listing" />
      </div>
    </div>
  );
}
