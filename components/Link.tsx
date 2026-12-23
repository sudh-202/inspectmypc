import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * The site's link. Same as next/link, but it does not prefetch unless asked to.
 *
 * In a static export Next prefetches a link by first sending a HEAD request to the page itself. For the pages that
 * go through functions/_middleware.ts each of those counts against the free daily allowance of Pages Functions
 * requests, and the header, footer and card lists put dozens of links on every page. Clicking still navigates
 * without a full page load.
 */
export default function Link({ prefetch = false, ...rest }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...rest} />;
}
