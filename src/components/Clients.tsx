import rockInRio from '../assets/logos/rock-in-rio.webp';
import lollapalooza from '../assets/logos/lollapalooza.webp';
import tomorrowland from '../assets/logos/tomorrowland.webp';
import barretos from '../assets/logos/barretos.webp';
import laliga from '../assets/logos/laliga.webp';
import allianz from '../assets/logos/allianz-parque.webp';

// Clientes apresentados pela Zig na proposta comercial.
// A altura de cada logo é ajustada para que todos tenham o mesmo "peso" visual.
const clientes = [
  { nome: 'Rock in Rio', src: rockInRio, h: 'h-8 md:h-10' },
  { nome: 'Lollapalooza Brasil', src: lollapalooza, h: 'h-8 md:h-10' },
  { nome: 'Tomorrowland', src: tomorrowland, h: 'h-14 md:h-16' },
  { nome: 'Festa do Peão de Barretos', src: barretos, h: 'h-14 md:h-16' },
  { nome: 'LaLiga', src: laliga, h: 'h-14 md:h-16' },
  { nome: 'Allianz Parque', src: allianz, h: 'h-6 md:h-7' },
];

const Clients = () => (
  <section aria-label="Clientes Zig" className="bg-brand-navy border-t border-white/10 py-12">
    <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-white/50">A tecnologia por trás de quem é referência no entretenimento</p>
      <ul className="mt-8 grid grid-cols-3 md:flex md:flex-wrap md:justify-between items-center justify-items-center gap-x-6 gap-y-8">
        {clientes.map((c) => (
          <li key={c.nome}>
            <img src={c.src} alt={c.nome} title={c.nome} loading="lazy"
              className={`${c.h} w-auto object-contain opacity-85 hover:opacity-100 transition`} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Clients;
