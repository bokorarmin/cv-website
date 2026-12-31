import type { MetadataRoute } from 'next';

import { THEME_COLORS } from '../lib/site';

export const dynamic = 'force-static';

const manifest = (): MetadataRoute.Manifest => ({
  name: 'Bokor Ármin – Full-Stack Developer',
  short_name: 'Ármin',
  description:
    'Portfolio and CV of Bokor Ármin, full-stack developer in Budapest.',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: THEME_COLORS.light,
  theme_color: THEME_COLORS.light,
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    {
      src: '/icon-maskable-512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'maskable',
    },
  ],
});

export default manifest;
