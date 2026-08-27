import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cars.co.in",
      },
      {
        protocol: "https",
        hostname: "*.cars.co.in",
      },
      {
        protocol: "https",
        hostname: "cdn.bigboytoyz.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
