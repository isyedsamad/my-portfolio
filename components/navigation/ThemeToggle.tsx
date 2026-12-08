"use client";

import { useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    const theme = saved === "light" ? "light" : "dark";
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(theme);
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    const next = isDark ? "light" : "dark";
    localStorage.setItem("portfolio-theme", next);
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="flex items-center justify-center w-[48px] h-full border-r border-line text-ink-secondary hover:text-ink hover:bg-surface transition-colors cursor-pointer"
    >
      <Sun className="w-4 h-4 hidden dark:block" />
      <Moon className="w-4 h-4 block dark:hidden" />
    </button>
  );
}
