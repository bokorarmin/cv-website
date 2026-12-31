import type { MetadataRoute } from 'next';

import { localePath, LOCALES } from '../i18n';
import { languageAlternates } from '../lib/seo';
import { SITE_URL } from '../lib/site';

export const dynamic = 'force-static';

const sitemap = (): MetadataRoute.Sitemap =>
  LOCALES.map((locale) => ({
    url: SITE_URL + localePath(locale),
    lastModified: new Date(),
    alternates: { languages: languageAlternates() },
    images: [`${SITE_URL}/profile.jpg`],
  }));

export default sitemap;
