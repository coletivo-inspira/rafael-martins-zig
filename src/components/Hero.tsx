import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useI18n } from '../i18n';
import { trackEvent } from '../lib/analytics';
import imgHero from '../assets/hero-solucoes-zig.webp';

const Hero = () => {
  const { t } = useI18n();
  return (
    <section id="inicio" className="relative overflow-hidden bg-white pt-[72px]">
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-brand-sky blur-3xl opacity-80 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-10 pt-12 pb-14 md:pt-20 md:pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-sky text-brand-blue text-sm font-semibold">
            <Sparkles size={15} /> {t.hero.badge}
          </span>
          <h1 className="mt-6 text-[2.5rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem] font-extrabold text-brand-navy">
            {t.hero.title}<span className="text-brand-blue">{t.hero.titleHighlight}</span>
          </h1>
          <p className="mt-6 text-lg text-zinc-600 max-w-xl leading-relaxed">{t.hero.text}</p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <a href="#contato" onClick={() => trackEvent('cta_click', { local: 'hero' })} className="group btn-primary px-7 py-4 text-[17px]">
              {t.hero.cta} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#solucoes" className="inline-flex items-center justify-center px-7 py-4 rounded-xl border-2 border-brand-line text-brand-blue font-bold hover:border-brand-blue transition">
              {t.hero.cta2}
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative">
          <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-brand-sky to-brand-cyan/30 blur-3xl" aria-hidden="true" />
          <img src={imgHero} alt={t.hero.imgAlt} width={847} height={615} className="relative w-full h-auto drop-shadow-[0_30px_40px_rgba(0,45,140,0.18)]" />
        </motion.div>
      </div>

      {/* Números da Zig */}
      <div className="bg-brand-soft border-y border-brand-line">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-10 md:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
            {t.stats.items.map((s) => (
              <div key={s.label} className="lg:border-l lg:first:border-l-0 border-brand-line lg:pl-8 lg:first:pl-0">
                <p className="font-display font-extrabold text-[2rem] min-[380px]:text-4xl md:text-5xl text-brand-blue tracking-tight whitespace-nowrap">{s.valor}</p>
                <p className="mt-1 text-zinc-600">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-zinc-500">{t.stats.note}</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
