import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Ticket, CreditCard, Layers, CheckCircle2, Loader2, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { APPS_SCRIPT_URL, SITE } from '../config';
import { trackLead, trackEvent } from '../lib/analytics';
import { getOrigem } from '../lib/utm';
import fotoRafael from '../assets/rafael-dias.webp';

const UFS = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];

const OPCOES = [
  { valor: 'Ingressos', label: 'Venda de ingressos', icon: Ticket },
  { valor: 'Consumo (ZigPay)', label: 'Consumo / cashless', icon: CreditCard },
  { valor: 'Ingressos + Consumo', label: 'Os dois', icon: Layers },
];

function mascaraTelefone(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

type Status = 'idle' | 'enviando' | 'ok' | 'erro';

const input = 'w-full rounded-xl border border-zinc-300 bg-white px-4 py-3.5 text-brand-ink placeholder:text-zinc-400 outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 transition';

const LeadForm = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [telefone, setTelefone] = useState('');
  const [interesse, setInteresse] = useState('');
  const [erro, setErro] = useState('');
  const [comecou, setComecou] = useState(false);

  const marcarInicio = () => {
    if (!comecou) { setComecou(true); trackEvent('form_start'); }
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    if (fd.get('empresa_site')) return; // honeypot anti-robô
    if (!interesse) { setErro('Escolha qual sistema te interessa.'); return; }
    if (telefone.replace(/\D/g, '').length < 10) { setErro('Confira o telefone com DDD.'); return; }
    setErro('');

    const origem = getOrigem();
    const dados: Record<string, string> = {
      nome: String(fd.get('nome') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      telefone,
      interesse,
      cidade: String(fd.get('cidade') || '').trim(),
      uf: String(fd.get('uf') || ''),
      ...Object.fromEntries(Object.entries(origem).map(([k, v]) => [k, v ?? ''])),
    };

    setStatus('enviando');
    try {
      if (APPS_SCRIPT_URL) {
        await fetch(APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(dados) });
      } else {
        console.info('[modo teste] APPS_SCRIPT_URL vazio. Lead que seria enviado:', dados);
      }
      trackLead({ interesse, uf: dados.uf, origem: origem.utm_source || origem.referrer || 'direto' });
      setStatus('ok');
      form.reset();
      setTelefone('');
    } catch {
      setStatus('erro');
    }
  }

  const waLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMensagem)}`;

  return (
    <section id="contato" className="py-24 bg-brand-soft">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
        <div className="lg:sticky lg:top-28">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">Fale comigo</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold">Vamos montar a operação do seu próximo evento?</h2>
          <p className="mt-5 text-lg text-zinc-600">
            Deixe seus dados e eu entro em contato para entender o seu evento e mostrar como a Zig se encaixa nele. Sem compromisso.
          </p>
          <ul className="mt-8 space-y-3 text-zinc-700 hidden sm:block">
            <li className="flex gap-3"><CheckCircle2 className="text-brand-blue shrink-0" size={20} /> Retorno rápido pelo WhatsApp ou e-mail</li>
            <li className="flex gap-3"><CheckCircle2 className="text-brand-blue shrink-0" size={20} /> Proposta feita para o tamanho do seu evento</li>
            <li className="flex gap-3"><CheckCircle2 className="text-brand-blue shrink-0" size={20} /> Atendimento direto, sem robô</li>
          </ul>

          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-white border border-zinc-200 p-4 shadow-sm">
            <img src={fotoRafael} alt={SITE.nome} width={64} height={64} className="w-16 h-16 rounded-full object-cover" />
            <div className="flex-1 min-w-0">
              <p className="font-bold">{SITE.nome}</p>
              <p className="text-sm text-zinc-500">{SITE.cargo}</p>
            </div>
            <a href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Falar com o Rafael no WhatsApp"
              onClick={() => trackEvent('whatsapp_click', { local: 'card_rafael' })}
              className="w-11 h-11 shrink-0 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:brightness-105 transition">
              <FaWhatsapp size={22} />
            </a>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="rounded-3xl bg-white p-7 md:p-10 shadow-xl shadow-brand-blue/10 border border-zinc-100">
          {status === 'ok' ? (
            <div className="text-center py-10">
              <CheckCircle2 size={56} className="mx-auto text-emerald-500" />
              <h3 className="mt-5 text-2xl font-bold">Recebi seus dados!</h3>
              <p className="mt-3 text-zinc-600">Vou entrar em contato em breve. Se preferir adiantar a conversa, me chama no WhatsApp:</p>
              <a href={waLink} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { local: 'pos_form' })}
                className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-semibold hover:brightness-105 transition">
                <FaWhatsapp size={20} /> Chamar no WhatsApp
              </a>
              <button onClick={() => setStatus('idle')} className="block mx-auto mt-5 text-sm text-zinc-500 underline">Enviar outro contato</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} onFocus={marcarInicio} className="space-y-5" noValidate={false}>
              <div>
                <label htmlFor="nome" className="block text-sm font-medium mb-1.5">Nome completo</label>
                <input id="nome" name="nome" required autoComplete="name" placeholder="Seu nome" className={input} />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1.5">E-mail</label>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="voce@email.com" className={input} />
                </div>
                <div>
                  <label htmlFor="telefone" className="block text-sm font-medium mb-1.5">Telefone / WhatsApp</label>
                  <input id="telefone" name="telefone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="(00) 00000-0000"
                    value={telefone} onChange={(e) => setTelefone(mascaraTelefone(e.target.value))} className={input} />
                </div>
              </div>

              <fieldset>
                <legend className="block text-sm font-medium mb-2">Qual sistema te interessa?</legend>
                <div className="grid sm:grid-cols-3 gap-3">
                  {OPCOES.map((o) => {
                    const ativo = interesse === o.valor;
                    return (
                      <label key={o.valor} className={`cursor-pointer rounded-xl border px-4 py-4 flex sm:flex-col items-center gap-3 sm:gap-2 text-sm font-medium transition ${
                        ativo ? 'border-brand-blue bg-brand-blue/5 text-brand-blue ring-4 ring-brand-blue/10' : 'border-zinc-300 hover:border-zinc-400'
                      }`}>
                        <input type="radio" name="interesse" value={o.valor} className="sr-only" checked={ativo} onChange={() => setInteresse(o.valor)} />
                        <o.icon size={22} /> {o.label}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-[1fr_110px] gap-5">
                <div>
                  <label htmlFor="cidade" className="block text-sm font-medium mb-1.5">Cidade</label>
                  <input id="cidade" name="cidade" required autoComplete="address-level2" placeholder="Sua cidade" className={input} />
                </div>
                <div>
                  <label htmlFor="uf" className="block text-sm font-medium mb-1.5">UF</label>
                  <select id="uf" name="uf" required defaultValue="" className={input}>
                    <option value="" disabled>--</option>
                    {UFS.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              </div>

              {/* Honeypot: campo invisível que só robôs preenchem */}
              <input type="text" name="empresa_site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <label className="flex gap-3 text-sm text-zinc-600">
                <input type="checkbox" required className="mt-1 accent-brand-blue" />
                <span>Autorizo o contato por WhatsApp, telefone ou e-mail sobre as soluções da Zig. Meus dados não serão compartilhados com terceiros.</span>
              </label>

              {erro && <p className="text-sm text-red-600">{erro}</p>}
              {status === 'erro' && <p className="text-sm text-red-600">Não consegui enviar agora. Tente de novo ou me chame no WhatsApp.</p>}

              <button type="submit" disabled={status === 'enviando'}
                className="w-full btn-primary px-8 py-4 text-lg">
                {status === 'enviando' ? <><Loader2 className="animate-spin" size={20} /> Enviando...</> : <><Send size={18} /> Quero ser contatado</>}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default LeadForm;
