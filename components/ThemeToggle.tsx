"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export default function ThemeToggle() {
  const { language } = useLanguage();
  const label = language === "es" ? "Cambiar tema" : "Change theme";

  useEffect(() => {
    const restoreTheme = () => {
      document.documentElement.classList.toggle("dark", localStorage.getItem("theme") === "dark");
    };
    restoreTheme();
    window.addEventListener("storage", restoreTheme);
    return () => window.removeEventListener("storage", restoreTheme);
  }, []);

  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-lg border border-gray-300 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
    >
      <Moon size={18} aria-hidden="true" className="dark:hidden" />
      <Sun size={18} aria-hidden="true" className="hidden dark:block" />
    </button>
  );
}
