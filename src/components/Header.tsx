import { type Dictionary, type Locale } from '../i18n';

import { DownloadCvButton } from './DownloadCvButton';
import styles from './Header.module.css';
import { LanguageLinks } from './LanguageLinks';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';
import { ThemeToggle } from './ThemeToggle';

const Logo = () => (
  <a href="#main" className={styles.logo}>
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
      <rect x="5" y="2" width="16" height="6.5" rx="2" fill="var(--yellow)" />
      <rect x="1" y="9.7" width="18" height="6.5" rx="2" fill="var(--coral)" />
      <rect x="6" y="17.4" width="18" height="6.5" rx="2" fill="var(--mint)" />
    </svg>
    Bokor Ármin
  </a>
);

export const Header = ({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) => {
  const nav = dict.header.navItems.title;
  const items = [
    { id: 'about', label: nav.profile },
    { id: 'experience', label: nav.experience },
    { id: 'skills', label: nav.skills },
    { id: 'contact', label: nav.footer },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Logo />
        <NavLinks items={items} />
        <div className={styles.controls}>
          <LanguageLinks locale={locale} label={dict.header.language} />
          <ThemeToggle label={dict.header.toggleTheme} />
          <DownloadCvButton
            className={styles.cv}
            label={dict.footer.downloadCV}
            errorLabel={dict.landing.contact.error}
          >
            CV
          </DownloadCvButton>
        </div>
        <MobileMenu
          items={items}
          menuLabel={dict.header.menu}
          closeLabel={dict.header.close}
        >
          <LanguageLinks locale={locale} label={dict.header.language} />
          <ThemeToggle label={dict.header.toggleTheme} />
        </MobileMenu>
      </div>
    </header>
  );
};
