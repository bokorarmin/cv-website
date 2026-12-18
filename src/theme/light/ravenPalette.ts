import { PaletteOptions } from '@mui/material';

// Brand colors
const raven = '#111111'; // Raven black
const powderBlue = '#B0E0E6'; // Powder blue
const poppy = '#DC343B'; // Poppy red

export const ravenPalette: PaletteOptions = {
  mode: 'dark',
  primary: {
    main: powderBlue,
    light: '#D3EEF2',
    dark: '#7FB8C0',
    contrastText: raven,
  },
  secondary: {
    main: poppy,
    light: '#E8676C',
    dark: '#AE2329',
    contrastText: '#FFFFFF',
  },
  background: {
    default: raven,
    paper: '#1C1C1E',
  },
  success: {
    main: powderBlue,
    light: '#D3EEF2',
    dark: '#7FB8C0',
    contrastText: raven,
  },
  error: {
    main: poppy,
    light: '#E8676C',
    dark: '#AE2329',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#E0A458',
    light: '#F0C990',
    dark: '#A8752F',
    contrastText: raven,
  },
  info: {
    main: '#7FB8C0',
    light: powderBlue,
    dark: '#4E8A93',
    contrastText: raven,
  },
  divider: '#2E2E32',
  text: {
    primary: '#F2F6F7',
    secondary: '#A9B8BB',
    disabled: '#5E6668',
  },
  grey: {
    50: '#F2F6F7',
    100: '#DDE5E7',
    200: '#BCC8CB',
    300: '#93A1A4',
    400: '#6C787B',
    500: '#4D5658',
    600: '#36393B',
    700: '#2E2E32',
    800: '#1C1C1E',
    900: raven,
  },
};
