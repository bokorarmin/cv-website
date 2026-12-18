import { PaletteOptions } from '@mui/material';

// Brand colors
const cream = '#F3EEE3'; // Warm paper
const forest = '#1F3B2D'; // Deep forest green
const terracotta = '#D2643A'; // Terracotta

export const forestPalette: PaletteOptions = {
  mode: 'light',
  primary: {
    main: forest,
    light: '#3E5E4C',
    dark: '#12251B',
    contrastText: cream,
  },
  secondary: {
    main: terracotta,
    light: '#EB9A76',
    dark: '#A9481F',
    contrastText: '#FFFFFF',
  },
  background: {
    default: cream,
    paper: '#FBF8F2',
  },
  success: {
    main: forest,
    light: '#3E5E4C',
    dark: '#12251B',
    contrastText: cream,
  },
  error: {
    main: '#B4442A',
    light: '#D7765C',
    dark: '#86301C',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#D9A441',
    light: '#ECC97F',
    dark: '#A67A24',
    contrastText: forest,
  },
  info: {
    main: '#6F8A7B',
    light: '#A0B5A9',
    dark: '#4C6456',
    contrastText: cream,
  },
  divider: '#DDD4C3',
  text: {
    primary: '#17241D',
    secondary: '#56645B',
    disabled: '#A3AA9F',
  },
  grey: {
    50: '#FBF8F2',
    100: '#F3EEE3',
    200: '#E8E0D0',
    300: '#DDD4C3',
    400: '#B9B5A6',
    500: '#8C9488',
    600: '#6F8A7B',
    700: '#3E5E4C',
    800: forest,
    900: '#12251B',
  },
};
