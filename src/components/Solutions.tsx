import { useState } from 'react';
import { motion } from 'framer-motion';
import { Ticket, CreditCard, Check } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

const solucoes = [
  {
    id: 'ingressos',
    icon: Ticket,
    tag: 'Zig Tickets',
    aba: 'Ingressos',
    titulo: 'Venda de ingressos',
    texto: 'Venda online pelo site e app da Zig e também na portaria pelo PDV, com controle total de quem entra.',
    itens: [
      'Venda online (site e app) e offline (PDV na portaria)',
      'Lotes, cupons de desconto e venda em grupo',
      'Gestão de promoters e listas de convidados',
      'Check-in com QR Code e assentos marcados',
      'Seu evento divulgado na vitrine do zig.tickets',
    ],
  },
  {
    id: 'consumo',
    icon: CreditCard,
    tag: 'ZigPay',
    aba: 'Consumo',
    titulo: 'Consumo e pagamento',
    texto: 'Bar sem fila e sem erro: o público paga como preferir e você acompanha tudo em tempo real.',
    itens: [
      'Pulseira ou cartão cashless personalizados',
      'Ficha impressa ou digital, carteira digital e app',
      'Maquininhas e totens de autoatendimento',
      'Pré ou pós-pago, funcionando 100% offline',
      'Estoque, fechamento e financeiro integrados',
    ],
  },
];

const Solutions = () => {
  const [ativa, setAtiva] = useState(solucoes[0].id);

  return (
    <section id="solucoes" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">As soluções</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Dois sistemas que conversam entre si</h2>
          <p className="mt-4 text-zinc-600 text-lg">
            Use só o que o seu evento precisa, ou junte os dois e tenha a operação inteira em um painel: do primeiro ingresso vendido ao último drink.
          </p>
        </div>

        {/* Abas: só no celular */}
        <div role="tablist" className="md:hidden mt-8 grid grid-cols-2 gap-1 p-1 rounded-full bg-brand-soft border border-zinc-200">
          {solucoes.map((s) => (
            <button key={s.id} role="tab" aria-selected={ativa === s.id}
              onClick={() => { setAtiva(s.id); trackEvent('solucao_aba', { aba: s.id }); }}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-semibold transition ${
                ativa === s.id ? 'bg-brand-navy text-white shadow' : 'text-zinc-600'
              }`}>
              <s.icon size={16} /> {s.aba}
            </button>
          ))}
        </div>

        <div className="mt-6 md:mt-14 grid md:grid-cols-2 gap-6">
          {solucoes.map((s, i) => (
            <motion.article key={s.id}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`${ativa === s.id ? 'flex' : 'hidden'} md:flex relative rounded-3xl border border-zinc-200 bg-brand-soft p-7 md:p-10 flex-col`}>
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-2xl bg-brand-blue text-white flex items-center justify-center"><s.icon size={22} /></span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">{s.tag}</span>
              </div>
              <h3 className="mt-6 text-2xl font-bold">{s.titulo}</h3>
              <p className="mt-3 text-zinc-600">{s.texto}</p>
              <ul className="mt-6 space-y-3 flex-1">
                {s.itens.map((it) => (
                  <li key={it} className="flex gap-3 text-zinc-700">
                    <Check size={18} className="mt-0.5 shrink-0 text-brand-blue" /> {it}
                  </li>
                ))}
              </ul>
              <a href="#contato" onClick={() => trackEvent('cta_click', { local: `solucao_${s.id}` })}
                className="mt-8 btn-primary px-6 py-3">
                Quero esta solução
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
