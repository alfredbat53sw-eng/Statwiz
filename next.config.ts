import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  turbopack: {
    // Force Next.js to treat this repo as the root so multiple lockfiles don't trigger warnings
    root: __dirname,
  },
};

export default nextConfig;
