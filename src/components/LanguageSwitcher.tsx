import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { LANGS, useI18n } from '../i18n';
import Flag from './Flag';

/** Seletor de idioma em menu suspenso (computador) */
export const LanguageDropdown = () => {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fechar = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', fechar);
    return () => document.removeEventListener('mousedown', fechar);
  }, []);

  const atual = LANGS.find((l) => l.id === lang)!;

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} aria-haspopup="listbox" aria-expanded={open} aria-label={t.nav.idioma}
        className="flex items-center gap-2 h-10 px-3 rounded-xl text-sm font-semibold text-white hover:bg-white/10 transition">
        <Flag lang={lang} /> {atual.label}
        <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul role="listbox" className="absolute right-0 mt-2 w-44 rounded-2xl bg-white p-1.5 shadow-xl shadow-brand-navy/20 ring-1 ring-brand-line">
          {LANGS.map((l) => (
            <li key={l.id}>
              <button role="option" aria-selected={l.id === lang} onClick={() => { setLang(l.id); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition ${
                  l.id === lang ? 'bg-brand-sky text-brand-blue font-semibold' : 'text-brand-ink hover:bg-brand-soft'
                }`}>
                <Flag lang={l.id} /> <span className="flex-1">{l.nome}</span>
                {l.id === lang && <Check size={15} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/** Seletor de idioma em botões lado a lado (menu do celular) */
export const LanguageButtons = ({ onPick }: { onPick?: () => void }) => {
  const { lang, setLang } = useI18n();
  return (
    <div className="grid grid-cols-4 gap-2">
      {LANGS.map((l) => (
        <button key={l.id} onClick={() => { setLang(l.id); onPick?.(); }} aria-pressed={l.id === lang}
          className={`flex flex-col items-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition ${
            l.id === lang ? 'bg-white text-brand-blue' : 'bg-white/10 text-white'
          }`}>
          <Flag lang={l.id} className="w-6 h-4" /> {l.label}
        </button>
      ))}
    </div>
  );
};
