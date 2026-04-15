import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vibro-laser.com",
      },
      {
        protocol: "https",
        hostname: "admin.vibro-laser.com",
      },
    ],
  },
};

export default nextConfig;
