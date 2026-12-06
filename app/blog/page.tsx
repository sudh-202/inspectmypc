import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { getPosts, formatDate, CATEGORIES } from "@/lib/blog";
import { pageMeta, breadcrumbLd } from "@/lib/seo";
import { abs } from "@/lib/site";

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
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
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
      <h1 className="text-4xl leading-[1.02] sm:text-6xl">Guides</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">How to find out what&apos;s inside your computer, test that it works, and decide what to upgrade or buy next.</p>
      {cats.length > 1 && (
        <ul className="mt-6 flex flex-wrap gap-2 text-sm">
          {cats.map((c) => (
            <li key={c}><a href={`#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="inline-block rounded-full border-2 border-ink bg-surface px-3.5 py-1 font-semibold hover:bg-signal hover:text-signal-ink hover:text-accent">{c}</a></li>
          ))}
        </ul>
      )}

      {lead && (
        <Link href={`/blog/${lead.slug}/`} className="group mt-10 grid gap-6 rounded-3xl border-2 border-ink bg-surface p-4 shadow-[6px_6px_0_0_var(--ink)] sm:p-5 md:grid-cols-[1.15fr_1fr] md:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lead.image} alt={lead.imageAlt} width={1600} height={900} className="aspect-video w-full rounded-2xl border-2 border-ink object-cover" />
          <div>
            <p className="text-sm text-muted">{lead.category} <span className="mx-1.5">/</span> <time dateTime={lead.date}>{formatDate(lead.date)}</time></p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight group-hover:underline">{lead.title}</h2>
            <p className="mt-2 text-muted">{lead.description}</p>
            <p className="mt-3 text-sm text-muted">{Math.max(1, Math.round(lead.words / 230))} min read</p>
          </div>
        </Link>
      )}

      {cats.map((c) => {
        const list = rest.filter((p) => p.category === c);
        if (!list.length) return null;
        return (
          <section key={c} id={c.toLowerCase().replace(/[^a-z]+/g, "-")} className="mt-14 scroll-mt-20">
            <h2 className="border-b-2 border-ink pb-2 text-2xl font-extrabold">{c}</h2>
            <ul className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}/`} className="group block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.imageAlt} width={1600} height={900} loading="lazy" className="aspect-video w-full rounded-2xl border-2 border-ink object-cover" />
                    <h3 className="mt-3 font-display text-[1.1rem] font-extrabold leading-snug group-hover:underline">{p.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-muted">{p.description}</p>
                    <p className="mt-1.5 text-xs text-muted">
                      {p.scheduled ? <span className="text-warn">Scheduled for {formatDate(p.date)}</span> : <time dateTime={p.date}>{formatDate(p.date)}</time>}
                      <span className="mx-1.5">/</span>{Math.max(1, Math.round(p.words / 230))} min read
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
