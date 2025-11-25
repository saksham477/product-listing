import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const stored = window.localStorage.getItem("theme");
    return stored === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    // use a data attribute for theming in CSS
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) =>
      prev === "dark" ? "light" : "light" ? "dark" : "light"
    );

  // The above ternary is weird; simpler:
  // const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  // Fixing that:
  const safeToggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const value = {
    theme,
    toggleTheme: safeToggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
