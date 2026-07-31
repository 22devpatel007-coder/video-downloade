import { createContext, useEffect, useState, useCallback, useMemo } from 'react';
import { THEME, THEME_STORAGE_KEY } from '../constants/theme';

export const ThemeContext = createContext(null);

function getSystemPrefersDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function resolveIsDark(theme) {
  if (theme === THEME.SYSTEM) return getSystemPrefersDark();
  return theme === THEME.DARK;
}

function getStoredTheme() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored && Object.values(THEME).includes(stored)) return stored;
  } catch {
    // localStorage unavailable (private mode, etc) — fall back silently
  }
  return THEME.SYSTEM;
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getStoredTheme);

  const applyTheme = useCallback((nextTheme) => {
    const isDark = resolveIsDark(nextTheme);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  useEffect(() => {
    applyTheme(theme);

    if (theme !== THEME.SYSTEM) return undefined;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => applyTheme(THEME.SYSTEM);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme, applyTheme]);

  const setTheme = useCallback((nextTheme) => {
    if (!Object.values(THEME).includes(nextTheme)) return;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // ignore write failures
    }
    setThemeState(nextTheme);
  }, []);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}