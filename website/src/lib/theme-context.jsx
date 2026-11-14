'use client';

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { THEMES, getTheme, DEFAULT_THEME } from './themes';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState(DEFAULT_THEME);
  const theme = getTheme(themeName);

  const applyTheme = useCallback((name) => {
    const next = getTheme(name);
    setThemeName(next.name);
    document.documentElement.style.setProperty('--primary', next.accent);
    document.documentElement.style.setProperty('--primary-fixed', next.accent);
  }, []);

  useEffect(() => {
    applyTheme(themeName);
  }, [themeName, applyTheme]);

  return (
    <ThemeContext.Provider value={{ theme, themeName, applyTheme, allThemes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export { THEMES };

export default ThemeProvider;

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}