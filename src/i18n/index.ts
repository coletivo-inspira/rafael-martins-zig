import { createContext, useContext } from 'react';
import pt, { type Dict } from './pt';
import en from './en';
import es from './es';
import fr from './fr';

export type Lang = 'pt' | 'en' | 'es' | 'fr';

export const LANGS: { id: Lang; label: string; nome: string }[] = [
  { id: 'pt', label: 'PT', nome: 'Português' },
  { id: 'en', label: 'EN', nome: 'English' },
  { id: 'es', label: 'ES', nome: 'Español' },
  { id: 'fr', label: 'FR', nome: 'Français' },
];

export const DICTS: Record<Lang, Dict> = { pt, en, es, fr };

const STORAGE = 'rm_lang';

/** Idioma inicial: ?lang= na URL (útil em campanhas) → escolha salva → idioma do navegador → português */
export function idiomaInicial(): Lang {
  const valido = (v: string | null | undefined): v is Lang => !!v && v in DICTS;
  try {
    const url = new URLSearchParams(window.location.search).get('lang');
    if (valido(url)) return url;
    const salvo = localStorage.getItem(STORAGE);
    if (valido(salvo)) return salvo;
  } catch { /* storage indisponível */ }
  const nav = (navigator.language || 'pt').slice(0, 2).toLowerCase();
  return valido(nav) ? nav : 'pt';
}

export function salvarIdioma(lang: Lang) {
  try { localStorage.setItem(STORAGE, lang); } catch { /* storage indisponível */ }
}

type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void };
export const I18nContext = createContext<Ctx>({ lang: 'pt', t: pt, setLang: () => {} });
export const useI18n = () => useContext(I18nContext);
