import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Ticket, CreditCard, Layers, CheckCircle2, Loader2, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { APPS_SCRIPT_URL, SITE } from '../config';
import { useI18n } from '../i18n';
import { trackLead, trackEvent } from '../lib/analytics';
import { getOrigem } from '../lib/utm';
import fotoRafael from '../assets/rafael-dias.webp';

const UFS = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];

// Valores gravados na planilha ficam sempre em português, em qualquer idioma do site
const INTERESSES = [
  { valor: 'Ingressos', icon: Ticket },
  { valor: 'Consumo (ZigPay)', icon: CreditCard },
  { valor: 'Ingressos + Consumo', icon: Layers },
];

function mascaraTelefoneBR(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

type Status = 'idle' | 'enviando' | 'ok' | 'erro';

const input = 'w-full rounded-xl border border-brand-line bg-brand-soft px-4 py-3.5 text-brand-ink placeholder:text-zinc-400 outline-none focus:bg-white focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15 transition';

const LeadForm = () => {
  const { t, lang } = useI18n();
  const f = t.form;
  const br = lang === 'pt';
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
    if (!interesse) { setErro(f.errInterest); return; }
    if (telefone.replace(/\D/g, '').length < (br ? 10 : 8)) { setErro(f.errPhone); return; }
    setErro('');

    const origem = getOrigem();
    const dados: Record<string, string> = {
      nome: String(fd.get('nome') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      telefone,
      interesse,
      cidade: String(fd.get('cidade') || '').trim(),
      uf: String(fd.get('uf') || '').trim(),
      idioma: lang,
      ...Object.fromEntries(Object.entries(origem).map(([k, v]) => [k, v ?? ''])),
    };

    setStatus('enviando');
    try {
      if (APPS_SCRIPT_URL) {
        await fetch(APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(dados) });
      } else {
        console.info('[modo teste] APPS_SCRIPT_URL vazio. Lead que seria enviado:', dados);
      }
      trackLead({ interesse, uf: dados.uf, idioma: lang, origem: origem.utm_source || origem.referrer || 'direto' });
      setStatus('ok');
      form.reset();
      setTelefone('');
      setInteresse('');
    } catch {
      setStatus('erro');
    }
  }

  const waLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t.whatsapp)}`;

  return (
    <section id="contato" className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-brand-blue to-brand-blue-dark">
      <div className="absolute -bottom-40 -left-40 w-[480px] h-[480px] rounded-full bg-brand-cyan/15 blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
        <div className="lg:sticky lg:top-28 text-white">
          <span className="eyebrow !text-brand-cyan">{f.eyebrow}</span>
          <h2 className="mt-4 text-3xl md:text-[2.6rem] leading-tight font-extrabold">{f.title}</h2>
          <p className="mt-5 text-lg text-white/80">{f.text}</p>
          <ul className="mt-8 space-y-3 hidden sm:block">
            {f.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-white/90"><CheckCircle2 className="text-brand-cyan shrink-0" size={20} /> {b}</li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-white/10 ring-1 ring-white/15 p-4 backdrop-blur">
            <img src={fotoRafael} alt={SITE.nome} width={64} height={64} className="w-16 h-16 rounded-full object-cover ring-2 ring-brand-cyan" />
            <div className="flex-1 min-w-0">
              <p className="font-bold">{SITE.nome}</p>
              <p className="text-sm text-white/70">{f.role}</p>
            </div>
            <a href={waLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
              onClick={() => trackEvent('whatsapp_click', { local: 'card_rafael' })}
              className="w-11 h-11 shrink-0 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:brightness-105 transition">
              <FaWhatsapp size={22} />
            </a>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="rounded-[1.75rem] bg-white p-6 md:p-10 shadow-2xl shadow-brand-navy/30">
          {status === 'ok' ? (
            <div className="text-center py-10">
              <CheckCircle2 size={56} className="mx-auto text-emerald-500" />
              <h3 className="mt-5 text-2xl font-bold text-brand-navy">{f.okTitle}</h3>
              <p className="mt-3 text-zinc-600">{f.okText}</p>
              <a href={waLink} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { local: 'pos_form' })}
                className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#25D366] text-white font-bold hover:brightness-105 transition">
                <FaWhatsapp size={20} /> {f.okWa}
              </a>
              <button onClick={() => setStatus('idle')} className="block mx-auto mt-5 text-sm text-zinc-500 underline">{f.again}</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} onFocus={marcarInicio} className="space-y-5">
              <div>
                <label htmlFor="nome" className="block text-sm font-semibold text-brand-navy mb-1.5">{f.name}</label>
                <input id="nome" name="nome" required autoComplete="name" placeholder={f.namePh} className={input} />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-brand-navy mb-1.5">{f.email}</label>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder={f.emailPh} className={input} />
                </div>
                <div>
                  <label htmlFor="telefone" className="block text-sm font-semibold text-brand-navy mb-1.5">{f.phone}</label>
                  <input id="telefone" name="telefone" type="tel" required autoComplete="tel" inputMode="tel" placeholder={f.phonePh}
                    value={telefone} onChange={(e) => setTelefone(br ? mascaraTelefoneBR(e.target.value) : e.target.value.slice(0, 24))} className={input} />
                </div>
              </div>

              <fieldset>
                <legend className="block text-sm font-semibold text-brand-navy mb-2">{f.interest}</legend>
                <div className="grid grid-cols-3 gap-2.5">
                  {INTERESSES.map((o, i) => {
                    const ativo = interesse === o.valor;
                    return (
                      <label key={o.valor} className={`cursor-pointer rounded-xl border px-2 py-4 flex flex-col items-center gap-2 text-center text-[13px] sm:text-sm font-semibold leading-tight transition ${
                        ativo ? 'border-brand-blue bg-brand-sky text-brand-blue ring-4 ring-brand-blue/10' : 'border-brand-line text-brand-ink hover:border-brand-blue/40'
                      }`}>
                        <input type="radio" name="interesse" value={o.valor} className="sr-only" checked={ativo} onChange={() => setInteresse(o.valor)} />
                        <o.icon size={22} /> {f.interests[i]}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className={`grid gap-5 ${br ? 'grid-cols-[1fr_96px]' : 'sm:grid-cols-2'}`}>
                <div>
                  <label htmlFor="cidade" className="block text-sm font-semibold text-brand-navy mb-1.5">{f.city}</label>
                  <input id="cidade" name="cidade" required autoComplete="address-level2" placeholder={f.cityPh} className={input} />
                </div>
                <div>
                  <label htmlFor="uf" className="block text-sm font-semibold text-brand-navy mb-1.5">{f.region}</label>
                  {br ? (
                    <select id="uf" name="uf" required defaultValue="" className={input}>
                      <option value="" disabled>{f.regionPh}</option>
                      {UFS.map((u) => <option key={u} value={u}>{u}</option>)}
                    </select>
                  ) : (
                    <input id="uf" name="uf" required autoComplete="country-name" placeholder={f.regionPh} className={input} />
                  )}
                </div>
              </div>

              <input type="text" name="empresa_site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <label className="flex gap-3 text-sm text-zinc-600 cursor-pointer">
                <input type="checkbox" required className="mt-0.5 w-5 h-5 shrink-0 accent-brand-blue" />
                <span>{f.consent}</span>
              </label>

              {erro && <p className="text-sm text-red-600">{erro}</p>}
              {status === 'erro' && <p className="text-sm text-red-600">{f.errSend}</p>}

              <button type="submit" disabled={status === 'enviando'} className="w-full btn-primary px-8 py-4 text-lg">
                {status === 'enviando' ? <><Loader2 className="animate-spin" size={20} /> {f.sending}</> : <><Send size={18} /> {f.submit}</>}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default LeadForm;
