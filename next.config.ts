import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Every page is plain HTML at build time; no server is needed to host it.
  output: 'export',
  // `next dev` keeps its own files in .next, so dist only holds the site.
  distDir: process.env.NODE_ENV === 'production' ? 'dist' : '.next',
  trailingSlash: true,
  images: { unoptimized: true },
  // The two root layouts (English at /, the rest at /[lang]/) share one 404.
  experimental: { globalNotFound: true },
};

export default nextConfig;
