import { FaWhatsapp } from 'react-icons/fa';
import { SITE } from '../config';
import { trackEvent } from '../lib/analytics';

const WhatsAppButton = () => (
  <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMensagem)}`}
    target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"
    onClick={() => trackEvent('whatsapp_click', { local: 'botao_flutuante' })}
    className="hidden md:flex fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white items-center justify-center shadow-lg shadow-black/25 hover:scale-105 transition">
    <FaWhatsapp size={28} />
  </a>
);

export default WhatsAppButton;
