import Link from "@/components/Link";
import JsonLd from "./JsonLd";
import Icon from "./Icon";
import AdSlot from "./AdSlot";
import { HeroPhoto, photoForTool } from "./PageHero";
import { breadcrumbLd, faqLd, webAppLd } from "@/lib/seo";
import { TOOLS, CATEGORY_LABELS, tool as getTool } from "@/lib/site";
import { postsForTool } from "@/lib/blog";
import { GuideLinks } from "@/components/Scheduled";

export interface Faq { q: string; a: string }

/**
 * Shared shell for every tool page: H1 + intro, the live tool, a
 * "how to read your results" explainer, FAQ (with FAQPage data), and
 * related tools / guides for internal linking.
 */
export default function ToolPage(props: {
  path: string;
  h1: string;
  intro: React.ReactNode;
  children: React.ReactNode; // the client-side tool
  guide: React.ReactNode; // long-form explainer
  faqs: Faq[];
  related?: string[];
  schemaDescription: string;
}) {
  const t = getTool(props.path);
  const related = (props.related ?? []).map(getTool);
  const fallback = TOOLS.filter((x) => x.category === t.category && x.path !== t.path);
  const relatedTools = (related.length ? related : fallback).slice(0, 6);
  const posts = postsForTool(props.path).map((p) => ({ slug: p.slug, title: p.title, publishAt: p.publishAt }));
  return (
    <>
      <JsonLd
        data={[
          webAppLd({ name: t.name, description: props.schemaDescription, path: props.path }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: t.name, path: props.path },
          ]),
          faqLd(props.faqs),
        ]}
      />
      <div className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 pb-8 pt-7 sm:px-6 sm:pb-10 sm:pt-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <Link href="/" className="hover:text-ink hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{CATEGORY_LABELS[t.category]}</span>
            <span aria-hidden="true">/</span>
            <span className="text-ink">{t.name}</span>
          </nav>
          <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_17rem] lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
            <div className="min-w-0">
              <h1 className="text-[2rem] leading-[1.02] sm:text-5xl">{props.h1}</h1>
              <div className="mt-3 max-w-3xl text-lg text-muted">{props.intro}</div>
            </div>
            {/* On a phone the tool itself comes first, so the picture is left out there (lazy, so it is not loaded either). */}
            <HeroPhoto name={photoForTool(t.path)} className="hidden md:block" />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <section aria-label={t.name + " tool"}>{props.children}</section>
        <div className="mx-auto mt-10 max-w-3xl"><AdSlot slot="belowTool" /></div>
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="prose-site min-w-0">{props.guide}
          <AdSlot slot="endOfPage" />
          <h2 id="faq">Frequently asked questions</h2>
          <div className="not-prose divide-y divide-line border-y border-line">
            {props.faqs.map((f) => (
              <details key={f.q} className="group py-3.5">
                <summary className="cursor-pointer list-none font-medium [&::-webkit-details-marker]:hidden">
                  <span className="mr-2 inline-block text-accent transition-transform group-open:rotate-90">›</span>
                  {f.q}
                </summary>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </article>
        <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
          <div>
            <p className="mb-2 font-display text-sm font-extrabold">Related tools</p>
            <ul className="space-y-1">
              {relatedTools.map((r) => (
                <li key={r.path}>
                  <Link href={r.path} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-surface-2">
                    <Icon name={r.icon} className="size-4 text-accent" />
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {posts.length > 0 && (
            <GuideLinks items={posts} max={4} group="tool-guides" heading="Guides" headingClass="mb-2 font-display text-sm font-extrabold" ulClass="space-y-2" linkClass="text-sm leading-snug hover:text-accent" />
          )}
        </aside>
      </div>
    </>
  );
}
