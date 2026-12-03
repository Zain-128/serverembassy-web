"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

export type ThemeMode = "dark" | "light";

type ThemeContextType = {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
});

// The chosen theme lives in localStorage; components subscribe to it so the
// server render (always "light") and the stored choice never mismatch.
const THEME_KEY = "se_theme";
const themeListeners = new Set<() => void>();

function readTheme(): ThemeMode {
  try {
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);
  return () => themeListeners.delete(listener);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light" as ThemeMode);

  function setTheme(t: ThemeMode) {
    try {
      localStorage.setItem(THEME_KEY, t);
    } catch {
      /* storage may be blocked; the change still applies for this page */
    }
    themeListeners.forEach((l) => l());
  }

  function toggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      <div className={theme === "light" ? "theme-light" : "theme-dark"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
