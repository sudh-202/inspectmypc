import Link from "next/link";
import JsonLd from "./JsonLd";
import Icon from "./Icon";
import AdSlot from "./AdSlot";
import { HeroArt } from "./PageHero";
import type { SpotName } from "./art/SpotArt";
import type { ToolCategory } from "@/lib/site";

const CATEGORY_ART: Record<ToolCategory, SpotName> = {
  system: "chip", benchmark: "dial", hardware: "gpu", display: "pixels", input: "audio", network: "wifi", privacy: "keys",
};
import { breadcrumbLd, faqLd, webAppLd } from "@/lib/seo";
import { TOOLS, CATEGORY_LABELS, tool as getTool } from "@/lib/site";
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
  /** Illustration for the hero; defaults to the tool category's art. */
  art?: SpotName;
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
      <div className="bench-grid relative border-b border-line">
        <div className="mx-auto max-w-7xl px-4 pb-8 pt-7 sm:px-6 sm:pb-10 sm:pt-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <Link href="/" className="hover:text-ink hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-ink">{CATEGORY_LABELS[t.category]}</span>
            <span aria-hidden="true">/</span>
            <span className="text-ink">{t.name}</span>
          </nav>
          <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div className="flex items-start gap-4 sm:gap-5">
            <span className="mt-1 hidden size-14 shrink-0 place-items-center rounded-2xl border border-line bg-signal text-signal-ink sm:grid">
              <Icon name={t.icon} className="size-7" />
            </span>
            <div className="min-w-0">
              <h1 className="text-[2rem] leading-[1.02] sm:text-5xl">{props.h1}</h1>
              <div className="mt-3 max-w-3xl text-lg text-muted">{props.intro}</div>
            </div>
          </div>
          <div className="hidden md:block">
            <HeroArt art={props.art ?? CATEGORY_ART[t.category]} compact />
          </div>
          </div>
        </div>
        <div className="ruler absolute inset-x-0 bottom-0" />
      </div>
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <section aria-label={t.name + " tool"}>{props.children}</section>
        <div className="mx-auto mt-10 max-w-3xl"><AdSlot slot="belowTool" /></div>
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="prose-site min-w-0">{props.guide}
          <AdSlot slot="endOfPage" />
          <h2 id="faq">Frequently asked questions</h2>
          <div className="not-prose space-y-2">
            {props.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-surface px-4 py-3">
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
            <div>
              <p className="mb-2 font-display text-sm font-extrabold">Guides</p>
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
