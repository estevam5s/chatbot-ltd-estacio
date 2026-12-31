"use client";
import { Check, Copy, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useDados } from "@/components/dados";
export const Titulo = ({ t, sub, acao }: { t: ReactNode; sub?: ReactNode; acao?: ReactNode }) => <div className="mb-4 flex flex-wrap items-end justify-between gap-4 pt-2"><div className="min-w-0"><h1 className="text-[26px] font-semibold leading-tight tracking-[-.03em] sm:text-[30px]">{t}</h1>{sub && <div className="mt-1 max-w-[70ch] text-[14.5px] text-muted">{sub}</div>}</div>{acao && <div className="flex flex-wrap gap-2">{acao}</div>}</div>;
export const B1 = "inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-(--acento) px-4 text-[13.5px] font-semibold text-(--sobre) transition-transform hover:brightness-105 active:scale-[.97] disabled:opacity-50";
export const B2 = "inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-4 text-[13.5px] font-medium text-ink transition-colors hover:border-faint active:scale-[.97] disabled:opacity-50";
export const CAMPO = "input h-11 w-full border border-line px-3 text-[14.5px]";
export const AREA = "input w-full border border-line px-3 py-2.5 text-[14.5px] leading-relaxed";
export const Campo = ({ nome, children, className = "" }: { nome: string; children: ReactNode; className?: string }) => <label className={`block min-w-0 text-[12.5px] font-medium text-muted ${className}`}>{nome}<span className="mt-1.5 block text-ink">{children}</span></label>;
export const Vazio = ({ t, children, acao }: { t: string; children?: ReactNode; acao?: ReactNode }) => <div className="rounded-[26px] border border-dashed border-line bg-white px-6 py-14 text-center"><p className="text-[18px] font-semibold tracking-[-.02em]">{t}</p>{children && <p className="mx-auto mt-2 max-w-[46ch] text-[14.5px] text-muted">{children}</p>}{acao && <div className="mt-6 flex flex-wrap justify-center gap-2">{acao}</div>}</div>;
/** Apagar em dois toques, sem janela do navegador. */
export function Apagar({ fazer, nome = "Apagar", so }: { fazer: () => void; nome?: string; so?: boolean }) {
  const [c, setC] = useState(false), t = useRef<ReturnType<typeof setTimeout>>(undefined); useEffect(() => () => clearTimeout(t.current), []);
  return <button type="button" aria-label={so && !c ? nome : undefined} className={`${B2} ${c ? "!border-bad !text-bad" : ""} ${so && !c ? "!w-10 !px-0" : ""}`} onClick={() => { if (c) { fazer(); setC(false); } else { setC(true); t.current = setTimeout(() => setC(false), 3500); } }}><Trash2 className="size-4" />{c ? "Tocar de novo para apagar" : so ? null : nome}</button>;
}
export function Copiar({ texto, nome = "Copiar" }: { texto: string; nome?: string }) { const [ok, setOk] = useState(false); return <button type="button" className={B2} onClick={async () => { try { await navigator.clipboard.writeText(texto); setOk(true); setTimeout(() => setOk(false), 1800); } catch {} }}>{ok ? <Check className="size-4" /> : <Copy className="size-4" />}{ok ? "Copiado" : nome}</button>; }
export const baixar = (b: Blob, nome: string) => { const u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(u), 3000); };
/** Escolhe um dos currículos guardados. */
export function QualCv({ v, mudar }: { v: string; mudar: (id: string) => void }) { const { g } = useDados(); return <Campo nome="Currículo"><select className={CAMPO} value={v} onChange={(e) => mudar(e.target.value)}>{g.curriculos.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}</select></Campo>; }
export const SemCv = () => <Vazio t="Você ainda não tem currículo aqui" acao={<><Link className={B1} href="/painel/conversa">Começar a conversa</Link><Link className={B2} href="/painel/importar">Colar um pronto</Link></>}>Responda às perguntas do robô ou cole o texto do que você já usa.</Vazio>;
/** Espera a leitura do navegador antes de desenhar, para a tela não piscar vazia. */
export const Espera = () => <div className="grid gap-3" aria-busy="true"><h1 className="sr-only">Carregando</h1><div className="h-20 animate-pulse rounded-[26px] bg-soft" /><div className="h-72 animate-pulse rounded-[26px] bg-soft" /></div>;
