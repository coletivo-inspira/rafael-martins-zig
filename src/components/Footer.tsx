import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { Mail } from 'lucide-react';
import { SITE } from '../config';
import { useI18n } from '../i18n';
import { LanguageButtons } from './LanguageSwitcher';
import ZigLogo from './ZigLogo';

const Footer = () => {
  const { t } = useI18n();
  const icone = 'w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 hover:text-white transition';
  return (
    <footer className="bg-brand-navy text-white/60 pt-14 pb-28 md:pb-12 px-5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_auto_auto] items-center gap-8 text-center md:text-left">
        <div>
          <ZigLogo className="h-9 w-auto mx-auto md:mx-0 mb-4" />
          <p className="font-display font-bold text-white text-xl">{SITE.nome}</p>
          <p className="text-sm">{t.footer.role}</p>
          <a href={`mailto:${SITE.email}`} className="mt-2 inline-block text-sm text-brand-cyan hover:underline">{SITE.email}</a>
        </div>
        <div className="w-64 mx-auto"><LanguageButtons /></div>
        <div className="flex gap-3 justify-center">
          <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={icone}><FaWhatsapp size={20} /></a>
          <a href={`mailto:${SITE.email}`} aria-label="E-mail" className={icone}><Mail size={18} /></a>
          {SITE.instagram && (
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={icone}><FaInstagram size={20} /></a>
          )}
        </div>
      </div>
      <p className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 text-xs text-center md:text-left">
        © {new Date().getFullYear()} {SITE.nome}. {t.footer.disclaimer}
      </p>
    </footer>
  );
};

export default Footer;
