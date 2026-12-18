import { createTheme, PaletteOptions, ThemeOptions } from '@mui/material';

import { ToolbarHeight } from '../commonThemeOptions.ts';
import { fontFamily, getTypography } from '../typography.ts';

import { bluePalette } from './bluePalette.ts';
import { ravenPalette } from './ravenPalette.ts';

const createAppTheme = (palette: PaletteOptions) =>
  createTheme({
    shape: {
      borderRadius: 14,
    },
    typography: {
      ...fontFamily,
      ...getTypography(),
    },
    palette,
    mixins: {
      toolbar: {
        minHeight: ToolbarHeight.xs,
        '@media (min-width:600px)': {
          minHeight: ToolbarHeight.md,
        },
      },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: 999,
            paddingInline: 24,
            paddingBlock: 12,
          },
        },
      },
      MuiToolbar: {
        styleOverrides: {
          root: {
            minHeight: ToolbarHeight.xs,
          },
        },
      },
    },
  } as unknown as ThemeOptions);

export const lightTheme = createAppTheme(bluePalette);
export const darkTheme = createAppTheme(ravenPalette);

export const themes = {
  light: lightTheme,
  dark: darkTheme,
} as const;

export type ThemeName = keyof typeof themes;
