import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useI18n } from '../i18n';

const CaseStudy = () => {
  const { t } = useI18n();
  const c = t.caseStudy;
  const [destaque, ...resto] = c.stats;
  return (
    <section id="case" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark text-white p-8 md:p-14">
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-brand-cyan/20 blur-3xl" />
          <div className="relative grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-sm font-semibold">
                <Quote size={14} className="text-brand-cyan" /> {c.eyebrow}
              </span>
              <h2 className="mt-5 text-3xl md:text-4xl font-extrabold leading-tight">{c.title}</h2>
              <p className="mt-5 text-lg text-white/80 leading-relaxed">{c.text}</p>
              <p className="mt-6 text-xs text-white/55">{c.source}</p>
            </div>
            <div>
              <div className="rounded-[1.5rem] bg-white text-brand-navy p-7">
                <p className="font-display font-extrabold text-6xl md:text-7xl text-brand-blue tracking-tight">{destaque.valor}</p>
                <p className="mt-1 text-zinc-600 font-medium">{destaque.label}</p>
              </div>
              <div className="mt-3 grid grid-cols-1 min-[440px]:grid-cols-3 gap-2 sm:gap-3">
                {resto.map((s) => (
                  <div key={s.label} className="flex items-baseline gap-3 min-[440px]:block rounded-2xl bg-white/10 ring-1 ring-white/15 px-4 py-3 sm:p-4">
                    <p className="shrink-0 font-display font-extrabold text-2xl md:text-3xl">{s.valor}</p>
                    <p className="min-[440px]:mt-1 text-sm min-[440px]:text-xs md:text-sm text-white/70 leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudy;
