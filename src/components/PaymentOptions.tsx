import { motion } from 'framer-motion';
import imgMaquininha from '../assets/pdv-maquininhas.webp';
import imgTotem from '../assets/pdv-totem.webp';
import imgApp from '../assets/pdv-app.webp';

const opcoes = [
  { img: imgMaquininha, titulo: 'Maquininha tradicional', destaque: 'Ficha impressa', texto: 'O PDV móvel vende e já imprime a ficha na hora. Rápido para o caixa e simples para o público.' },
  { img: imgTotem, titulo: 'Totem de autoatendimento', destaque: 'No balcão, na parede ou móvel', texto: 'O público compra sozinho e tira a pressão das filas nos horários de pico.' },
  { img: imgApp, titulo: 'Aplicativo Zig', destaque: 'Pagamento por QR Code', texto: 'O cliente paga direto pelo app, lendo o QR Code, sem precisar passar no caixa.' },
];

const PaymentOptions = () => (
  <section id="pagamento" className="py-20 md:py-24 bg-brand-soft">
    <div className="max-w-7xl mx-auto px-6 md:px-12">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">Consumo e pagamento</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Seu público paga do jeito que preferir</h2>
        <p className="mt-4 text-zinc-600 text-lg">Crédito, débito e Pix com adquirência integrada. Combine os formatos de acordo com o tamanho do evento.</p>
      </div>
      <div className="mt-10 md:mt-12 -mx-6 px-6 md:mx-0 md:px-0 flex md:grid md:grid-cols-3 gap-4 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar">
        {opcoes.map((o, i) => (
          <motion.article key={o.titulo}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
            className="snap-start shrink-0 w-[82%] sm:w-[60%] md:w-auto rounded-3xl overflow-hidden border border-zinc-200 bg-white shadow-sm">
            <div className="aspect-[4/3] overflow-hidden bg-brand-navy">
              <img src={o.img} alt={o.titulo} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold">{o.titulo}</h3>
              <p className="mt-1 text-sm font-semibold text-brand-blue">{o.destaque}</p>
              <p className="mt-3 text-zinc-600">{o.texto}</p>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="md:hidden mt-4 text-xs text-zinc-400">Arraste para o lado para ver mais →</p>
    </div>
  </section>
);

export default PaymentOptions;
