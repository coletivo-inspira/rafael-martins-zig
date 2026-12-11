import { useMemo, useRef, useState } from 'react';
import { Calculator as CalcIcon, CreditCard, ScanLine, Users, ArrowRight } from 'lucide-react';
import { CALC } from '../config';
import { calcular, salvarEstimativa } from '../lib/calc';
import { trackEvent } from '../lib/analytics';

const fmt = (n: number) => n.toLocaleString('pt-BR');

const Calculator = () => {
  const [publico, setPublico] = useState(1500);
  const [horas, setHoras] = useState(6);
  const [perfil, setPerfil] = useState(CALC.perfis[0].id);
  const usou = useRef(false);

  const r = useMemo(() => calcular(publico, horas, perfil), [publico, horas, perfil]);

  const mexeu = () => {
    if (!usou.current) { usou.current = true; trackEvent('calculadora_uso'); }
  };

  const levarParaFormulario = () => {
    salvarEstimativa(r);
    trackEvent('calculadora_cta', { publico, pdvs: r.pdvs });
  };

  return (
    <section id="calculadora" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">Simulador</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Quantos PDVs o seu evento precisa?</h2>
          <p className="mt-4 text-zinc-600 text-lg">Mova os controles e veja uma estimativa de maquininhas no bar e aparelhos na portaria para o seu público não pegar fila.</p>
        </div>

        <div className="mt-12 grid lg:grid-cols-[1.05fr_0.95fr] gap-6">
          {/* Entradas */}
          <div className="rounded-3xl border border-zinc-200 bg-brand-soft p-7 md:p-9 space-y-8">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="calc-publico" className="font-semibold">Público esperado</label>
                <div className="flex items-center gap-2">
                  <input type="number" min={50} max={100000} step={50} value={publico}
                    onChange={(e) => { mexeu(); setPublico(Math.min(100000, Math.max(50, Number(e.target.value) || 50))); }}
                    aria-label="Público esperado (número)"
                    className="w-28 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-right font-display font-bold text-lg outline-none focus:border-brand-blue" />
                  <span className="text-sm text-zinc-500">pessoas</span>
                </div>
              </div>
              <input id="calc-publico" type="range" min={100} max={30000} step={100} value={Math.min(publico, 30000)}
                onChange={(e) => { mexeu(); setPublico(Number(e.target.value)); }}
                className="mt-4 w-full accent-brand-blue" />
              <div className="flex justify-between text-xs text-zinc-400 mt-1"><span>100</span><span>30.000+</span></div>
            </div>

            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="calc-horas" className="font-semibold">Duração do evento</label>
                <span className="font-display font-bold text-lg">{horas} h</span>
              </div>
              <input id="calc-horas" type="range" min={2} max={14} step={1} value={horas}
                onChange={(e) => { mexeu(); setHoras(Number(e.target.value)); }}
                className="mt-4 w-full accent-brand-blue" />
              <div className="flex justify-between text-xs text-zinc-400 mt-1"><span>2 h</span><span>14 h</span></div>
            </div>

            <fieldset>
              <legend className="font-semibold mb-3">Tipo de evento</legend>
              <div className="grid grid-cols-2 gap-2">
                {CALC.perfis.map((p) => (
                  <label key={p.id} className={`cursor-pointer rounded-xl border px-3 md:px-4 py-3 text-xs sm:text-sm leading-tight font-medium transition ${
                    perfil === p.id ? 'border-brand-blue bg-white text-brand-blue ring-4 ring-brand-blue/10' : 'border-zinc-300 bg-white hover:border-zinc-400'
                  }`}>
                    <input type="radio" name="calc-perfil" className="sr-only" checked={perfil === p.id} onChange={() => { mexeu(); setPerfil(p.id); }} />
                    {p.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          {/* Resultado */}
          <div className="rounded-3xl bg-brand-navy text-white p-7 md:p-9 flex flex-col relative overflow-hidden" aria-live="polite">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-brand-blue rounded-full blur-[100px] opacity-60" />
            <div className="relative flex items-center gap-2 text-sm text-brand-cyan font-semibold"><CalcIcon size={18} /> Estimativa para o seu evento</div>

            <div className="relative mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <CreditCard className="text-brand-cyan" size={22} />
                <p className="mt-3 font-display font-extrabold text-5xl">{r.pdvs}</p>
                <p className="mt-1 text-sm text-white/65">{r.pdvs === 1 ? 'PDV' : 'PDVs'} no bar</p>
              </div>
              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5">
                <ScanLine className="text-brand-cyan" size={22} />
                <p className="mt-3 font-display font-extrabold text-5xl">{r.validadores}</p>
                <p className="mt-1 text-sm text-white/65">{r.validadores === 1 ? 'aparelho' : 'aparelhos'} na portaria</p>
              </div>
            </div>

            <ul className="relative mt-6 space-y-2 text-white/75 text-sm">
              <li className="flex gap-2"><Users size={16} className="text-brand-cyan shrink-0 mt-0.5" /> 1 PDV para cada ~{fmt(r.pessoasPorPdv)} pessoas</li>
              <li className="flex gap-2"><CreditCard size={16} className="text-brand-cyan shrink-0 mt-0.5" /> ~{fmt(r.vendasPico)} vendas por hora no horário de pico</li>
            </ul>

            {r.pdvs >= 8 && (
              <p className="relative mt-5 text-sm rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 p-4 text-white/85">
                Com esse volume, vale combinar maquininhas com <b>totens de autoatendimento</b> e <b>pagamento pelo app</b> para aliviar o bar no pico.
              </p>
            )}

            <div className="relative mt-auto pt-7">
              <a href="#contato" onClick={levarParaFormulario} className="group w-full btn-primary px-6 py-4">
                Quero o dimensionamento exato <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="mt-3 text-xs text-white/45">
                Estimativa de referência. O número final depende do layout, do cardápio e da estrutura do evento, e é ajustado com você na conversa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
