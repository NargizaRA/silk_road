import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useCms } from '@/context/CmsContext';
import type { SiteDictionary } from '@/i18n/types';
import type { Language } from '@/types/navigation';

const STORAGE_KEY = 'silk-road-language';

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
  const { content } = useCms();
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
    <LanguageContext.Provider value={{ lang, setLang, t: content.translations[lang] }}>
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
