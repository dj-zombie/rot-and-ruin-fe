import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "8080",
        pathname: "/api/images/**",
      },
      {
        protocol: "https",
        hostname: "rot-and-ruin-dev-images.s3.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
