import { useState } from 'react';
import { motion } from 'framer-motion';
import { Ticket, CreditCard, LayoutDashboard, Users, Plus, Check, ArrowRight, ChevronRight } from 'lucide-react';
import { useI18n } from '../i18n';
import { trackEvent } from '../lib/analytics';

const ICONES = { ingressos: Ticket, consumo: CreditCard, gestao: LayoutDashboard, publico: Users } as const;

const Solutions = () => {
  const { t, lang } = useI18n();
  const s = t.solutions;
  const [ativa, setAtiva] = useState(0);
  const f = s.tabs[ativa];
  const IconeAtivo = ICONES[f.id as keyof typeof ICONES] ?? Ticket;

  const escolher = (i: number) => {
    if (i === ativa) return;
    setAtiva(i);
    trackEvent('solucao_aba', { aba: s.tabs[i].id });
  };

  return (
    <section id="solucoes" className="py-20 md:py-28 bg-brand-soft">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="max-w-2xl">
          <span className="eyebrow">{s.eyebrow}</span>
          <h2 className="mt-4 text-3xl md:text-[2.75rem] leading-tight font-extrabold text-brand-navy">{s.title}</h2>
          <p className="mt-4 text-zinc-600 text-lg">{s.text}</p>
        </div>

        <div className="mt-10 md:mt-12 grid lg:grid-cols-[320px_1fr] gap-4 lg:gap-6 items-start">
          {/* Frentes: grade 2x2 no celular, coluna no computador */}
          <div role="tablist" aria-orientation="vertical" className="grid grid-cols-2 lg:grid-cols-1 gap-3">
            {s.tabs.map((x, i) => {
              const Icon = ICONES[x.id as keyof typeof ICONES] ?? Ticket;
              const on = i === ativa;
              return (
                <button key={x.id} role="tab" aria-selected={on} onClick={() => escolher(i)}
                  className={`group relative text-left rounded-2xl p-4 lg:p-5 transition-all duration-300 ${
                    on
                      ? 'bg-brand-blue text-white shadow-xl shadow-brand-blue/25 lg:translate-x-2'
                      : 'bg-white text-brand-ink ring-1 ring-brand-line hover:ring-brand-blue/40 hover:-translate-y-0.5 lg:hover:translate-y-0 lg:hover:translate-x-1'
                  }`}>
                  <div className="flex flex-col items-start lg:flex-row lg:items-center gap-2.5 lg:gap-3">
                    <span className={`w-10 h-10 lg:w-11 lg:h-11 shrink-0 rounded-xl flex items-center justify-center transition ${
                      on ? 'bg-white/15 text-brand-cyan' : 'bg-brand-sky text-brand-blue group-hover:bg-brand-blue group-hover:text-white'
                    }`}>
                      <Icon size={21} />
                    </span>
                    <div className="min-w-0 flex-1 w-full">
                      <p className="font-bold text-[15px] lg:text-base leading-tight break-words">{x.tab}</p>
                      <p className={`mt-0.5 text-xs lg:text-sm ${on ? 'text-white/75' : 'text-zinc-500'}`}>{x.items.length} {s.features}</p>
                    </div>
                    <ChevronRight size={18} className={`hidden lg:block shrink-0 transition ${on ? 'text-brand-cyan translate-x-0.5' : 'text-zinc-300 group-hover:text-brand-blue'}`} />
                  </div>
                  <p className={`hidden lg:block mt-3 text-sm leading-snug ${on ? 'text-white/80' : 'text-zinc-500'}`}>{x.title}</p>
                </button>
              );
            })}
          </div>

          {/* Painel com os recursos da frente escolhida */}
          <div role="tabpanel" className="relative overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-brand-line p-6 md:p-9">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-brand-sky blur-2xl pointer-events-none" aria-hidden="true" />
            <div className="relative flex items-start gap-4">
              <span className="hidden sm:flex w-14 h-14 shrink-0 rounded-2xl bg-brand-blue text-white items-center justify-center shadow-lg shadow-brand-blue/30">
                <IconeAtivo size={26} />
              </span>
              <div className="flex-1">
                <h3 className="text-2xl md:text-[1.75rem] leading-tight font-bold text-brand-navy">{f.title}</h3>
                <p className="mt-2 text-zinc-600">{f.text}</p>
              </div>
            </div>

            <div className="relative mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-500">
              <span className="inline-flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-brand-blue text-white flex items-center justify-center"><Check size={12} /></span>
                {f.items.filter((it) => !('o' in it && it.o)).length} {s.features}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-brand-cyan/30 text-brand-cyan-ink flex items-center justify-center"><Plus size={12} /></span>
                {s.optional}
              </span>
            </div>

            <ul key={f.id + lang} className="relative mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
              {f.items.map((it, i) => {
                const opc = 'o' in it && it.o;
                return (
                  <motion.li key={it.n}
                    initial={{ y: 8 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 500, damping: 30, delay: i * 0.02 }}
                    className={`group flex items-center gap-3 rounded-xl px-4 py-3.5 text-[15px] leading-tight font-medium transition-all duration-200 cursor-default ${
                      opc
                        ? 'bg-brand-cyan/10 ring-1 ring-brand-cyan/40 hover:bg-brand-cyan/20'
                        : 'bg-brand-soft ring-1 ring-transparent hover:bg-white hover:ring-brand-blue/30 hover:shadow-md hover:shadow-brand-blue/10'
                    } hover:-translate-y-0.5`}>
                    <span className={`w-6 h-6 shrink-0 rounded-lg flex items-center justify-center transition ${
                      opc ? 'bg-brand-cyan/30 text-brand-cyan-ink' : 'bg-brand-blue text-white group-hover:scale-110'
                    }`}>
                      {opc ? <Plus size={14} /> : <Check size={14} />}
                    </span>
                    <span className="text-brand-ink">{it.n}</span>
                  </motion.li>
                );
              })}
            </ul>

            <div className="relative mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <a href="#contato" onClick={() => trackEvent('cta_click', { local: `solucao_${f.id}` })} className="group btn-secondary px-6 py-3.5">
                {s.cta} <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </a>
              {/* Pontos para trocar de frente */}
              <div className="flex items-center gap-2 sm:ml-auto" aria-hidden="true">
                {s.tabs.map((x, i) => (
                  <button key={x.id} tabIndex={-1} onClick={() => escolher(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${i === ativa ? 'w-8 bg-brand-blue' : 'w-2 bg-brand-line hover:bg-brand-blue/40'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
