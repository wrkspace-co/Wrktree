"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import useSettings from "@/@hooks/useSettings";
import type Settings from "@/@types/Settings";

type ThemeVariant = Settings["default_theme"];

type ThemeContextValue = {
  theme: ThemeVariant;
  isDark: boolean;
  setTheme: (theme: ThemeVariant) => void;
  toggleTheme: () => void;
  colors: Settings["colors"][ThemeVariant];
};

const storageKey = "wrkspace-theme";

export const themeContext = createContext<ThemeContextValue | null>(null);

const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const settings = useSettings();
  const [theme, setThemeState] = useState<ThemeVariant>('dark');

  const palette = useMemo(() => settings.colors[theme], [settings.colors, theme]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const stored = window.localStorage.getItem(storageKey);
    if (stored === "light" || stored === "dark") {
      setThemeState(stored as ThemeVariant);
      return;
    }

    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

    setThemeState(prefersDark ? "dark" : settings.default_theme);
  }, [settings.default_theme]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = (event: MediaQueryListEvent) => {
      const stored = window.localStorage.getItem(storageKey);
      if (stored === "light" || stored === "dark") {
        return;
      }
      setThemeState(event.matches ? "dark" : "light");
    };

    media.addEventListener("change", listener);

    return () => media.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const root = document.documentElement;
    Object.entries(palette).forEach(([token, value]) => {
      const cssVar = `--theme-${token.replace(/_/g, "-")}`;
      root.style.setProperty(cssVar, value);
    });

    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
  }, [theme, palette]);

  const themeStyle = useMemo(() => {
    return Object.entries(palette).reduce((acc, [token, value]) => {
      acc[`--theme-${token.replace(/_/g, "-")}`] = value;
      return acc;
    }, {} as Record<string, string>);
  }, [palette]);

  const selectTheme = useCallback((next: ThemeVariant) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(storageKey, next);
    }
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next = current === "light" ? "dark" : "light";
      if (typeof window !== "undefined") {
        window.localStorage.setItem(storageKey, next);
      }
      return next;
    });
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      isDark: theme === "dark",
      setTheme: selectTheme,
      toggleTheme,
      colors: palette,
    }),
    [theme, selectTheme, toggleTheme, palette],
  );

  return (
    <themeContext.Provider value={value}>
      <div
        className="min-h-screen bg-background text-foreground transition-[background-color,color] duration-300"
        style={themeStyle as CSSProperties}
      >
        {children}
      </div>
    </themeContext.Provider>
  );
};

export const useThemeContext = () => {
  const context = useContext(themeContext);

  if (!context) {
    throw new Error("useThemeContext must be used within a ThemeProvider");
  }

  return context;
};

export default ThemeProvider;
