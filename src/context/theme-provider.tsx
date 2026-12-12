import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext } from "./theme-context";
import type { Theme } from "../types/types";

const getInitialTheme = (theme: string | null): Theme =>
  theme === "light" || theme === "dark" ? theme : "light";

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() =>
    getInitialTheme(localStorage.getItem("currentTheme")),
  );
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("currentTheme", theme);
  }, [theme]);

  return <ThemeContext value={{ theme, setTheme }}>{children}</ThemeContext>;
};
