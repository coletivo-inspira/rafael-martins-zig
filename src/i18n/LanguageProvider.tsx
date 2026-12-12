import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { DICTS, I18nContext, idiomaInicial, salvarIdioma, type Lang } from './index';
import { trackEvent } from '../lib/analytics';

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(idiomaInicial);
  const t = DICTS[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang, t]);

  const value = useMemo(() => ({
    lang,
    t,
    setLang: (l: Lang) => { setLangState(l); salvarIdioma(l); trackEvent('idioma', { idioma: l }); },
  }), [lang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export default LanguageProvider;
