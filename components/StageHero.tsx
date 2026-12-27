import type { ReactNode } from "react";
import Link from "@/components/Link";

/** A page banner: one wide picture behind the title, always dark. The floating header sits on top of it. */
export default function StageHero({ crumbs, title, intro, img, alt, children, className = "" }: { crumbs: { name: string; href?: string }[]; title: string; intro: ReactNode; img: string; alt: string; children?: ReactNode; className?: string }) {
  return (
    <section className={`stage relative -mt-[4.75rem] overflow-hidden pt-[4.75rem] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt={alt} width={1600} height={900} fetchPriority="high" className="absolute inset-y-0 right-0 h-full w-full object-cover lg:w-[76%]" />
      <span className="shade shade-page" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[26rem] max-w-7xl flex-col px-4 pb-28 pt-6 sm:min-h-[34rem] sm:px-6 sm:pt-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          {crumbs.map((c, i) => (
            <span key={c.name} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">/</span>}
              {c.href ? <Link href={c.href} className="hover:text-ink hover:underline">{c.name}</Link> : <span className="text-ink">{c.name}</span>}
            </span>
          ))}
        </nav>
        <div className="mt-auto max-w-2xl pt-10">
          <h1 className="text-[2.5rem] leading-[1] sm:text-6xl lg:text-7xl">{title}</h1>
          <div className="mt-4 max-w-xl text-lg leading-relaxed text-ink/85">{intro}</div>
          {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
