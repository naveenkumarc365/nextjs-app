import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // This sandbox has no image optimizer, so we let <Image> serve images
    // as-is. In production Next optimizes them automatically.
    // unoptimized: true,
    // Next blocks optimization of remote images by default. Allowlist each host
    // you load images from here, or <Image> throws "hostname is not configured".
    remotePatterns: [
      {
        protocol: "https",
        hostname: "rickandmortyapi.com",
      },
      {
        protocol: "https",
        hostname: "covers.openlibrary.org",
      }
    ],
  },
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;
