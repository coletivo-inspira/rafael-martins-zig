import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE } from '../config';
import { useI18n } from '../i18n';
import { trackEvent } from '../lib/analytics';

// Barra fixa no rodapé do celular. Some no topo da página e quando o formulário está na tela.
const MobileBar = () => {
  const { t } = useI18n();
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const form = document.getElementById('contato');
    let formNaTela = false;
    const atualizar = () => setVisivel(window.scrollY > 500 && !formNaTela);
    const obs = form ? new IntersectionObserver(([e]) => { formNaTela = e.isIntersecting; atualizar(); }, { threshold: 0.15 }) : null;
    if (form && obs) obs.observe(form);
    window.addEventListener('scroll', atualizar, { passive: true });
    return () => { window.removeEventListener('scroll', atualizar); obs?.disconnect(); };
  }, []);

  return (
    <div className={`md:hidden fixed inset-x-0 bottom-0 z-50 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-white/90 backdrop-blur-xl border-t border-brand-line flex gap-3 transition-transform duration-300 ${
      visivel ? 'translate-y-0' : 'translate-y-full'
    }`}>
      <a href="#contato" onClick={() => trackEvent('cta_click', { local: 'barra_mobile' })} className="flex-1 btn-primary py-3.5">
        {t.nav.cta}
      </a>
      <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t.whatsapp)}`} target="_blank" rel="noopener noreferrer"
        aria-label="WhatsApp" onClick={() => trackEvent('whatsapp_click', { local: 'barra_mobile' })}
        className="w-14 shrink-0 rounded-xl bg-[#25D366] text-white flex items-center justify-center">
        <FaWhatsapp size={24} />
      </a>
    </div>
  );
};

export default MobileBar;
