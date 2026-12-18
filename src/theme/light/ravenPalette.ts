import { PaletteOptions } from '@mui/material';

// Brand colors
const raven = '#0F1215'; // Raven black, a touch cool to sit with the blue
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
    paper: '#171C21',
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
  divider: '#29323A',
  text: {
    primary: '#F2F6F7',
    secondary: '#A3B4BB',
    disabled: '#5E6668',
  },
  grey: {
    50: '#F2F6F7',
    100: '#DDE5E7',
    200: '#BCC8CB',
    300: '#93A1A4',
    400: '#6C787B',
    500: '#4D5658',
    600: '#323B43',
    700: '#29323A',
    800: '#171C21',
    900: raven,
  },
};
