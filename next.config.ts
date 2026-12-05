import type { NextConfig } from "next";

// Static export served by Cloudflare. One URL policy everywhere:
// every page lives at /path/ (trailing slash). Canonicals, sitemap and
// internal links all use the slashed form, so Google never sees a redirect.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
