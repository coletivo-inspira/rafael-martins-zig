const passos = [
  { titulo: 'Conte sobre seu evento', texto: 'Preencha o formulário. Leva menos de 1 minuto.' },
  { titulo: 'Conversa com o Rafael', texto: 'Entendemos seu público, formato e estrutura.' },
  { titulo: 'Proposta sob medida', texto: 'A combinação ideal de ingressos e consumo.' },
  { titulo: 'Evento rodando', texto: 'Implantação, treinamento e suporte no dia.' },
];

const HowItWorks = () => (
  <section id="como-funciona" className="py-20 md:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">Como funciona</p>
      <h2 className="mt-3 text-3xl md:text-4xl font-extrabold max-w-2xl">Do primeiro contato ao evento funcionando</h2>

      <ol className="relative mt-12 md:mt-16 grid md:grid-cols-4 gap-8 md:gap-6">
        {/* Linha que liga os passos */}
        <span aria-hidden="true" className="hidden md:block absolute bg-brand-blue/20 left-[12.5%] right-[12.5%] top-5 h-0.5" />
        {passos.map((p, i) => (
          <li key={p.titulo} className="relative flex md:flex-col md:items-center md:text-center gap-5 md:gap-4">
            {/* Linha vertical até o próximo passo (celular) */}
            {i < passos.length - 1 && <span aria-hidden="true" className="md:hidden absolute left-5 top-10 -bottom-8 w-0.5 bg-brand-blue/20" />}
            <span className="relative z-10 shrink-0 w-10 h-10 rounded-full bg-brand-blue text-white font-display font-bold flex items-center justify-center ring-8 ring-white">
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg font-bold">{p.titulo}</h3>
              <p className="mt-1 text-zinc-600">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorks;
