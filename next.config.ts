import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'main.hotel-vasilevsky.ru',
      },
    ],
  },
};

export default nextConfig;
