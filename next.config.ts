import type { NextConfig } from 'next';
import crypto from 'crypto';
import path from 'path';

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    root: __dirname,
  },
  webpack(config, { dev }) {
    /* eslint-disable @typescript-eslint/no-explicit-any */
    const oneOfRules = config.module!.rules!.find((rule: any) => Array.isArray(rule.oneOf))!.oneOf;

    oneOfRules.forEach((rule: any) => {
      const loaders = Array.isArray(rule.use) ? rule.use : [rule.use].filter(Boolean);

      loaders.forEach((loader: any) => {
        if (
          loader.loader?.includes('css-loader') &&
          loader.options?.modules
        ) {
          loader.options.modules = {
            ...loader.options.modules,
            getLocalIdent: (
              context: any,
              _localIdentName: string,
              localName: string,
            ) => {
              if (dev) {
                const fileName = path.basename(context.resourcePath)
                  .replace(/\.module\.(css|scss|sass)$/, '');
                return `${fileName}__${localName}`;
              }

              const hash = crypto
                .createHash('md5')
                .update(`${context.resourcePath}${localName}`)
                .digest('base64url')
                .slice(0, 6);

              return `_${hash}`;
            },
          };
        }
      });
    });

    return config;
  },
  trailingSlash: true,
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
        hostname: 'hotel-vasilevsky.ru',
      },
      {
        protocol: 'https',
        hostname: 'mc.yandex.ru',
      },
    ],
  },

};

export default nextConfig;
