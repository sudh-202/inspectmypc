import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { getPosts, getPost } from "@/lib/blog";
import { pageMeta, breadcrumbLd, faqLd } from "@/lib/seo";
import { TOOLS, SITE_URL, abs } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug)!;
  return pageMeta({
    title: p.title,
    description: p.description,
    path: `/blog/${p.slug}/`,
    type: "article",
    publishedTime: p.date,
    modifiedTime: p.updated ?? p.date,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const tools = p.tools.map((t) => TOOLS.find((x) => x.path === t)).filter(Boolean) as typeof TOOLS;
  const more = getPosts().filter((x) => x.slug !== p.slug).slice(0, 4);
  const date = new Date(p.date + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd
        data={[
          {
            "@type": "Article",
            headline: p.title,
            description: p.description,
            datePublished: p.date,
            dateModified: p.updated ?? p.date,
            mainEntityOfPage: abs(`/blog/${p.slug}/`),
            author: { "@type": "Organization", name: "InspectMyPC", url: SITE_URL + "/" },
            publisher: { "@id": SITE_URL + "/#organization" },
            image: SITE_URL + "/og-image.png",
          },
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/blog/" }, { name: p.title, path: `/blog/${p.slug}/` }]),
          ...(p.faqs.length ? [faqLd(p.faqs)] : []),
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span>
        <Link href="/blog/" className="hover:text-ink">Guides</Link>
      </nav>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article className="min-w-0 max-w-3xl">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{p.title}</h1>
          <p className="mt-3 text-sm text-muted">InspectMyPC · <time dateTime={p.date}>{date}</time> · {Math.max(1, Math.round(p.words / 230))} min read</p>
          <div className="prose-site mt-8" dangerouslySetInnerHTML={{ __html: p.html }} />
        </article>
        <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
          {tools.length > 0 && (
            <div className="rounded-xl border border-line bg-surface p-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">Try it now</p>
              <ul className="space-y-1">
                {tools.map((t) => (
                  <li key={t.path}>
                    <Link href={t.path} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-surface-2">
                      <Icon name={t.icon} className="size-4 text-accent" />{t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">More guides</p>
            <ul className="space-y-2.5">
              {more.map((m) => <li key={m.slug}><Link href={`/blog/${m.slug}/`} className="text-sm leading-snug hover:text-accent">{m.title}</Link></li>)}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
