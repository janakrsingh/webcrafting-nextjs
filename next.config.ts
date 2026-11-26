import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "c943b83e.delivery.rocketcdn.me",
      },
    ],
  },
};

export default nextConfig;
