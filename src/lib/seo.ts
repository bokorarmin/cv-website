import type { Metadata } from 'next';

import { CONTACT } from '../data/contact';
import {
  DEFAULT_LOCALE,
  getDictionary,
  type Locale,
  localePath,
  LOCALES,
  OG_LOCALES,
} from '../i18n';

import { SITE_NAME, SITE_URL } from './site';

/** hreflang map: tells search engines which URL serves which language. */
export const languageAlternates = (): Record<string, string> => ({
  ...Object.fromEntries(LOCALES.map((l) => [l, SITE_URL + localePath(l)])),
  'x-default': SITE_URL + localePath(DEFAULT_LOCALE),
});

export const buildMetadata = (locale: Locale): Metadata => {
  const { meta } = getDictionary(locale);
  const url = SITE_URL + localePath(locale);
  const image = {
    url: '/og-image.png',
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} – ${meta.jobTitle}`,
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    alternates: { canonical: url, languages: languageAlternates() },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
      ],
      apple: '/apple-touch-icon.png',
    },
    openGraph: {
      type: 'profile',
      firstName: 'Ármin',
      lastName: 'Bokor',
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.description,
      url,
      images: [image],
      locale: OG_LOCALES[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map(
        (l) => OG_LOCALES[l]
      ),
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [image],
    },
  };
};

/** schema.org graph: who this page is about and what the site is called. */
export const buildJsonLd = (locale: Locale) => {
  const { meta } = getDictionary(locale);
  const url = SITE_URL + localePath(locale);
  const websiteId = `${SITE_URL}/#website`;
  const personId = `${SITE_URL}/#person`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: ['Armin Bokor', 'bokorarmin.com'],
        inLanguage: LOCALES,
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: locale,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        primaryImageOfPage: `${SITE_URL}/og-image.png`,
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: SITE_NAME,
        givenName: 'Ármin',
        familyName: 'Bokor',
        alternateName: ['Armin Bokor', 'Ármin Bokor', 'Bokor Armin'],
        jobTitle: meta.jobTitle,
        description: meta.description,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/profile.jpg`,
        email: `mailto:${CONTACT.email}`,
        telephone: '+36-20-323-7307',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Budapest',
          addressCountry: 'HU',
        },
        worksFor: { '@type': 'Organization', name: 'Giggle' },
        alumniOf: { '@type': 'EducationalOrganization', name: 'Codecool' },
        knowsAbout: [
          'Full-stack development',
          'TypeScript',
          'React',
          'NestJS',
          'Node.js',
          'Kotlin',
          'Ktor',
          'Spring Boot',
          'PostgreSQL',
          'Prisma',
          'Docker',
          'CI/CD',
          'DevOps',
          'High availability',
          'Capacitor',
          'Mobile app development',
        ],
        knowsLanguage: ['hu', 'en', 'es'],
        sameAs: [CONTACT.github, CONTACT.linkedin],
      },
    ],
  };
};
