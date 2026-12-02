import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow unoptimized fallback or standard Next/Image optimization for local PNG/SVG assets
    unoptimized: false,
  },
};

export default nextConfig;
