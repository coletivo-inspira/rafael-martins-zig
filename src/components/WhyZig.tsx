import { motion } from 'framer-motion';
import { DoorOpen, Wallet, LayoutDashboard, WifiOff, Headphones } from 'lucide-react';
import { useI18n } from '../i18n';

const ICONES = [DoorOpen, Wallet, LayoutDashboard, WifiOff, Headphones];

const WhyZig = () => {
  const { t } = useI18n();
  const w = t.why;
  return (
    <section id="por-que" className="py-20 md:py-28 bg-brand-soft">
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        <div className="sm:col-span-2 lg:col-span-1 lg:pr-6 pb-4 lg:pb-0">
          <span className="eyebrow">{w.eyebrow}</span>
          <h2 className="mt-4 text-3xl md:text-[2.5rem] leading-tight font-extrabold text-brand-navy">{w.title}</h2>
        </div>
        {w.items.map((it, i) => {
          const Icon = ICONES[i];
          return (
            <motion.div key={it.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.05 }}
              className="relative flex sm:block gap-4 rounded-[1.5rem] bg-white p-5 sm:p-7 ring-1 ring-brand-line overflow-hidden">
              <span className="hidden sm:block absolute top-4 right-6 font-display font-extrabold text-7xl leading-none text-brand-sky select-none" aria-hidden="true">{i + 1}</span>
              <span className="relative shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-brand-blue text-white flex items-center justify-center"><Icon size={22} /></span>
              <div className="relative">
                <h3 className="sm:mt-5 text-lg font-bold text-brand-navy">{it.title}</h3>
                <p className="mt-1 sm:mt-2 text-zinc-600 leading-relaxed">{it.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyZig;
