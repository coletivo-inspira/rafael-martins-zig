import { ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE } from '../config';
import { trackEvent } from '../lib/analytics';

const FinalCTA = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white py-16 md:py-20">
    <div className="absolute inset-0 grid-bg opacity-50" />
    <div className="relative max-w-4xl mx-auto px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold">Ainda com dúvida? Fala direto comigo.</h2>
      <p className="mt-4 text-lg text-white/75">Me conta como é o seu evento e eu te mostro como a Zig resolve ingresso e consumo de ponta a ponta.</p>
      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#contato" onClick={() => trackEvent('cta_click', { local: 'cta_final' })} className="group btn-primary px-8 py-4">
          Quero uma proposta <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </a>
        <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMensagem)}`} target="_blank" rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { local: 'cta_final' })}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/30 hover:bg-white/10 transition font-semibold">
          <FaWhatsapp size={20} /> Chamar no WhatsApp
        </a>
      </div>
    </div>
  </section>
);

export default FinalCTA;
