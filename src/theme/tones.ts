import { Theme } from '@mui/material';

/** Colors that need a different role in dark mode than the palette gives. */
const isDark = (theme: Theme) => theme.palette.mode === 'dark';

/** Tint for drop shadows: a colored glow on dark pages looks off. */
export const shadowTint = (theme: Theme) =>
  isDark(theme) ? '#000000' : theme.palette.primary.dark;

/** Accent color for small text, readable on the page background. */
export const accentText = (theme: Theme) =>
  isDark(theme) ? theme.palette.secondary.light : theme.palette.secondary.dark;
