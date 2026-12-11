import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { LIGHT_COLORS, DARK_COLORS } from './tokens';

const ThemeContext = createContext(null);

/**
 * Provides light/dark theme tokens and toggle state across the mobile app.
 */
export const ThemeProvider = ({ initialMode = 'light', children }) => {
  const [themeMode, setThemeMode] = useState(initialMode);

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const value = useMemo(() => {
    const isDark = themeMode === 'dark';
    return {
      theme: themeMode,
      isDark,
      colors: isDark ? DARK_COLORS : LIGHT_COLORS,
      setTheme: setThemeMode,
      toggleTheme,
    };
  }, [themeMode, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
};

export default ThemeContext;
