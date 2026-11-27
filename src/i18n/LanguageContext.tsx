import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Language } from '@/types/navigation';
import type { SiteDictionary } from '@/i18n/types';
import { de } from '@/i18n/de';
import { en } from '@/i18n/en';
import { ru } from '@/i18n/ru';

const STORAGE_KEY = 'silk-road-language';

const DICTIONARIES: Record<Language, SiteDictionary> = { de, en, ru };

export const SUPPORTED_LANGUAGES: { code: Language; label: string; nativeName: string }[] = [
  { code: 'de', label: 'DE', nativeName: 'Deutsch' },
  { code: 'en', label: 'EN', nativeName: 'English' },
  { code: 'ru', label: 'RU', nativeName: 'Русский' },
];

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: SiteDictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'de' || saved === 'en' || saved === 'ru') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'de';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  function setLang(next: Language) {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: DICTIONARIES[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

