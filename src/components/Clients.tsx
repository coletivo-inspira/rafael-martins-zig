import { useI18n } from '../i18n';
import rockInRio from '../assets/clientes/rock-in-rio.webp';
import lollapalooza from '../assets/clientes/lollapalooza.webp';
import tomorrowland from '../assets/clientes/tomorrowland.webp';
import rio2016 from '../assets/clientes/rio-2016.webp';
import gpSaoPaulo from '../assets/clientes/gp-sao-paulo.webp';
import primavera from '../assets/clientes/primavera-sound.webp';
import barretos from '../assets/clientes/barretos.webp';
import laliga from '../assets/clientes/laliga.webp';
import coala from '../assets/clientes/coala-festival.webp';
import jaguariuna from '../assets/clientes/jaguariuna.webp';
import allianz from '../assets/clientes/allianz-parque.webp';
import kalorama from '../assets/clientes/kalorama.webp';
import oktoberfest from '../assets/clientes/oktoberfest.webp';
import fazenda from '../assets/clientes/fazenda-churrascada.webp';

// Clientes divulgados pela Zig (zig.fun e proposta comercial).
// "h" ajusta a altura para todos terem o mesmo peso visual.
const clientes = [
  { nome: 'Rock in Rio', src: rockInRio, h: 'h-9' },
  { nome: 'Lollapalooza Brasil', src: lollapalooza, h: 'h-8' },
  { nome: 'Tomorrowland', src: tomorrowland, h: 'h-14' },
  { nome: 'Rio 2016', src: rio2016, h: 'h-11' },
  { nome: 'Grande Prêmio de São Paulo de Fórmula 1', src: gpSaoPaulo, h: 'h-9' },
  { nome: 'Primavera Sound São Paulo', src: primavera, h: 'h-10' },
  { nome: 'Festa do Peão de Barretos', src: barretos, h: 'h-14' },
  { nome: 'LaLiga', src: laliga, h: 'h-14' },
  { nome: 'Coala Festival', src: coala, h: 'h-10' },
  { nome: 'Jaguariúna Rodeo Festival', src: jaguariuna, h: 'h-10' },
  { nome: 'Allianz Parque', src: allianz, h: 'h-6' },
  { nome: 'MEO Kalorama', src: kalorama, h: 'h-10' },
  { nome: 'Oktoberfest Blumenau', src: oktoberfest, h: 'h-12' },
  { nome: 'Fazenda Churrascada', src: fazenda, h: 'h-14' },
];

const Clients = () => {
  const { t } = useI18n();
  return (
    <section aria-label={t.clients.label} className="bg-white py-12 md:py-14">
      <p className="text-center text-sm font-semibold text-zinc-500 px-5">{t.clients.label}</p>
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <ul className="marquee flex w-max items-center">
          {[...clientes, ...clientes].map((c, i) => (
            <li key={i} className="px-7 md:px-10 shrink-0" aria-hidden={i >= clientes.length}>
              <img src={c.src} alt={i < clientes.length ? c.nome : ''} title={c.nome} loading="lazy" className={`${c.h} w-auto object-contain`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Clients;
