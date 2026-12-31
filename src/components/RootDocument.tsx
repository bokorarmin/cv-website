import '../app/globals.css';

import type { ReactNode } from 'react';

import { bodyFont, displayFont } from '../lib/fonts';
import { THEME_INIT_SCRIPT } from '../lib/theme';

/** <html> shell shared by the root layouts and the 404 page. */
export const RootDocument = ({
  lang,
  children,
}: {
  lang: string;
  children: ReactNode;
}) => (
  <html
    lang={lang}
    className={`${displayFont.variable} ${bodyFont.variable}`}
    // The script below sets data-theme before React takes over
    suppressHydrationWarning
  >
    <head>
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
    </head>
    <body>{children}</body>
  </html>
);
