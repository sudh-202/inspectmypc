import Link from "next/link";
import JsonLd from "./JsonLd";
import Icon from "./Icon";
import { breadcrumbLd, faqLd, webAppLd } from "@/lib/seo";
import { TOOLS, tool as getTool } from "@/lib/site";
import { postsForTool } from "@/lib/blog";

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
  const posts = postsForTool(props.path).slice(0, 4);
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
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{t.name}</span>
        </nav>
        <div className="flex items-start gap-4">
          <span className="mt-1 hidden rounded-xl bg-accent-soft p-2.5 text-accent sm:block">
            <Icon name={t.icon} className="size-6" />
          </span>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{props.h1}</h1>
            <div className="mt-3 max-w-3xl text-lg text-muted">{props.intro}</div>
          </div>
        </div>
        <section aria-label={t.name + " tool"} className="mt-8">{props.children}</section>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="prose-site min-w-0">{props.guide}
          <h2 id="faq">Frequently asked questions</h2>
          <div className="not-prose space-y-2">
            {props.faqs.map((f) => (
              <details key={f.q} className="group rounded-lg border border-line bg-surface px-4 py-3">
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
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">Related tools</p>
            <ul className="space-y-1">
              {relatedTools.map((r) => (
                <li key={r.path}>
                  <Link href={r.path} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-surface-2">
                    <Icon name={r.icon} className="size-4 text-accent" />
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {posts.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted">Guides</p>
              <ul className="space-y-2">
                {posts.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}/`} className="text-sm leading-snug hover:text-accent">{p.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
