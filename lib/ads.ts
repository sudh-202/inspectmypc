/**
 * Google AdSense configuration. The loader script in app/layout.tsx turns on Auto ads for the whole site.
 * Manual ad units only get slot IDs after AdSense approves the site: paste each ID below and the matching
 * <AdSlot slot="..."/> placements start rendering. While a value is empty, nothing renders and no space is reserved.
 */
export const ADSENSE_CLIENT = "ca-pub-6831464091213653";

export type AdPlacement = "intro" | "inArticle" | "belowTool" | "endOfPage" | "listing";

// Display units created 2026-12-13 in AdSense (Ads → By ad unit), named imp-<placement>.
export const AD_SLOTS: Record<AdPlacement, string> = {
  intro: "1129345185", // imp-intro
  inArticle: "6190100171", // imp-in-article
  belowTool: "6824524990", // imp-below-tool
  endOfPage: "5535494059", // imp-end-of-page
  listing: "7311610151", // imp-listing
};
