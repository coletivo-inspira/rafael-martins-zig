import { motion } from 'framer-motion';
import { Layers, WifiOff, ShieldCheck, BarChart3, Headphones, Zap } from 'lucide-react';

const itens = [
  { icon: Layers, titulo: 'Ponta a ponta', texto: 'Ingresso, portaria, bar e fechamento no mesmo sistema. Menos planilha, menos retrabalho.' },
  { icon: WifiOff, titulo: 'Opera sem internet', texto: 'O pós-pago funciona 100% offline. Caiu o sinal? A venda continua sem pausar.' },
  { icon: Zap, titulo: 'Menos fila, mais venda', texto: 'Cashless, totens e maquininhas deixam o atendimento mais rápido. Fila menor vira mais consumo.' },
  { icon: ShieldCheck, titulo: 'Controle e segurança', texto: 'Todas as transações centralizadas, menos fraude e conciliação financeira simples.' },
  { icon: BarChart3, titulo: 'Dados do seu público', texto: 'Saiba o que mais vendeu, quem comprou e quando. Informação para lotar o próximo evento.' },
  { icon: Headphones, titulo: 'Suporte de perto', texto: 'Acompanhamento da implantação ao dia do evento, com treinamento da sua equipe.' },
];

const Benefits = () => (
  <section id="vantagens" className="py-20 md:py-24 bg-brand-navy text-white relative overflow-hidden">
    <div className="absolute inset-0 grid-bg opacity-60" />
    <div className="relative max-w-7xl mx-auto px-6 md:px-12">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-cyan">Por que a Zig</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Feita para a realidade de quem produz evento</h2>
      </div>

      {/* Celular: carrossel com arraste lateral · Tablet/PC: grade */}
      <div className="mt-10 md:mt-14 -mx-6 px-6 md:mx-0 md:px-0 flex md:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar">
        {itens.map((b, i) => (
          <motion.div key={b.titulo}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }}
            className="snap-start shrink-0 w-[78%] sm:w-[60%] md:w-auto rounded-2xl border border-white/10 bg-white/[0.04] p-7 hover:bg-white/[0.07] transition">
            <b.icon className="text-brand-cyan" size={26} />
            <h3 className="mt-5 text-lg font-bold">{b.titulo}</h3>
            <p className="mt-2 text-white/65 leading-relaxed">{b.texto}</p>
          </motion.div>
        ))}
      </div>
      <p className="md:hidden mt-4 text-xs text-white/40">Arraste para o lado para ver mais →</p>
    </div>
  </section>
);

export default Benefits;
