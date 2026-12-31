export const SITE_URL = 'https://bokorarmin.com';
export const SITE_NAME = 'Bokor Ármin';
export const THEME_STORAGE_KEY = 'cv-theme';
/** Browser chrome color per theme; matches --hero-bg in globals.css. */
export const THEME_COLORS = { light: '#2337E6', dark: '#2431B0' } as const;
export type ThemeName = keyof typeof THEME_COLORS;
