import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    dangerouslyAllowLocalIP: true,
    qualities: [100],
    deviceSizes: [414, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: 'default-src "self"; script-src "none"; sandbox;',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'main.hotel-vasilevsky.ru',
      },
      {
        protocol: 'https',
        hostname: 'hotel-vasilevsky.ru',
      },
    ],
  },
};

export default nextConfig;
