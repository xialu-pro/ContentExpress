import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { zh, type Translations } from './zh';
import { en } from './en';

export type Language = 'zh' | 'en';

const translations: Record<Language, Translations> = { zh, en };

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (path: string) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && !Array.isArray(acc)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('content-express-lang') : null;
    return (saved as Language) || 'zh';
  });

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('content-express-lang', next);
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'zh' ? 'en' : 'zh');
  }, [lang, setLang]);

  const t = useCallback(
    (path: string) => {
      const value = getNestedValue(translations[lang], path);
      if (value === undefined) {
        // fallback to zh
        const fallback = getNestedValue(translations.zh, path);
        return typeof fallback === 'string' ? fallback : path;
      }
      return typeof value === 'string' ? value : path;
    },
    [lang]
  ) as (path: string) => string;

  return <I18nContext.Provider value={{ lang, setLang, toggleLang, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}
