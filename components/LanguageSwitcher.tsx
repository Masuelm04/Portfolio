"use client";

import { useLanguage } from "./LanguageProvider";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700">
      <button
        type="button"
        lang="en"
        aria-label="English"
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
        className={
          language === "en"
            ? "cursor-pointer font-bold text-blue-600"
            : "cursor-pointer text-gray-500 dark:text-gray-400"
        }
      >
        EN
      </button>

      <span aria-hidden="true" className="mx-2 text-gray-400">
        |
      </span>

      <button
        type="button"
        lang="es"
        aria-label="Español"
        aria-pressed={language === "es"}
        onClick={() => setLanguage("es")}
        className={
          language === "es"
            ? "cursor-pointer font-bold text-blue-600"
            : "cursor-pointer text-gray-500 dark:text-gray-400"
            
        }
      >
        ES
      </button>
    </div>
  );
}