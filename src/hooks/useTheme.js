import { useCallback } from "react";

const THEME_COLOR = { dark: "#0c0e13", light: "#f6f7fa" };

/**
 * The class on <html> is the only source of truth: an inline script in index.html
 * sets it before first paint, and CSS shows the matching toggle icon.
 */
export function useToggleTheme() {
  return useCallback(() => {
    const dark = document.documentElement.classList.toggle("dark");
    const theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked; the theme still changes for this page.
    }
  }, []);
}
