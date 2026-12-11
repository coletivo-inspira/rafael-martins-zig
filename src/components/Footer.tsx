import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { Mail } from 'lucide-react';
import { SITE } from '../config';

const Footer = () => (
  <footer className="bg-brand-navy text-white/60 pt-12 pb-28 md:pb-12 px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
      <div>
        <p className="font-display font-bold text-white text-lg">{SITE.nome}</p>
        <p className="text-sm">{SITE.cargo}</p>
      </div>
      <div className="flex gap-4">
        <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10 hover:text-white transition"><FaWhatsapp size={20} /></a>
        <a href={`mailto:${SITE.email}`} aria-label="E-mail" className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10 hover:text-white transition"><Mail size={18} /></a>
        {SITE.instagram && (
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10 hover:text-white transition"><FaInstagram size={20} /></a>
        )}
      </div>
    </div>
    <p className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/10 text-xs text-center md:text-left">
      © {new Date().getFullYear()} {SITE.nome}. Zig, Zig Tickets e ZigPay são marcas da Zig. Este é um canal de atendimento comercial para produtores de eventos.
    </p>
  </footer>
);

export default Footer;
