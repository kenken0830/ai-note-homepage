import type { NextConfig } from "next";
import staticPages from "./src/data/staticPages.json";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/ai-use-cases/explain-for-beginners",
        destination: "/ai-use-cases/rewrite-friendly-text",
        permanent: true,
      },
    ];
  },
  // public に置いた1枚もののページを、短いアドレスで開く。
  async rewrites() {
    return Object.entries(staticPages).map(([source, destination]) => ({ source, destination }));
  },
  experimental: {
    cpus: 1,
    workerThreads: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
