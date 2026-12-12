import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useI18n } from '../i18n';

const FAQ = () => {
  const { t } = useI18n();
  const [aberta, setAberta] = useState<number | null>(0);
  return (
    <section id="duvidas" className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-5 md:px-10">
        <div className="text-center">
          <span className="eyebrow">{t.faq.eyebrow}</span>
          <h2 className="mt-4 text-3xl md:text-[2.5rem] leading-tight font-extrabold text-brand-navy">{t.faq.title}</h2>
        </div>
        <div className="mt-12 space-y-3">
          {t.faq.items.map((q, i) => {
            const on = aberta === i;
            return (
              <div key={i} className={`rounded-2xl transition ${on ? 'bg-brand-soft ring-1 ring-brand-line' : 'bg-white ring-1 ring-brand-line hover:ring-brand-blue/30'}`}>
                <button onClick={() => setAberta(on ? null : i)} aria-expanded={on}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-bold text-brand-navy md:text-lg">
                  {q.q}
                  <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition ${on ? 'bg-brand-blue text-white rotate-45' : 'bg-brand-sky text-brand-blue'}`}>
                    <Plus size={18} />
                  </span>
                </button>
                {on && <p className="px-6 pb-6 -mt-1 text-zinc-600 leading-relaxed">{q.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
