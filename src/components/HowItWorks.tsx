import { useI18n } from '../i18n';

const HowItWorks = () => {
  const { t } = useI18n();
  const h = t.how;
  return (
    <section id="como-funciona" className="py-20 md:py-24 bg-white border-t border-brand-line">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <span className="eyebrow">{h.eyebrow}</span>
        <h2 className="mt-4 text-3xl md:text-[2.5rem] leading-tight font-extrabold text-brand-navy max-w-2xl">{h.title}</h2>

        <ol className="relative mt-12 md:mt-16 grid md:grid-cols-4 gap-8 md:gap-6">
          <span aria-hidden="true" className="hidden md:block absolute left-[12.5%] right-[12.5%] top-6 h-0.5 bg-brand-line" />
          {h.steps.map((p, i) => (
            <li key={p.title} className="relative flex md:flex-col md:items-center md:text-center gap-5 md:gap-4">
              {i < h.steps.length - 1 && <span aria-hidden="true" className="md:hidden absolute left-6 top-12 -bottom-8 w-0.5 bg-brand-line" />}
              <span className="relative z-10 shrink-0 w-12 h-12 rounded-2xl bg-brand-blue text-white font-display font-extrabold text-lg flex items-center justify-center ring-8 ring-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold text-brand-navy">{p.title}</h3>
                <p className="mt-1 text-zinc-600">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
