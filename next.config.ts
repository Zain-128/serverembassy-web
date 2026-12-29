import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "standalone",
  images: { unoptimized: true },
  turbopack: { root: projectRoot },
  async redirects() {
    // /white was an unlinked duplicate of the homepage.
    return [
      // One host only: www -> https://powerlinedevices.com (canonical tags, sitemaps and
      // robots.txt all use the apex). Permanent (308) so Google moves rankings to the apex.
      // Works whichever server or CDN is in front, instead of depending on a Cloudflare rule.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.powerlinedevices.com" }],
        destination: "https://powerlinedevices.com/:path*",
        permanent: true,
      },
      { source: "/white", destination: "/", permanent: true },
      // Removed product that Google still crawls (404 in Search Console, Dec 2026).
      { source: "/product/dell-poweredge-r740-2u-rack-server", destination: "/shop/server-systems", permanent: true },
      // Duplicate categories merged into their group (API scripts/clean-catalog).
      { source: "/shop/memory-classification", destination: "/shop/memory", permanent: true },
      { source: "/shop/cpus-processors", destination: "/shop/processors", permanent: true },
      { source: "/shop/amd", destination: "/shop/processors", permanent: true },
    ];
  },
};

export default nextConfig;
