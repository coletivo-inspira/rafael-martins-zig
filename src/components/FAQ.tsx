import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const PERGUNTAS = [
  { p: 'Para que tipo de evento a Zig serve?', r: 'Festas, shows, festivais, rodeios, formaturas, eventos corporativos e esportivos, do pequeno ao grande. A operação é montada de acordo com o público e a estrutura do seu evento.' },
  { p: 'Posso contratar só a venda de ingressos ou só o consumo?', r: 'Pode. Os sistemas funcionam separados, mas a maior vantagem aparece quando você usa os dois juntos e acompanha tudo em um só painel.' },
  { p: 'E se a internet cair no dia do evento?', r: 'A solução de consumo pós-paga funciona 100% offline, então o bar continua vendendo normalmente mesmo sem sinal.' },
  { p: 'Quais formas de pagamento o público pode usar?', r: 'Crédito, débito e Pix, com adquirência integrada. O público compra na maquininha com ficha impressa, no totem de autoatendimento ou direto pelo aplicativo Zig, lendo o QR Code.' },
  { p: 'Quantas maquininhas vou precisar?', r: 'Depende do público, da duração e do tipo de evento. Me conta como é o seu evento pelo formulário que eu dimensiono a operação com você.' },
  { p: 'Quanto custa?', r: 'Depende do formato e do tamanho do evento. Preencha o formulário que eu monto uma proposta para a sua realidade.' },
];

const FAQ = () => {
  const [aberta, setAberta] = useState<number | null>(0);
  return (
    <section id="duvidas" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue text-center">Dúvidas frequentes</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center">Perguntas de quem produz evento</h2>
        <div className="mt-12 divide-y divide-zinc-200 border-y border-zinc-200">
          {PERGUNTAS.map((q, i) => (
            <div key={q.p}>
              <button onClick={() => setAberta(aberta === i ? null : i)} aria-expanded={aberta === i}
                className="w-full flex items-center justify-between gap-4 py-5 text-left font-semibold text-lg">
                {q.p}
                <ChevronDown className={`shrink-0 transition-transform ${aberta === i ? 'rotate-180 text-brand-blue' : ''}`} />
              </button>
              {aberta === i && <p className="pb-6 text-zinc-600 leading-relaxed">{q.r}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
