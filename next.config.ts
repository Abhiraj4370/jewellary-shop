import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "manomayasparkles.com",
      },
      {
        protocol: "https",
        hostname: "mygoalthemes.com",
      },
    ],
  },
};

export default nextConfig;
