import { CALC } from '../config';

export type Estimativa = {
  publico: number;
  horas: number;
  perfil: string;
  pdvs: number;
  validadores: number;
  pessoasPorPdv: number;
  vendasPico: number;
};

export function calcular(publico: number, horas: number, perfilId: string): Estimativa {
  const perfil = CALC.perfis.find((p) => p.id === perfilId) ?? CALC.perfis[0];
  const vendasPico = Math.round(((publico * perfil.compras) / horas) * CALC.fatorPico);
  const pdvs = Math.max(1, Math.ceil(vendasPico / CALC.vendasPorHoraPorPdv));
  const validadores = Math.max(1, Math.ceil((publico * CALC.chegadaNoPico) / CALC.validacoesPorHora));
  return { publico, horas, perfil: perfil.label, pdvs, validadores, pessoasPorPdv: Math.round(publico / pdvs), vendasPico };
}

// A última simulação vai junto com o formulário para o Rafael já saber o tamanho do evento.
const KEY = 'rm_calc';
export function salvarEstimativa(e: Estimativa) {
  try { sessionStorage.setItem(KEY, JSON.stringify(e)); } catch { /* sem storage */ }
  window.dispatchEvent(new Event('rm-calc'));
}
export function lerEstimativa(): Estimativa | null {
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}
