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
}): Metadata {
  if (!opts.path.endsWith("/")) throw new Error("Path must end with /: " + opts.path);
  const fullTitle = opts.absoluteTitle ? opts.title : `${opts.title} | ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description: opts.description,
    alternates: { canonical: abs(opts.path) },
    openGraph: {
      type: opts.type ?? "website",
      url: abs(opts.path),
      title: fullTitle,
      description: opts.description,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [{ url: SITE_URL + "/og-image.png", width: 1200, height: 630 }],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
      ...(opts.modifiedTime ? { modifiedTime: opts.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: opts.description,
      images: [SITE_URL + "/og-image.png"],
    },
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
