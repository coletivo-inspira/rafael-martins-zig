import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE } from '../config';
import { trackEvent } from '../lib/analytics';

const links = [
  { name: 'Soluções', href: '#solucoes' },
  { name: 'Vantagens', href: '#vantagens' },
  { name: 'Como funciona', href: '#como-funciona' },
  { name: 'Dúvidas', href: '#duvidas' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scroll ? 'bg-brand-navy/85 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <a href="#inicio" className="flex flex-col leading-tight text-white">
          <span className="font-display font-bold text-lg">{SITE.nome}</span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-brand-cyan">Soluções Zig para eventos</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.name} href={l.href} className="text-sm text-white/70 hover:text-white transition-colors">{l.name}</a>
          ))}
          <a
            href="#contato"
            onClick={() => trackEvent('cta_click', { local: 'navbar' })}
            className="px-5 py-2.5 rounded-full bg-brand-cyan text-brand-navy text-sm font-semibold hover:brightness-110 transition"
          >
            Quero uma proposta
          </a>
        </div>

        <button className="md:hidden text-white" aria-label="Abrir menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}
            className="md:hidden bg-brand-navy border-t border-white/10"
          >
            <div className="flex flex-col p-6 gap-5">
              {links.map((l) => (
                <a key={l.name} href={l.href} onClick={() => setOpen(false)} className="text-white/80">{l.name}</a>
              ))}
              <a href="#contato" onClick={() => { setOpen(false); trackEvent('cta_click', { local: 'menu_mobile' }); }}
                className="text-center px-5 py-3 rounded-full bg-brand-cyan text-brand-navy font-semibold">
                Quero uma proposta
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
