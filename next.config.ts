import redirects from "./redirects";

import type {NextConfig} from "next";

import { spawnSync } from "node:child_process";
import {withSentryConfig} from "@sentry/nextjs";
import {withPayload} from "@payloadcms/next/withPayload";
import withSerwistInit from "@serwist/next";
import createNextIntlPlugin from 'next-intl/plugin';


const revision = spawnSync("git", ["rev-parse", "HEAD"], { encoding: "utf-8" }).stdout ?? crypto.randomUUID();

const withSerwist = withSerwistInit({
  cacheOnNavigation: true,
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  additionalPrecacheEntries: [{ url: "/~offline", revision }],
});

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    minimumCacheTTL: 2678400,
    qualities: [25, 50, 75, 80, 100],
    remotePatterns: [
      {
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
        pathname: "/**",
      },
      new URL(process.env.NEXT_PUBLIC_SERVER_URL),
    ]
  },
  allowedDevOrigins: ["local-origin.dev", "*.local-origin.dev"],
  trailingSlash: false,
  reactStrictMode: true,
  redirects: redirects,
  headers: async () => {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
        ],
      },
    ];
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig;
  },
  turbopack: {
    resolveExtensions: ['.mdx', '.tsx', '.ts', '.jsx', '.js', '.mjs', '.mts', '.cts', '.cjs', '.json'],
  },
  experimental: {
    staticGenerationRetryCount: 1,
    staticGenerationMaxConcurrency: 1,
    staticGenerationMinPagesPerWorker: 5,
  }
};

const serwistConfig = withSerwist(nextConfig);

const withNextIntl = createNextIntlPlugin();

const nextIntlConfig = withNextIntl(serwistConfig);

const sentryConfig = withSentryConfig(withSentryConfig(nextIntlConfig, {
  org: "fapethedev",
  project: "thedevjob-final",
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: false,
}), {
  org: "fapethedev",
  project: "thedevjob-final",
  silent: !process.env.CI,
  widenClientFileUpload: true,
  webpack : {
    reactComponentAnnotation: {
      enabled: true,
    },
    treeshake : {
      removeDebugLogging: true,
    },
    automaticVercelMonitors : true
  },
  tunnelRoute: "/monitoring",
});


export default withPayload(sentryConfig, { devBundleServerPackages: false });
