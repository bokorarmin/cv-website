import { ThemeProvider } from '@mui/material';
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';

import { ThemeName, themes } from './light/ligthTheme';

const STORAGE_KEY = 'cv-theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

/** Older saves used the palette names; map them onto light/dark. */
const LEGACY_NAMES: Record<string, ThemeName> = {
  blue: 'light',
  raven: 'dark',
};

const readSaved = (): ThemeName | null => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return null;
  if (saved in themes) return saved as ThemeName;
  return LEGACY_NAMES[saved] ?? null;
};

const systemTheme = (): ThemeName =>
  window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';

interface ThemeNameContextValue {
  themeName: ThemeName;
  setThemeName: (name: ThemeName) => void;
}

const ThemeNameContext = createContext<ThemeNameContextValue>({
  themeName: 'light',
  setThemeName: () => {},
});

export const useThemeName = () => useContext(ThemeNameContext);

export const AppThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeName, setThemeNameState] = useState<ThemeName>('light');

  // Read the choice after mount so the static (SSG) markup stays in sync.
  // Without a saved choice, follow the system setting, also when it changes.
  useEffect(() => {
    setThemeNameState(readSaved() ?? systemTheme());
    const media = window.matchMedia(DARK_QUERY);
    const onChange = () => {
      if (!readSaved()) setThemeNameState(systemTheme());
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Keep the browser chrome (address bar, scrollbars) in the same scheme
  useEffect(() => {
    const { palette } = themes[themeName];
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', palette.background.default);
    document
      .querySelector('meta[name="color-scheme"]')
      ?.setAttribute('content', palette.mode);
  }, [themeName]);

  const setThemeName = (name: ThemeName) => {
    setThemeNameState(name);
    localStorage.setItem(STORAGE_KEY, name);
  };

  return (
    <ThemeNameContext.Provider value={{ themeName, setThemeName }}>
      <ThemeProvider theme={themes[themeName]}>{children}</ThemeProvider>
    </ThemeNameContext.Provider>
  );
};
