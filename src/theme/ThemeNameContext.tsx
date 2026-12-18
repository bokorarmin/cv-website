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

interface ThemeNameContextValue {
  themeName: ThemeName;
  setThemeName: (name: ThemeName) => void;
}

const ThemeNameContext = createContext<ThemeNameContextValue>({
  themeName: 'blue',
  setThemeName: () => {},
});

export const useThemeName = () => useContext(ThemeNameContext);

export const AppThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeName, setThemeNameState] = useState<ThemeName>('blue');

  // Read the saved choice after mount so the static (SSG) markup stays in sync
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && saved in themes) setThemeNameState(saved as ThemeName);
  }, []);

  const setThemeName = (name: ThemeName) => {
    setThemeNameState(name);
    localStorage.setItem(STORAGE_KEY, name);
  };

  return (
    <ThemeNameContext.Provider value={{ themeName, setThemeName }}>
      <ThemeProvider theme={themes[themeName].theme}>{children}</ThemeProvider>
    </ThemeNameContext.Provider>
  );
};
