import { PaletteOptions } from '@mui/material';

// Brand colors
const sand = '#F0E5DB'; // Soft sand
const mocha = '#474329'; // Mocha green
const watermelon = '#FC75B4'; // Watermelon pink

export const lightPalette: PaletteOptions = {
  mode: 'light',
  primary: {
    main: mocha,
    light: '#6E6A4E',
    dark: '#2F2C1B',
    contrastText: sand,
  },
  secondary: {
    main: watermelon,
    light: '#FDA3CD',
    dark: '#D9508F',
    contrastText: mocha,
  },
  background: {
    default: sand,
    paper: '#FAF5F0',
  },
  success: {
    main: mocha,
    light: '#6E6A4E',
    dark: '#2F2C1B',
    contrastText: sand,
  },
  error: {
    main: '#D9508F',
    light: watermelon,
    dark: '#A8336B',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#C9A88A',
    light: '#E3CDB8',
    dark: '#9C7C5F',
    contrastText: mocha,
  },
  info: {
    main: '#8A8566',
    light: '#B5B095',
    dark: '#5E5A3F',
    contrastText: sand,
  },
  divider: '#DCCDBE',
  text: {
    primary: '#2B2818',
    secondary: '#5E5A3F',
    disabled: '#A39E86',
  },
  grey: {
    50: '#FAF5F0',
    100: '#F5ECE3',
    200: '#E8DACC',
    300: '#DCCDBE',
    400: '#B5B095',
    500: '#8A8566',
    600: '#6E6A4E',
    700: mocha,
    800: '#2F2C1B',
    900: '#1A180F',
  },
};
