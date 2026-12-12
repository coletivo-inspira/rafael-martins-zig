import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE } from '../config';
import { useI18n } from '../i18n';
import { trackEvent } from '../lib/analytics';
import { LanguageDropdown, LanguageButtons } from './LanguageSwitcher';
import ZigLogo from './ZigLogo';

const Navbar = () => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: t.nav.solucoes, href: '#solucoes' },
    { name: t.nav.pagamento, href: '#pagamento' },
    { name: t.nav.porque, href: '#por-que' },
    { name: t.nav.caso, href: '#case' },
    { name: t.nav.duvidas, href: '#duvidas' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 bg-brand-blue transition-shadow ${scroll ? 'shadow-lg shadow-brand-navy/20' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-[72px] flex items-center justify-between gap-6">
        <a href="#inicio" className="flex items-center gap-3 text-white">
          <ZigLogo className="h-8 md:h-9 w-auto" />
          <span className="w-px h-8 bg-white/25" aria-hidden="true" />
          <span className="flex flex-col leading-tight">
            <span className="font-display font-bold text-[17px]">{SITE.nome}</span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-cyan">{t.nav.tagline}</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] font-medium text-white/85 hover:text-white transition-colors">{l.name}</a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <LanguageDropdown />
          <a href="#contato" onClick={() => trackEvent('cta_click', { local: 'navbar' })} className="btn-primary h-11 px-5 text-sm">
            {t.nav.cta}
          </a>
        </div>

        <button className="lg:hidden text-white p-2 -mr-2" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-brand-blue border-t border-white/15">
            <div className="flex flex-col px-5 py-5 gap-1">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-white/90 font-medium border-b border-white/10">{l.name}</a>
              ))}
              <p className="mt-5 mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">{t.nav.idioma}</p>
              <LanguageButtons onPick={() => setOpen(false)} />
              <a href="#contato" onClick={() => { setOpen(false); trackEvent('cta_click', { local: 'menu_mobile' }); }} className="mt-5 btn-primary py-3.5">
                {t.nav.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
