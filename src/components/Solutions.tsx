import { useState } from 'react';
import { Ticket, CreditCard, LayoutDashboard, Users, Plus } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

type Item = { nome: string; opcional?: boolean };

const frentes: { id: string; aba: string; icon: typeof Ticket; titulo: string; texto: string; itens: Item[] }[] = [
  {
    id: 'ingressos', aba: 'Ingressos', icon: Ticket,
    titulo: 'Esgote seus ingressos e facilite o acesso',
    texto: 'Venda online e na portaria, com controle total de quem entra.',
    itens: [
      { nome: 'Venda em grupo' }, { nome: 'Passaporte de ingressos' }, { nome: 'Gestão de desconto' },
      { nome: 'Controle de check-in' }, { nome: 'Conta digital' }, { nome: 'Analítico de clientes' },
      { nome: 'Ferramenta de dados' }, { nome: 'Integração de marketing' }, { nome: 'Gestão de promoter' },
      { nome: 'Lugares marcados' }, { nome: 'Marketplace' }, { nome: 'Gestão de cortesias' },
    ],
  },
  {
    id: 'consumo', aba: 'Consumo', icon: CreditCard,
    titulo: 'Experiência de consumo',
    texto: 'Bar rápido e sem erro, com o pagamento que o seu público preferir.',
    itens: [
      { nome: 'PDV móvel' }, { nome: 'Comanda individual' }, { nome: 'Impressão remota' },
      { nome: 'Adquirência integrada' }, { nome: 'Gestão de pacotes' }, { nome: 'Gestão de promoção' },
      { nome: 'Autoatendimento mobile', opcional: true }, { nome: 'Antecipação de consumo', opcional: true },
      { nome: 'Beerwall', opcional: true }, { nome: 'Plataforma de reembolso', opcional: true },
      { nome: 'Autoatendimento totem', opcional: true },
    ],
  },
  {
    id: 'gestao', aba: 'Gestão', icon: LayoutDashboard,
    titulo: 'Descomplique a gestão',
    texto: 'Estoque, equipe, financeiro e fiscal acompanhados em tempo real.',
    itens: [
      { nome: 'Gestão de estoque' }, { nome: 'Produto variável' }, { nome: 'Dashboard da operação' },
      { nome: 'Analítico de staff' }, { nome: 'Módulo financeiro', opcional: true }, { nome: 'Módulo fiscal', opcional: true },
      { nome: 'Módulo de vendor', opcional: true }, { nome: 'Módulo de ambulante', opcional: true },
      { nome: 'Integração com ERP', opcional: true },
    ],
  },
  {
    id: 'publico', aba: 'Público', icon: Users,
    titulo: 'Conecte-se com o seu público',
    texto: 'Conheça quem vai aos seus eventos e traga essa pessoa de volta.',
    itens: [{ nome: 'Aplicativo Zig' }, { nome: 'Perfil de clientes' }, { nome: 'Ativação por SMS', opcional: true }],
  },
];

const Solutions = () => {
  const [ativa, setAtiva] = useState(frentes[0].id);
  const f = frentes.find((x) => x.id === ativa)!;

  return (
    <section id="solucoes" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">As soluções</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Do ingresso ao último drink, em quatro frentes</h2>
          <p className="mt-4 text-zinc-600 text-lg">Contrate só o que o seu evento precisa. Ingressos e consumo funcionam separados ou juntos, no mesmo painel.</p>
        </div>

        <div role="tablist" className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-2 p-1.5 rounded-3xl md:rounded-full bg-brand-soft border border-zinc-200">
          {frentes.map((x) => (
            <button key={x.id} role="tab" aria-selected={ativa === x.id}
              onClick={() => { setAtiva(x.id); trackEvent('solucao_aba', { aba: x.id }); }}
              className={`flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold transition ${
                ativa === x.id ? 'bg-brand-navy text-white shadow' : 'text-zinc-600 hover:text-brand-ink'
              }`}>
              <x.icon size={17} /> {x.aba}
            </button>
          ))}
        </div>

        <div key={f.id} role="tabpanel" className="mt-6 rounded-3xl border border-zinc-200 bg-brand-soft p-7 md:p-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div>
              <h3 className="text-2xl font-bold">{f.titulo}</h3>
              <p className="mt-2 text-zinc-600">{f.texto}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-cyan" /> Módulo opcional
            </span>
          </div>
          <ul className="mt-6 md:mt-7 grid grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
            {f.itens.map((it) => (
              <li key={it.nome} className={`flex items-center gap-2 md:gap-3 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base leading-tight font-medium ${
                it.opcional ? 'bg-brand-cyan/15 text-brand-ink border border-brand-cyan/40' : 'bg-white text-brand-ink border border-zinc-200'
              }`}>
                {it.opcional ? <Plus size={16} className="text-brand-blue shrink-0" /> : <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" />}
                {it.nome}
              </li>
            ))}
          </ul>
          <a href="#contato" onClick={() => trackEvent('cta_click', { local: `solucao_${f.id}` })} className="mt-8 btn-primary px-7 py-3.5">
            Quero isso no meu evento
          </a>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
