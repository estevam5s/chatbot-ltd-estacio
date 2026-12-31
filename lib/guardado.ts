import { arrumar, CORES, MODELOS, type Curriculo } from './curriculo';
import { lerConversa, type Conversa } from './conversa';
/** Tudo o que a pessoa faz fica no navegador dela, em uma chave só. */
export const ETAPAS = ['Quero enviar', 'Enviado', 'Entrevista', 'Resposta'] as const;
export type Vaga = { id: string; cargo: string; empresa: string; link: string; anuncio: string; nota: string; etapa: number; cv: string; em: string; lembrar: string; fim: '' | 'sim' | 'nao' };
export type Treino = { p: string; r: string; seg: number; em: string };
export type Carta = { id: string; nome: string; texto: string; em: string };
export type Guardado = { v: 1; conversa: Conversa | null; curriculos: Curriculo[]; vagas: Vaga[]; treinos: Treino[]; cartas: Carta[]; lidas: string[]; duvidas: { de: 'cr' | 'eu'; t: string; id?: string }[]; dias: Record<string, number> };
export const VAZIO_G: Guardado = { v: 1, conversa: null, curriculos: [], vagas: [], treinos: [], cartas: [], lidas: [], duvidas: [], dias: {} };
export const dia = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const maisDias = (d: string, n: number) => { const [a, m, x] = d.split('-').map(Number); return dia(new Date(a, m - 1, x + n)); };
export const br = (d: string) => (d ? d.slice(0, 10).split('-').reverse().join('/') : '');
export const id = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
/** Lê o que está guardado ou uma cópia de segurança, campo a campo. O que não tem o formato certo é ignorado. */
export function validar(x: unknown): Guardado {
  const o = (typeof x === 'object' && x ? x : {}) as Record<string, any>, l = (v: unknown): any[] => (Array.isArray(v) ? v.filter((i) => i && typeof i === 'object') : []), t = (v: unknown, n = 4000) => (typeof v === 'string' ? v.slice(0, n) : ''), D = /^\d{4}-\d\d-\d\d$/, d = (v: unknown) => (D.test(t(v)) ? (v as string) : ''), num = (v: unknown, a: number, b: number) => Math.min(b, Math.max(a, Math.round(Number(v)) || 0));
  const link = (v: unknown) => (/^https?:\/\//i.test(t(v)) ? t(v, 500) : '');
  return { v: 1, conversa: lerConversa(o.conversa),
    curriculos: l(o.curriculos).filter((c) => t(c.id)).slice(0, 60).map((c) => ({ id: t(c.id, 40), nome: t(c.nome, 160) || 'Currículo', modelo: MODELOS.some((m) => m.id === c.modelo) ? c.modelo : 'classico', cor: /^#[0-9a-f]{6}$/i.test(t(c.cor)) ? c.cor : CORES[0], dados: arrumar(c.dados), criado_em: d(c.criado_em) || dia(), atualizado_em: d(c.atualizado_em) || dia() })),
    vagas: l(o.vagas).filter((v) => t(v.id)).slice(0, 400).map((v) => ({ id: t(v.id, 40), cargo: t(v.cargo, 160), empresa: t(v.empresa, 160), link: link(v.link), anuncio: t(v.anuncio, 12000), nota: t(v.nota, 2000), etapa: num(v.etapa, 0, 3), cv: t(v.cv, 40), em: d(v.em) || dia(), lembrar: d(v.lembrar), fim: v.fim === 'sim' || v.fim === 'nao' ? v.fim : '' })),
    treinos: l(o.treinos).filter((r) => t(r.p) && d(r.em)).slice(-1000).map((r) => ({ p: t(r.p, 60), r: t(r.r), seg: num(r.seg, 0, 3600), em: r.em })),
    cartas: l(o.cartas).filter((c) => t(c.id)).slice(0, 100).map((c) => ({ id: t(c.id, 40), nome: t(c.nome, 160), texto: t(c.texto, 8000), em: d(c.em) || dia() })),
    lidas: (Array.isArray(o.lidas) ? o.lidas : []).filter((i: unknown) => typeof i === 'string').slice(0, 50),
    duvidas: l(o.duvidas).filter((f) => t(f.t)).slice(-120).map((f) => ({ de: f.de === 'eu' ? 'eu' as const : 'cr' as const, t: t(f.t, 1500), ...(t(f.id) && { id: t(f.id, 40) }) })),
    dias: Object.fromEntries(Object.entries(typeof o.dias === 'object' && o.dias ? o.dias : {}).filter(([k, v]) => D.test(k) && Number(v) > 0).slice(-400).map(([k, v]) => [k, num(v, 1, 9999)])) };
}
