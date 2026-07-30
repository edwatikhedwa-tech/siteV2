import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { LangContext, type Lang } from '@/context/langValue';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'ru';
    const saved = localStorage.getItem('portfolio-lang') as Lang | null;
    if (saved === 'ru' || saved === 'en') return saved;
    return navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'ru';
  });

  useEffect(() => {
    localStorage.setItem('portfolio-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = useCallback(() => setLang(l => (l === 'ru' ? 'en' : 'ru')), []);

  return (
    <LangContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LangContext.Provider>
  );
}
