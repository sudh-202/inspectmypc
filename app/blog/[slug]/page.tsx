import AdSlot from "@/components/AdSlot";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import GuideGames from "@/components/game/GuideGames";
import { getPosts, getPost, relatedPosts, categoryNeighbours, formatDate } from "@/lib/blog";
import { pageMeta, breadcrumbLd, faqLd } from "@/lib/seo";
import { AUTHOR_NAME, TOOLS, SITE_URL, abs } from "@/lib/site";
import { GuideLinks } from "@/components/Scheduled";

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
    publishedTime: p.publishAt,
    modifiedTime: p.updated ?? p.date,
    image: { url: p.image, width: 1600, height: 900, alt: p.imageAlt },
    keywords: p.keywords,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const tools = p.tools.map((t) => TOOLS.find((x) => x.path === t)).filter(Boolean) as typeof TOOLS;
  const more = relatedPosts(p).map((m) => ({ slug: m.slug, title: m.title, publishAt: m.publishAt }));
  const next = categoryNeighbours(p).map((m) => ({ slug: m.slug, title: m.title, publishAt: m.publishAt }));
  const credits = p.imageCredits ?? [];
  const mins = Math.max(1, Math.round(p.words / 230));
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <JsonLd
        data={[
          {
            "@type": "Article",
            headline: p.title,
            description: p.description,
            datePublished: p.publishAt,
            dateModified: p.updated ?? p.publishAt,
            mainEntityOfPage: abs(`/blog/${p.slug}/`),
            articleSection: p.category,
            wordCount: p.words,
            author: { "@type": "Organization", name: AUTHOR_NAME, url: SITE_URL + "/about/" },
            publisher: { "@id": SITE_URL + "/#organization" },
            image: { "@type": "ImageObject", url: SITE_URL + p.image, width: 1600, height: 900 },
          },
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/blog/" }, { name: p.title, path: `/blog/${p.slug}/` }]),
          ...(p.faqs.length ? [faqLd(p.faqs)] : []),
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link><span className="mx-2">/</span>
        <Link href="/blog/" className="hover:text-ink">Guides</Link><span className="mx-2">/</span>
        <span className="text-ink">{p.category}</span>
      </nav>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article className="min-w-0 max-w-3xl">
          <h1 className="text-[2rem] leading-[1.05] sm:text-5xl">{p.title}</h1>
          <p className="mt-3 text-lg text-muted">{p.description}</p>
          <p className="mt-4 text-sm text-muted">
            By <Link href="/about/" className="underline hover:text-ink">{AUTHOR_NAME}</Link> <span className="mx-1.5">/</span> <time dateTime={p.date}>{formatDate(p.date)}</time>
            {p.updated && p.updated !== p.date && <> <span className="mx-1.5">/</span> updated <time dateTime={p.updated}>{formatDate(p.updated)}</time></>}
            <span className="mx-1.5">/</span> {mins} min read
          </p>
          <figure className="mt-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={p.imageAlt} width={1600} height={900} fetchPriority="high" className="aspect-video w-full rounded-md object-cover" />
            {credits.length > 0 && (
              <figcaption className="mt-2 text-sm text-muted">
                {credits.length > 1 ? "Photos: " : "Photo: "}
                {credits.map((c, i) => (
                  <span key={c.page}>{i > 0 && "; "}<a href={c.page} className="underline hover:text-ink">{c.author}</a>, {c.licence}</span>
                ))}
              </figcaption>
            )}
          </figure>
          {p.toc.length >= 3 && (
            <nav aria-label="Table of contents" className="mt-8 rounded-xl border border-line bg-surface p-4 sm:p-5 lg:hidden">
              <p className="text-[0.95rem] font-semibold">In this guide</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-[0.95rem] marker:text-muted">
                {p.toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="hover:text-accent">{t.text}</a></li>)}
                {p.faqs.length > 0 && <li><a href="#faq" className="hover:text-accent">FAQ</a></li>}
              </ol>
            </nav>
          )}
          <GuideGames slugs={p.games} guide={p.slug} />
          {(() => {
            // The first ad comes after the opening section, the second about halfway and never in the section right after.
            const idx = [...p.html.matchAll(/<h2[ >]/g)].map((m) => m.index!);
            const first = idx.findIndex((i) => i > 0);
            const start = first < 0 ? p.html.length : idx[first];
            const half = Math.floor(idx.length / 2);
            const cut = idx.length >= 4 && half >= first + 2 ? idx[half] : p.html.length;
            return (
              <>
                <div className="prose-site mt-8" dangerouslySetInnerHTML={{ __html: p.html.slice(0, start) }} />
                <AdSlot slot="intro" />
                {start < p.html.length && <div className="prose-site mt-9" dangerouslySetInnerHTML={{ __html: p.html.slice(start, cut) }} />}
                {cut < p.html.length && (
                  <>
                    <AdSlot slot="inArticle" />
                    <div className="prose-site mt-9" dangerouslySetInnerHTML={{ __html: p.html.slice(cut) }} />
                  </>
                )}
              </>
            );
          })()}
          <AdSlot slot="endOfPage" />
          {tools.length > 0 && (
            <div className="mt-12 rounded-xl border border-line bg-surface p-4 sm:p-5">
              <p className="text-[0.95rem] font-semibold">Try it on your own PC</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {tools.map((t) => (
                  <li key={t.path}>
                    <Link href={t.path} className="group flex items-start gap-3 rounded-lg border border-line bg-bg/60 p-3 hover:border-accent">
                      <Icon name={t.icon} className="mt-0.5 size-5 shrink-0 text-accent" />
                      <span><span className="block text-sm font-medium group-hover:text-accent">{t.name}</span><span className="block text-sm text-muted">{t.blurb}</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <GuideLinks as="section" items={next} max={3} group="category-next" heading={`More guides: ${p.category}`} wrapperClass="mt-10" headingClass="mb-3 text-[0.95rem] font-semibold" ulClass="space-y-2.5" linkClass="text-[0.95rem] hover:text-accent" />
        </article>
        <aside className="hidden space-y-8 lg:sticky lg:top-20 lg:block lg:max-h-[calc(100vh-6rem)] lg:self-start lg:overflow-y-auto">
          {p.toc.length >= 3 && (
            <nav aria-label="Table of contents">
              <p className="mb-2 text-sm font-semibold">In this guide</p>
              <ol className="space-y-1.5 border-l border-line text-sm">
                {p.toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-3 leading-snug text-muted hover:border-accent hover:text-ink">{t.text}</a></li>)}
                {p.faqs.length > 0 && <li><a href="#faq" className="-ml-px block border-l border-transparent pl-3 text-muted hover:border-accent hover:text-ink">FAQ</a></li>}
              </ol>
            </nav>
          )}
          <GuideLinks items={more} max={4} group="related-aside" heading="Related guides" headingClass="mb-2 text-sm font-semibold" ulClass="space-y-2.5" linkClass="text-sm leading-snug text-muted hover:text-accent" />
        </aside>
      </div>
      <GuideLinks as="section" items={more} max={4} group="related-bottom" heading="Related guides" wrapperClass="mt-16 border-t border-line pt-8 lg:hidden" headingClass="mb-3 text-sm font-semibold" ulClass="space-y-2.5" linkClass="text-[0.95rem] hover:text-accent" />
    </div>
  );
}
