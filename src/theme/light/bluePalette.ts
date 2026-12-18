import { PaletteOptions } from '@mui/material';

// Brand colors
const egyptianBlue = '#1034A6'; // Egyptian blue
const stoneBlue = '#8BA0AE'; // Stone blue
const scarlet = '#FF2400'; // Scarlet red

export const bluePalette: PaletteOptions = {
  mode: 'light',
  primary: {
    main: egyptianBlue,
    light: '#4A63C2',
    dark: '#0A2275',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: scarlet,
    light: '#FF6A52',
    dark: '#C41C00',
    contrastText: '#FFFFFF',
  },
  background: {
    default: '#E4EAEE',
    paper: '#F5F8FA',
  },
  success: {
    main: egyptianBlue,
    light: '#4A63C2',
    dark: '#0A2275',
    contrastText: '#FFFFFF',
  },
  error: {
    main: scarlet,
    light: '#FF6A52',
    dark: '#C41C00',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#E0A458',
    light: '#F0C990',
    dark: '#A8752F',
    contrastText: '#0F1B3D',
  },
  info: {
    main: stoneBlue,
    light: '#B4C3CD',
    dark: '#5E7483',
    contrastText: '#0F1B3D',
  },
  divider: '#C5D1D9',
  text: {
    primary: '#0F1B3D',
    secondary: '#4A5A6E',
    disabled: '#98A6B2',
  },
  grey: {
    50: '#F5F8FA',
    100: '#EDF1F4',
    200: '#DCE3E8',
    300: '#C5D1D9',
    400: '#A6B7C2',
    500: stoneBlue,
    600: '#6B8291',
    700: '#4E6473',
    800: '#2F4250',
    900: '#17222C',
  },
};
