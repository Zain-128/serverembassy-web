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
    return [{ source: "/white", destination: "/", permanent: true }];
  },
};

export default nextConfig;
