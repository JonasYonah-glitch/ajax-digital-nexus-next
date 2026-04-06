'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// PT is bundled inline (critical path) — other languages lazy-loaded on demand
import pt from '@/i18n/locales/pt.json';

export type Language = 'pt' | 'en' | 'es';

type Translations = Record<string, string>;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, fallback?: string) => string;
}

const STORAGE_KEY = 'preferred-language';
const SUPPORTED: Language[] = ['pt', 'en', 'es'];

// Cache for loaded translations
const translationsCache: Record<Language, Translations> = {
  pt,
  en: pt, // fallback to PT until loaded
  es: pt,
};

// Lazy loaders for non-default languages
const lazyLoaders: Record<string, () => Promise<{ default: Translations }>> = {
  en: () => import('@/i18n/locales/en.json'),
  es: () => import('@/i18n/locales/es.json'),
};

function getSavedLanguage(): Language {
  if (typeof window === 'undefined') return 'pt';
  const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
  return saved && SUPPORTED.includes(saved) ? saved : 'pt';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getSavedLanguage);
  const [, forceUpdate] = useState(0);

  const setLanguage = useCallback((lang: Language) => {
    if (!SUPPORTED.includes(lang)) return;
    if (typeof window !== 'undefined') localStorage.setItem(STORAGE_KEY, lang);

    if (lang !== 'pt' && translationsCache[lang] === pt && lazyLoaders[lang]) {
      // Load translations then switch
      lazyLoaders[lang]().then((mod) => {
        translationsCache[lang] = mod.default;
        setLanguageState(lang);
        forceUpdate((n) => n + 1);
      });
    } else {
      setLanguageState(lang);
    }
  }, []);

  // On mount, load saved language's translations if needed
  useEffect(() => {
    if (language !== 'pt' && translationsCache[language] === pt && lazyLoaders[language]) {
      lazyLoaders[language]().then((mod) => {
        translationsCache[language] = mod.default;
        forceUpdate((n) => n + 1);
      });
    }
  }, [language]);

  const t = useCallback((key: string, fallback?: string): string => {
    const value = translationsCache[language]?.[key];
    if (value && value !== key) return value;
    // Fallback chain: current lang → PT → fallback → key
    const ptValue = pt[key as keyof typeof pt];
    if (ptValue) return ptValue;
    return fallback ?? key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
