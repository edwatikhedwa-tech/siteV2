import { createContext } from 'react';

export type Lang = 'ru' | 'en';

export interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
}

export const LangContext = createContext<LangContextValue>({
  lang: 'ru',
  setLang: () => {},
  toggle: () => {},
});
