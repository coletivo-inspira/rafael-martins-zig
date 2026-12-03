import ReactGA from 'react-ga4';
import { GA_MEASUREMENT_ID, META_PIXEL_ID } from '../config';

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };

declare global {
  interface Window { fbq?: Fbq; _fbq?: Fbq }
}

export function initAnalytics() {
  if (GA_MEASUREMENT_ID) ReactGA.initialize(GA_MEASUREMENT_ID);

  if (META_PIXEL_ID && !window.fbq) {
    const fbq: Fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue!.push(args);
    } as Fbq;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = '2.0';
    window.fbq = fbq;
    window._fbq = fbq;
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }
}

/** Evento genérico (cliques em CTA, WhatsApp etc.) */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (GA_MEASUREMENT_ID) ReactGA.event(name, params);
}

/** Lead convertido: dispara no GA4 (generate_lead) e no Meta Pixel (Lead) */
export function trackLead(params: Record<string, string>) {
  if (GA_MEASUREMENT_ID) ReactGA.event('generate_lead', params);
  if (META_PIXEL_ID && window.fbq) window.fbq('track', 'Lead', params);
}
