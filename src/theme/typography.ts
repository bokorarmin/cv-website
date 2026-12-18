import { TypographyVariantsOptions } from '@mui/material';

export const bodyFont = [
  '"Plus Jakarta Sans"',
  'system-ui',
  '-apple-system',
  'sans-serif',
  '"Apple Color Emoji"',
  '"Segoe UI Emoji"',
].join(',');

export const displayFont = ['Fraunces', 'Georgia', 'serif'].join(',');

export const fontFamily: TypographyVariantsOptions = {
  fontFamily: bodyFont,
};

export const getTypography = (): TypographyVariantsOptions => ({
  h1: {
    fontFamily: displayFont,
    fontWeight: 350,
    fontSize: 'clamp(3rem, 9.5vw, 8rem)',
    lineHeight: 0.95,
    letterSpacing: '-0.02em',
    fontVariationSettings: '"opsz" 144',
  },
  h2: {
    fontFamily: displayFont,
    fontWeight: 350,
    fontSize: 'clamp(2.25rem, 5.5vw, 4.5rem)',
    lineHeight: 1.02,
    letterSpacing: '-0.01em',
    fontVariationSettings: '"opsz" 144',
  },
  h3: {
    fontWeight: 700,
    fontSize: 'clamp(1.25rem, 2vw, 1.6rem)',
    lineHeight: 1.25,
    letterSpacing: '-0.01em',
  },
  h4: {
    fontFamily: displayFont,
    fontWeight: 350,
    fontSize: 'clamp(1.5rem, 2.8vw, 2.25rem)',
    lineHeight: 1.25,
    letterSpacing: '-0.005em',
  },
  h5: {
    fontWeight: 700,
    fontSize: '1.125rem',
    lineHeight: 1.4,
  },
  h6: {
    fontWeight: 600,
    fontSize: '1rem',
    lineHeight: 1.4,
  },
  body1: {
    fontSize: '1.0625rem',
    lineHeight: 1.7,
  },
  body2: {
    fontSize: '0.9375rem',
    lineHeight: 1.65,
  },
  overline: {
    fontSize: '0.75rem',
    lineHeight: 1.5,
    fontWeight: 700,
    letterSpacing: '0.18em',
  },
  caption: {
    fontSize: '0.8125rem',
    lineHeight: 1.5,
  },
  button: {
    fontWeight: 700,
    fontSize: '0.95rem',
    textTransform: 'none',
    letterSpacing: 0,
  },
});
