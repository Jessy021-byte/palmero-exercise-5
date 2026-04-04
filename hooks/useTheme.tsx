import React, { createContext, useContext, useMemo, useState } from "react";
import { DefaultTheme, DefaultThemeName, Theme, ThemeName, Themes } from "../constants/theme";

interface ThemeContextValue {
  theme: Theme;
  themeName: ThemeName;
  setThemeName: (value: ThemeName) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: DefaultTheme,
  themeName: DefaultThemeName,
  setThemeName: () => undefined,
  toggleTheme: () => undefined,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>(DefaultThemeName);

  const value = useMemo(
    () => ({
      theme: Themes[themeName] as Theme,
      themeName,
      setThemeName,
      toggleTheme: () => setThemeName((current) => (current === "dark" ? "light" : "dark")),
    }),
    [themeName]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
