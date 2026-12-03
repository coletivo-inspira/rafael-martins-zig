const passos = [
  { n: '01', titulo: 'Conte sobre seu evento', texto: 'Preencha o formulário abaixo. Leva menos de 1 minuto.' },
  { n: '02', titulo: 'Conversa com o Rafael', texto: 'Entro em contato para entender seu público, formato e estrutura.' },
  { n: '03', titulo: 'Proposta sob medida', texto: 'Você recebe a combinação ideal de ingressos e consumo para a sua operação.' },
  { n: '04', titulo: 'Evento rodando', texto: 'Implantação, treinamento da equipe e suporte até o dia do evento.' },
];

const HowItWorks = () => (
  <section id="como-funciona" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">Como funciona</p>
      <h2 className="mt-3 text-3xl md:text-4xl font-extrabold max-w-2xl">Do primeiro contato ao evento funcionando</h2>
      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {passos.map((p) => (
          <div key={p.n} className="relative rounded-2xl border border-zinc-200 p-7">
            <span className="font-display text-4xl font-extrabold text-brand-blue/20">{p.n}</span>
            <h3 className="mt-3 text-lg font-bold">{p.titulo}</h3>
            <p className="mt-2 text-zinc-600">{p.texto}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
