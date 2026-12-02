import { useContext } from "react";
import { ThemeContext } from "../context/themeContext1.js";

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside a ThemeProvider");
  }
  return ctx;
}