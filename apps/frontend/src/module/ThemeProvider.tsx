"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import "./claro.css";
import "./oscuro.css";
import "./excel.css";
import "./system.css";
import "./theme-common.css";

export type Theme = "claro" | "oscuro" | "sistema" | "excel";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const THEME_STORAGE_KEY = "anlinet:theme";
const themes: Theme[] = ["claro", "oscuro", "sistema", "excel"];

function isTheme(value: string | null): value is Theme {
  return themes.some((theme) => theme === value);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === "undefined") return "excel";
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(storedTheme) ? storedTheme : "excel";
  });

  useEffect(() => {
    const root = document.documentElement;
    const colorSchemePreference = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = (selectedTheme: Theme) => {
      root.dataset.theme = selectedTheme;
      root.dataset.colorScheme =
        selectedTheme === "oscuro" ||
        (selectedTheme === "sistema" && colorSchemePreference.matches)
          ? "dark"
          : "light";
    };

    applyTheme(theme);

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY || !isTheme(event.newValue)) return;
      setThemeState(event.newValue);
      applyTheme(event.newValue);
    };
    const handleSystemChange = () => {
      if (theme === "sistema") applyTheme("sistema");
    };

    window.addEventListener("storage", handleStorage);
    colorSchemePreference.addEventListener("change", handleSystemChange);
    return () => {
      window.removeEventListener("storage", handleStorage);
      colorSchemePreference.removeEventListener("change", handleSystemChange);
    };
  }, [theme]);

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.dataset.colorScheme =
      nextTheme === "oscuro" ||
      (nextTheme === "sistema" && window.matchMedia("(prefers-color-scheme: dark)").matches)
        ? "dark"
        : "light";
  }, []);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme debe usarse dentro de ThemeProvider");
  return context;
}
