'use client';

import { currentTheme, setTheme } from '../lib/theme';

import { Icon } from './Icon';

/** Both icons are rendered; CSS shows the one for the current theme. */
export const ThemeToggle = ({ label }: { label: string }) => (
  <button
    type="button"
    className="icon-btn theme-toggle"
    aria-label={label}
    title={label}
    onClick={() => setTheme(currentTheme() === 'dark' ? 'light' : 'dark')}
  >
    <Icon name="sun" className="icon-sun" />
    <Icon name="moon" className="icon-moon" />
  </button>
);
