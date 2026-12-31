import de from './locales/de.json';
import en from './locales/en.json';
import fr from './locales/fr.json';
import hu from './locales/hu.json';

/** English is the source of truth: a key missing elsewhere fails the build. */
export type Dictionary = typeof en;

export const LOCALES = ['en', 'hu', 'de', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];

/** Served at `/`. The others live under `/hu/`, `/de/` and `/fr/`. */
export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALIZED = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

/** Each language shown in its own name, so people can find theirs. */
export const LANGUAGE_NAMES: Record<Locale, string> = {
  en: 'English',
  hu: 'Magyar',
  de: 'Deutsch',
  fr: 'Français',
};

export const OG_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  hu: 'hu_HU',
  de: 'de_DE',
  fr: 'fr_FR',
};

const dictionaries: Record<Locale, Dictionary> = { en, hu, de, fr };

export const getDictionary = (locale: Locale) => dictionaries[locale];

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

export const localePath = (locale: Locale) =>
  locale === DEFAULT_LOCALE ? '/' : `/${locale}/`;
