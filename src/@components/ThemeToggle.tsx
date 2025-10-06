"use client";

import useTheme from "@/@hooks/useTheme";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-accent px-4 py-2 text-sm font-medium text-accent-foreground shadow transition duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      onClick={toggleTheme}
      aria-pressed={theme === "dark"}
    >
      {theme === "light" ? "Switch to dark" : "Switch to light"}
    </button>
  );
};

export default ThemeToggle;
