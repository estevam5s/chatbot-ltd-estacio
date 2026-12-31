"use client";
import type { ReactNode } from "react";
/** Campos usados em todas as telas do painel. */
export function Escolher({ nome, valor, mudar, opcoes, dica }: { nome: string; valor: string; mudar: (v: string) => void; opcoes: (string | [string, string])[]; dica?: string }) {
  return <label className="block min-w-0 flex-1 basis-[180px]"><span className="mb-1.5 block text-[12.5px] font-medium text-muted">{nome}</span><select className="input h-11 w-full border border-line px-3 text-[14px]" value={valor} onChange={(e) => mudar(e.target.value)}>{opcoes.map((o) => { const [v, n] = typeof o === "string" ? [o, o] : o; return <option key={v} value={v}>{n}</option>; })}</select>{dica && <span className="mt-1 block text-[12px] text-muted">{dica}</span>}</label>;
}
export function Pilulas({ nome, valor, mudar, opcoes }: { nome: string; valor: string; mudar: (v: string) => void; opcoes: [string, string][] }) {
  return <div role="group" aria-label={nome} className="rolagem flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-line bg-white p-1">{opcoes.map(([v, n]) => <button key={v} type="button" aria-pressed={v === valor} onClick={() => mudar(v)} className="shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-muted transition-colors hover:text-ink aria-[pressed=true]:bg-(--acento) aria-[pressed=true]:text-(--sobre)">{n}</button>)}</div>;
}
export function Marcar({ nome, itens, marcados, mudar, min = 0 }: { nome: string; itens: string[]; marcados: string[]; mudar: (v: string[]) => void; min?: number }) {
  return <fieldset className="min-w-0 basis-full"><legend className="mb-1.5 text-[12.5px] font-medium text-muted">{nome}</legend><div className="flex flex-wrap gap-1.5">{itens.map((x) => { const on = marcados.includes(x); return <button key={x} type="button" aria-pressed={on} onClick={() => mudar(on ? (marcados.length > min ? marcados.filter((y) => y !== x) : marcados) : [...marcados, x])} className="max-w-full truncate rounded-full border border-line px-3.5 py-2 text-[13px] text-slate transition-colors hover:border-faint aria-[pressed=true]:border-(--acento) aria-[pressed=true]:bg-(--acento) aria-[pressed=true]:font-medium aria-[pressed=true]:text-(--sobre)">{x}</button>; })}</div></fieldset>;
}
export function Corre({ nome, valor, mudar, min, max, passo = 1, mostra }: { nome: string; valor: number; mudar: (v: number) => void; min: number; max: number; passo?: number; mostra?: string }) {
  return <label className="block min-w-0 flex-1 basis-[200px]"><span className="mb-1.5 flex justify-between text-[12.5px] font-medium text-muted">{nome}<b className="font-mono text-ink">{mostra ?? valor}</b></span><input type="range" className="corre" min={min} max={max} step={passo} value={valor} onChange={(e) => mudar(Number(e.target.value))} style={{ ["--p" as string]: `${((valor - min) / (max - min)) * 100}%` }} /></label>;
}
export function Quadro({ titulo, children, className = "sm:col-span-2 lg:col-span-4", acao }: { titulo?: ReactNode; children: ReactNode; className?: string; acao?: ReactNode }) {
  return <section className={`min-w-0 rounded-[26px] border border-line bg-white p-5 ${className}`}>{(titulo || acao) && <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="text-[13px] font-medium text-muted">{titulo}</h2>{acao}</div>}{children}</section>;
}
export function Campos({ children }: { children: ReactNode }) { return <Quadro><div className="flex flex-wrap items-end gap-4">{children}</div></Quadro>; }
/** O que o número quer dizer, em uma frase. */
export function Leitura({ children, tom = "neutro" }: { children: ReactNode; tom?: "neutro" | "cuidado" }) { return <section className={`min-w-0 rounded-[26px] p-5 text-[15px] leading-relaxed sm:col-span-2 lg:col-span-4 ${tom === "cuidado" ? "bg-warn-bg text-warn" : "bg-brand-50 text-ink"}`}>{children}</section>; }
export function Falta({ children }: { children: ReactNode }) { return <Quadro><p className="py-8 text-center text-[14.5px] text-muted">{children}</p></Quadro>; }
