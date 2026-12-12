import { ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE } from '../config';
import { useI18n } from '../i18n';
import { trackEvent } from '../lib/analytics';

const FinalCTA = () => {
  const { t } = useI18n();
  return (
    <section className="bg-brand-soft border-t border-brand-line py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-5 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy">{t.final.title}</h2>
        <p className="mt-4 text-lg text-zinc-600">{t.final.text}</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#contato" onClick={() => trackEvent('cta_click', { local: 'cta_final' })} className="group btn-primary px-8 py-4">
            {t.final.cta} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t.whatsapp)}`} target="_blank" rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { local: 'cta_final' })}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white ring-1 ring-brand-line text-brand-navy font-bold hover:ring-[#25D366] transition">
            <FaWhatsapp size={20} className="text-[#25D366]" /> {t.final.wa}
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
