/**
 * Google AdSense configuration. The loader script in app/layout.tsx turns on Auto ads for the whole site.
 * Manual ad units only get slot IDs after AdSense approves the site: paste each ID below and the matching
 * <AdSlot slot="..."/> placements start rendering. While a value is empty, nothing renders and no space is reserved.
 */
export const ADSENSE_CLIENT = "ca-pub-6831464091213653";

export type AdPlacement = "intro" | "inArticle" | "belowTool" | "endOfPage" | "listing";

export const AD_SLOTS: Record<AdPlacement, string> = {
  intro: "",
  inArticle: "",
  belowTool: "",
  endOfPage: "",
  listing: "",
};
