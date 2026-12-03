import { motion } from 'framer-motion';
import { ArrowRight, Ticket, Wifi, WifiOff, CreditCard, QrCode } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

const stats = [
  { valor: '+10 mil', label: 'eventos realizados' },
  { valor: '+271 mi', label: 'transações' },
  { valor: '+10 anos', label: 'no entretenimento' },
  { valor: '4 países', label: 'usam a tecnologia' },
];

const Hero = () => (
  <section id="inicio" className="relative overflow-hidden bg-brand-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
    <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
    <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-brand-blue rounded-full blur-[140px] opacity-50" />
    <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] bg-brand-cyan rounded-full blur-[160px] opacity-15" />

    <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 text-xs uppercase tracking-[0.18em] text-brand-cyan">
          Exclusivo para produtores de eventos
        </span>

        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05]">
          Do ingresso ao consumo, <span className="text-brand-cyan">seu evento inteiro</span> em um só sistema.
        </h1>

        <p className="mt-6 text-lg text-white/70 max-w-xl leading-relaxed">
          Venda ingressos online e na portaria, e receba no bar com cashless, totem ou maquininha.
          Tudo integrado pela tecnologia da Zig e funcionando até sem internet.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row gap-4">
          <a href="#contato" onClick={() => trackEvent('cta_click', { local: 'hero' })}
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-cyan text-brand-navy font-semibold hover:brightness-110 transition">
            Quero falar com um especialista
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#solucoes" className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition">
            Conhecer as soluções
          </a>
        </div>
      </motion.div>

      {/* Ilustração: ingresso + pulseira/consumo */}
      <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.2 }}
        className="relative h-[380px] sm:h-[420px]" aria-hidden="true">
        <div className="absolute left-0 top-14 w-[78%] rounded-3xl bg-white text-brand-ink p-6 shadow-2xl shadow-black/40 rotate-[-4deg]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-semibold text-brand-blue"><Ticket size={18} /> Ingresso</span>
            <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 font-medium">Validado</span>
          </div>
          <p className="mt-4 font-display font-bold text-xl">Festival de Verão</p>
          <p className="text-sm text-zinc-500">Sáb · 22h · Pista · Lote 2</p>
          <div className="mt-5 flex items-end justify-between border-t border-dashed border-zinc-200 pt-4">
            <div className="text-xs text-zinc-500">Check-in<br /><span className="text-brand-ink font-semibold text-sm">Portão A</span></div>
            <QrCode size={56} className="text-brand-ink" />
          </div>
        </div>

        <div className="absolute right-0 bottom-2 w-[70%] rounded-3xl bg-gradient-to-br from-brand-blue to-brand-blue-dark p-6 shadow-2xl shadow-black/50 rotate-[3deg] border border-white/10">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 font-semibold"><CreditCard size={18} /> Consumo cashless</span>
            <span className="flex items-center gap-1 text-xs text-brand-cyan"><WifiOff size={14} /> Offline OK</span>
          </div>
          <p className="mt-5 text-xs text-white/60">Saldo da pulseira</p>
          <p className="font-display font-extrabold text-3xl">R$ 148,00</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-center">
            {['Bar', 'Totem', 'App'].map((t) => (
              <span key={t} className="rounded-xl bg-white/10 py-2">{t}</span>
            ))}
          </div>
        </div>

        <div className="absolute right-2 top-0 z-10 flex items-center gap-2 rounded-full bg-brand-navy/70 backdrop-blur px-4 py-2 text-xs border border-white/15">
          <Wifi size={14} className="text-brand-cyan" /> Vendas em tempo real
        </div>
      </motion.div>
    </div>

    <div className="relative max-w-7xl mx-auto px-6 md:px-12 mt-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden bg-white/10 border border-white/10">
        {stats.map((s) => (
          <div key={s.label} className="bg-brand-navy/80 px-6 py-5">
            <p className="font-display font-extrabold text-2xl text-white">{s.valor}</p>
            <p className="text-sm text-white/60">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-white/40">Números divulgados pela Zig em zig.fun.</p>
    </div>
  </section>
);

export default Hero;
