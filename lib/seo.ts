import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, abs } from "./site";

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is, without the " | InspectMyPC" suffix. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Social image: absolute URL or site path. Defaults to the site OG image. */
  image?: { url: string; width: number; height: number; alt?: string };
  noindex?: boolean;
  /** Indexable for Bing and others, but Googlebot is told noindex (thin template pages). */
  googlebotNoindex?: boolean;
  keywords?: string[];
}): Metadata {
  const img = opts.image
    ? { ...opts.image, url: opts.image.url.startsWith("http") ? opts.image.url : SITE_URL + opts.image.url }
    : { url: SITE_URL + "/og-image.png", width: 1200, height: 630 };
  if (!opts.path.endsWith("/")) throw new Error("Path must end with /: " + opts.path);
  const fullTitle = opts.absoluteTitle ? opts.title : `${opts.title} | ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description: opts.description,
    alternates: { canonical: abs(opts.path), types: { "application/rss+xml": [{ url: SITE_URL + "/feed.xml", title: "InspectMyPC guides" }] } },
    openGraph: {
      type: opts.type ?? "website",
      url: abs(opts.path),
      title: fullTitle,
      description: opts.description,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [img],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
      ...(opts.modifiedTime ? { modifiedTime: opts.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: opts.description,
      images: [img.url],
    },
    ...(opts.noindex
      ? { robots: { index: false, follow: true } }
      : opts.googlebotNoindex
        ? { robots: { index: true, follow: true, googleBot: { index: false, follow: true } } }
        : {}),
    ...(opts.keywords?.length ? { keywords: opts.keywords } : {}),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** A free, browser-based tool. No ratings: we have no real reviews to show. */
export function webAppLd(opts: { name: string; description: string; path: string }) {
  return {
    "@type": "WebApplication",
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (runs in a web browser)",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": SITE_URL + "/#organization" },
  };
}
