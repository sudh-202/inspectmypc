import AdSlot from "@/components/AdSlot";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { getPosts, formatDate, CATEGORIES } from "@/lib/blog";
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
  const [lead, ...rest] = posts;
  const cats = CATEGORIES.filter((c) => posts.some((p) => p.category === c));
  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/blog/" }]),
          {
            "@type": "Blog",
            name: "InspectMyPC guides",
            url: abs("/blog/"),
            blogPost: posts.filter((p) => !p.scheduled).slice(0, 30).map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}/`), datePublished: p.date })),
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted"><Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span><span className="text-ink">Guides</span></nav>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl leading-[1.02] sm:text-6xl">Guides</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted">How to find out what&apos;s inside your computer, test that it works, and decide what to upgrade or buy next.</p>
        </div>
        <p className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold">{posts.length} guides</p>
      </div>

      {lead && (
        <Link href={`/blog/${lead.slug}/`} className="group mt-10 grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-[1.15fr_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lead.image} alt={lead.imageAlt} width={1600} height={900} className="aspect-video h-full w-full object-cover" />
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="text-sm font-semibold text-accent">{lead.category}</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight group-hover:text-accent sm:text-4xl">{lead.title}</h2>
            <p className="mt-3 text-muted">{lead.description}</p>
            <p className="mt-5 text-sm text-muted"><time dateTime={lead.date}>{formatDate(lead.date)}</time><span className="mx-1.5">/</span>{Math.max(1, Math.round(lead.words / 230))} min read</p>
          </div>
        </Link>
      )}

      <div className="mt-12">
        <BlogGrid
          cats={cats}
          posts={rest.map((p) => ({
            slug: p.slug, title: p.title, description: p.description, image: p.image, imageAlt: p.imageAlt,
            category: p.category, dateLabel: formatDate(p.date), date: p.date, minutes: Math.max(1, Math.round(p.words / 230)), scheduled: Boolean(p.scheduled),
          }))}
        />
        <AdSlot slot="listing" />
      </div>
    </div>
  );
}
