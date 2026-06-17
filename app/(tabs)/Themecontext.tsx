import React, { createContext, useContext, useState } from 'react';

export const PURPLE = '#6C47FF';
export const PURPLE_BORDER = 'rgba(108,71,255,0.25)';
export const PURPLE_SOFT = 'rgba(108,71,255,0.07)';

const lightColors = {
  bg: '#FFFFFF',
  surface: '#F8F7FF',
  surface2: '#EEF0FF',
  border: '#E2DCFF',
  text: '#1A1035',
  textSub: '#4B4270',
  muted: '#9B93BC',
};

const darkColors = {
  bg: '#0E0C1A',
  surface: '#16132A',
  surface2: '#1E1A36',
  border: '#2C2650',
  text: '#F0EEFF',
  textSub: '#A89FD8',
  muted: '#6B5F99',
};

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  colors: typeof lightColors;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  colors: lightColors,
  toggle: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const colors = theme === 'light' ? lightColors : darkColors;
  const toggle = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, colors, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}