import { useCallback, useContext } from 'react';
import { LangContext } from '@/context/langValue';
import { translate, type Bi } from '@/i18n/dict';

export function useLang() {
  const { lang, setLang, toggle } = useContext(LangContext);
  const t = useCallback((key: string) => translate(lang, key), [lang]);
  const pick = useCallback((value: Bi | string) => (typeof value === 'string' ? value : value[lang]), [lang]);
  return { lang, setLang, toggle, t, pick };
}
