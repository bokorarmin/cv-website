import { alpha, GlobalStyles } from '@mui/material';

export const CommonGlobalStyles = () => (
  <GlobalStyles
    styles={(theme) => ({
      html: {
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        scrollBehavior: 'smooth',
      },
      body: {
        margin: 0,
        fontFamily: theme.typography.fontFamily,
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
        transition: 'background-color 0.5s ease, color 0.5s ease',
        overflowX: 'hidden',
      },
      '::selection': {
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.secondary.contrastText,
      },
      'section[id]': {
        scrollMarginTop: 96,
      },
      'a:focus-visible, button:focus-visible, [role="button"]:focus-visible': {
        outline: `2px solid ${theme.palette.secondary.main}`,
        outlineOffset: 3,
      },
      '::-webkit-scrollbar': { width: 10 },
      '::-webkit-scrollbar-track': {
        backgroundColor: theme.palette.background.default,
      },
      '::-webkit-scrollbar-thumb': {
        backgroundColor: alpha(theme.palette.primary.main, 0.35),
        borderRadius: 10,
        border: `2px solid ${theme.palette.background.default}`,
      },
      '@keyframes fadeUp': {
        from: { opacity: 0, transform: 'translateY(28px)' },
        to: { opacity: 1, transform: 'none' },
      },
      '@media (prefers-reduced-motion: reduce)': {
        html: { scrollBehavior: 'auto' },
        '*, *::before, *::after': {
          animationDuration: '0.001ms !important',
          animationIterationCount: '1 !important',
          transitionDuration: '0.001ms !important',
        },
      },
    })}
  />
);
