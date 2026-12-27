import Link from "@/components/Link";
import data from "@/data/hero-photos.json";

interface Photo { src: string; width: number; height: number; alt: string; author?: string; licence?: string; page?: string }
export type PhotoName = keyof typeof data.photos;
const PHOTOS = data.photos as Record<string, Photo>;
const BY_TOOL = data.tools as Record<string, PhotoName>;

export const photoForTool = (path: string): PhotoName => BY_TOOL[path];

/** A real photograph of the part a page is about, with the credit under it (all sources: docs/image-credits.md). */
export function HeroPhoto({ name, priority = false, className = "" }: { name: PhotoName; priority?: boolean; className?: string }) {
  const p = PHOTOS[name];
  return (
    <figure className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading={priority ? "eager" : "lazy"} decoding="async" className="block aspect-[3/2] h-auto w-full rounded-md object-cover" />
      {p.author && (
        <figcaption className="mt-1.5 text-xs text-muted">
          Photo: <a href={p.page} className="underline hover:text-ink">{p.author}</a>, {p.licence}
        </figcaption>
      )}
    </figure>
  );
}

export default function PageHero(props: {
  crumbs: { name: string; href?: string }[];
  title: string;
  intro: React.ReactNode;
  photo: PhotoName;
  facts?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-10">
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-muted">
        {props.crumbs.map((c, i) => (
          <span key={c.name} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {c.href ? <Link href={c.href} className="hover:text-ink hover:underline">{c.name}</Link> : <span className="text-ink">{c.name}</span>}
          </span>
        ))}
      </nav>
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
        <div>
          <h1 className="text-[2.1rem] leading-[1.02] sm:text-5xl lg:text-6xl">{props.title}</h1>
          <div className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{props.intro}</div>
          {props.children && <div className="mt-6 flex flex-wrap gap-3">{props.children}</div>}
          {props.facts && <p className="mt-4 text-sm text-muted">{props.facts}</p>}
        </div>
        <HeroPhoto name={props.photo} priority />
      </div>
    </div>
  );
}
