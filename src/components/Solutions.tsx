import { motion } from 'framer-motion';
import { Ticket, CreditCard, Check } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

const solucoes = [
  {
    id: 'ingressos',
    icon: Ticket,
    tag: 'Zig Tickets',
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

const Solutions = () => (
  <section id="solucoes" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">As soluções</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Dois sistemas que conversam entre si</h2>
        <p className="mt-4 text-zinc-600 text-lg">
          Use só o que o seu evento precisa, ou junte os dois e tenha a operação inteira em um painel: do primeiro ingresso vendido ao último drink.
        </p>
      </div>

      <div className="mt-14 grid md:grid-cols-2 gap-6">
        {solucoes.map((s, i) => (
          <motion.article key={s.id}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
            className="relative rounded-3xl border border-zinc-200 bg-brand-soft p-8 md:p-10 flex flex-col">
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
              className="mt-8 inline-flex justify-center px-6 py-3 rounded-full bg-brand-ink text-white font-semibold hover:bg-brand-blue transition">
              Quero {s.id === 'ingressos' ? 'vender ingressos' : 'o cashless'} no meu evento
            </a>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Solutions;
