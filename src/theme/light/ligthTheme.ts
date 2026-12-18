import { createTheme, PaletteOptions, ThemeOptions } from '@mui/material';

import { ToolbarHeight } from '../commonThemeOptions.ts';
import { fontFamily, getTypography } from '../typography.ts';

import { bluePalette } from './bluePalette.ts';
import { forestPalette } from './forestPalette.ts';
import { lightPalette } from './lightPalette.ts';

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

export const lightTheme = createAppTheme(lightPalette);
export const blueTheme = createAppTheme(bluePalette);
export const forestTheme = createAppTheme(forestPalette);

export const themes = {
  sand: { label: 'Sand', theme: lightTheme },
  blue: { label: 'Blue', theme: blueTheme },
  forest: { label: 'Forest', theme: forestTheme },
} as const;

export type ThemeName = keyof typeof themes;
