"use client";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Marca } from "@/components/marca";
import { MENU } from "@/lib/site";
export function Topo() {
  const rota = usePathname(), [faixa, setFaixa] = useState(true), [desceu, setDesceu] = useState(false), [cel, setCel] = useState(false), [aberto, setAberto] = useState<string | null>(null), t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => { try { if (localStorage.getItem("cr_faixa")) setFaixa(false); } catch {} const f = () => setDesceu(scrollY > 40); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { setCel(false); setAberto(null); }, [rota]);
  useEffect(() => { const f = (e: KeyboardEvent) => e.key === "Escape" && (setAberto(null), setCel(false)); addEventListener("keydown", f); return () => removeEventListener("keydown", f); }, []);
  const passa = (n: string | null, ms: number) => { clearTimeout(t.current); t.current = setTimeout(() => setAberto(n), ms); };
  return <>
    {faixa && <div className="faixa"><div className="mx-auto flex w-[min(1560px,100%-24px)] items-center gap-3 py-2"><p className="min-w-0 flex-1 text-center"><b className="max-sm:hidden">Novo guia do primeiro emprego. </b>O que contar quando você nunca trabalhou. <Link href="/guia/primeiro-emprego">Ler agora</Link></p><button type="button" aria-label="Fechar o aviso" className="grid size-9 shrink-0 place-items-center" onClick={() => { setFaixa(false); try { localStorage.setItem("cr_faixa", "1"); } catch {} }}><X className="size-4.5" /></button></div></div>}
    <header className="topo" data-desceu={desceu || undefined}><div className="topo-l">
      <Link href="/" aria-label="Chatbot do LTD, início"><Marca /></Link>
      <nav className="mx-auto hidden items-center gap-1 lg:flex" aria-label="Principal">{MENU.map((m) => m.href ? <Link key={m.nome} href={m.href} className="menu-b" aria-current={rota === m.href ? "page" : undefined}>{m.nome}</Link> :
        <div key={m.nome} className="menu-i" data-aberto={aberto === m.nome || undefined} onPointerEnter={(e) => e.pointerType !== "touch" && passa(m.nome, aberto ? 0 : 60)} onPointerLeave={(e) => e.pointerType !== "touch" && passa(null, 140)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && passa(null, 0)}>
          <button type="button" className="menu-b" aria-expanded={aberto === m.nome} onClick={() => { clearTimeout(t.current); setAberto(aberto === m.nome ? null : m.nome); }}>{m.nome}<ChevronDown aria-hidden /></button>
          <div className="menu-c"><div>{m.itens!.map(([n, h, f]) => <Link key={h} href={h} aria-current={rota === h ? "page" : undefined} onClick={() => setAberto(null)}><b>{n}</b><span>{f}</span></Link>)}</div></div></div>)}</nav>
      <div className="ml-auto flex items-center gap-2 lg:ml-0"><Link href="/painel/conversa" className="bt max-sm:!min-h-11 max-sm:!px-4 max-sm:!text-[15px]"><span>Começar<span className="max-sm:hidden"> a conversa</span></span></Link><Link href="/painel" className="bt bt-2 max-md:!hidden">Abrir o painel</Link>
        <button type="button" className="grid size-11 place-items-center rounded-xl bg-[var(--creme)] lg:hidden" aria-label={cel ? "Fechar menu" : "Abrir menu"} aria-expanded={cel} onClick={() => setCel(!cel)}>{cel ? <X className="size-5" /> : <Menu className="size-5" />}</button></div>
    </div>
      {cel && <nav className="absolute inset-x-0 top-full max-h-[calc(100dvh-66px)] overflow-y-auto border-t border-line bg-white px-5 pb-8 pt-3 shadow-2xl lg:hidden" aria-label="Menu">{MENU.map((m) => m.href ? <Link key={m.nome} href={m.href} className="block border-b border-line py-4 text-[19px] font-medium">{m.nome}</Link> : <div key={m.nome} className="border-b border-line py-4"><p className="mb-1 text-[14px] text-muted">{m.nome}</p>{m.itens!.map(([n, h]) => <Link key={h} href={h} className="block py-2 text-[19px] font-medium">{n}</Link>)}</div>)}<Link href="/painel" className="bt bt-2 mt-5 w-full">Abrir o painel</Link></nav>}
    </header></>;
}
