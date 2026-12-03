// Guarda de onde o visitante veio (utm_source, utm_campaign, gclid...)
// para saber qual campanha gerou cada lead na planilha.
const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'] as const;
const STORAGE = 'rm_origem';

export type Origem = Partial<Record<(typeof KEYS)[number] | 'referrer' | 'landing', string>>;

export function captureOrigem() {
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Origem = {};
    KEYS.forEach((k) => { const v = params.get(k); if (v) found[k] = v; });
    if (Object.keys(found).length || !sessionStorage.getItem(STORAGE)) {
      found.referrer = document.referrer || 'direto';
      found.landing = window.location.href;
      sessionStorage.setItem(STORAGE, JSON.stringify(found));
    }
  } catch { /* storage indisponível: segue sem origem */ }
}

export function getOrigem(): Origem {
  try { return JSON.parse(sessionStorage.getItem(STORAGE) || '{}'); } catch { return {}; }
}
