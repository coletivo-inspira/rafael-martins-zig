import { motion } from 'framer-motion';
import { useI18n } from '../i18n';
import imgMaquininha from '../assets/pdv-maquininhas.webp';
import imgTotem from '../assets/pdv-totem.webp';
import imgApp from '../assets/pdv-app.webp';

const IMAGENS = [imgMaquininha, imgTotem, imgApp];

const PaymentOptions = () => {
  const { t } = useI18n();
  const p = t.payment;
  return (
    <section id="pagamento" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="max-w-2xl">
          <span className="eyebrow">{p.eyebrow}</span>
          <h2 className="mt-4 text-3xl md:text-[2.75rem] leading-tight font-extrabold text-brand-navy">{p.title}</h2>
          <p className="mt-4 text-zinc-600 text-lg">{p.text}</p>
        </div>
        <div className="mt-12 -mx-5 px-5 md:mx-0 md:px-0 flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar">
          {p.items.map((o, i) => (
            <motion.article key={o.title}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group snap-start shrink-0 w-[82%] sm:w-[60%] md:w-auto rounded-[1.75rem] bg-brand-soft p-3 ring-1 ring-brand-line hover:ring-brand-blue/30 hover:shadow-xl hover:shadow-brand-blue/10 transition">
              <div className="aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-brand-navy">
                <img src={IMAGENS[i]} alt={o.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
              <div className="px-4 pt-6 pb-5">
                <span className="inline-block px-3 py-1 rounded-full bg-white text-brand-blue text-xs font-bold ring-1 ring-brand-line">{o.tag}</span>
                <h3 className="mt-4 text-xl font-bold text-brand-blue">{o.title}</h3>
                <p className="mt-2 text-zinc-600 leading-relaxed">{o.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="md:hidden mt-4 text-xs text-zinc-400">{p.swipe}</p>
      </div>
    </section>
  );
};

export default PaymentOptions;
