import React, { createContext, useContext, useState, useEffect } from "react";
import { Language } from "../types";
import { translations, Translations } from "../data/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Check saved preference in localStorage
    const saved = localStorage.getItem("lisosbyju_lang") as Language;
    if (saved && (saved === "pt" || saved === "es" || saved === "en")) {
      return saved;
    }
    // Check navigator language
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith("pt")) return "pt";
    if (browserLang.startsWith("es")) return "es";
    if (browserLang.startsWith("en")) return "en";
    return "pt"; // Default to Portuguese
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("lisosbyju_lang", lang);
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = {
    language,
    setLanguage,
    t: translations[language] || translations.pt
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
