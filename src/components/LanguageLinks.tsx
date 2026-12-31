import { LANGUAGE_NAMES, type Locale, localePath, LOCALES } from '../i18n';

import styles from './Header.module.css';

/**
 * Real links, so search engines can follow them. Plain anchors because each
 * language has its own <html lang>, which needs a full page load anyway.
 */
export const LanguageLinks = ({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) => (
  <nav className={styles.languages} aria-label={label}>
    {LOCALES.map((l) => (
      <a
        key={l}
        href={localePath(l)}
        hrefLang={l}
        lang={l}
        title={LANGUAGE_NAMES[l]}
        aria-label={LANGUAGE_NAMES[l]}
        aria-current={l === locale ? 'page' : undefined}
      >
        {l.toUpperCase()}
      </a>
    ))}
  </nav>
);
