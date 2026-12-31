"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Menu, Moon, Pin, PinOff, Search, Sun, X } from "lucide-react";
import { GRUPOS } from "@/lib/telas";
import { Icone } from "./icone";
import { Simbolo } from "./marca";
import { Ir } from "./ir";

export function Shell({ children, tema: t0, fixo }: { children: React.ReactNode; tema: "claro" | "escuro"; fixo: boolean }) {
  const rota = usePathname();
  const [tema, setTema] = useState(t0), [fixa, setFixa] = useState(fixo), [sobre, setSobre] = useState(false), [celular, setCelular] = useState(false), [ir, setIr] = useState(false), [pronto, setPronto] = useState(false);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined), atalho = useRef(() => {});
  const daqui = (v: boolean, ms: number) => { clearTimeout(espera.current); espera.current = setTimeout(() => setSobre(v), ms); };
  const grava = (n: string, v: string) => { document.cookie = `${n}=${v}; path=/; max-age=31536000; samesite=lax`; };
  const fixar = () => { clearTimeout(espera.current); setSobre(false); setFixa(!fixa); grava("cr_menu", fixa ? "solto" : "fixo"); };
  atalho.current = fixar;
  useEffect(() => setCelular(false), [rota]);
  useEffect(() => { const t = setTimeout(() => setPronto(true), 60); return () => clearTimeout(t); }, []);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === "b" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); atalho.current(); } if (e.key === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setCelular(false); setIr((x) => !x); } if (e.key === "Escape") setCelular(false); };
    document.addEventListener("keydown", on); return () => { document.removeEventListener("keydown", on); clearTimeout(espera.current); };
  }, []);
  const aberta = fixa || sobre, grupo = GRUPOS.find((g) => g.telas.some((t) => t.href === rota));
  const trocar = () => { const t = tema === "claro" ? "escuro" : "claro"; setTema(t); grava("cr_tema", t); };
  const dentro = (cel: boolean) => (
    <div className="flex h-full flex-col p-2.5">
      <Link href="/painel" className="lat-marca flex h-[54px] shrink-0 items-center gap-2.5 overflow-hidden rounded-[16px] pl-[5px]" aria-label="Chatbot do LTD, visão geral">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#203326]"><Simbolo className="size-7" cor="#fff" /></span>
        <span className="lat-rot"><b className="block text-[13.5px] font-semibold">Chatbot do LTD</b><small className="block text-[11.5px] text-muted">LTD Estácio</small></span>
      </Link>
      <button type="button" onClick={() => { setCelular(false); setIr(true); }} className="lat-item mt-2 w-full shrink-0" title={cel || aberta ? undefined : "Procurar uma tela (⌘K)"}><Search className="size-[18px] shrink-0" strokeWidth={1.9} aria-hidden /><span className="lat-rot flex flex-1 items-center justify-between">Procurar<kbd className="rounded-md border border-line px-1.5 font-mono text-[10.5px] text-muted">⌘K</kbd></span></button>
      <nav className="rolagem mt-1 min-h-0 flex-1 overflow-y-auto overflow-x-hidden" aria-label="Painel">
        {GRUPOS.map((g) => <div key={g.grupo}><p className="lat-grupo"><span className="lat-rot">{g.grupo}</span></p>
          {g.telas.map((n) => <Link key={n.href} href={n.href} prefetch={false} className="lat-item" aria-current={rota === n.href ? "page" : undefined} title={cel || aberta ? undefined : n.nome}><Icone nome={n.icone} className="size-[18px] shrink-0" strokeWidth={1.9} /><span className="lat-rot">{n.nome}</span></Link>)}</div>)}
      </nav>
      <Link href="/" className="lat-item mt-2 shrink-0" title={cel || aberta ? undefined : "Voltar ao site"}><ArrowLeft className="size-[18px] shrink-0" strokeWidth={1.9} aria-hidden /><span className="lat-rot">Voltar ao site</span></Link>
      {!cel && <button type="button" onClick={fixar} aria-pressed={fixa} title={fixa ? "Soltar o menu (⌘B)" : "Fixar o menu aberto (⌘B)"} className="lat-item w-full shrink-0">{fixa ? <PinOff className="size-[18px] shrink-0" strokeWidth={1.8} aria-hidden /> : <Pin className="size-[18px] shrink-0" strokeWidth={1.8} aria-hidden />}<span className="lat-rot flex-1 text-left">{fixa ? "Soltar o menu" : "Fixar aberto"}</span></button>}
    </div>
  );
  return (
    <div className="painel" data-marca="chatbot" data-tema={tema} data-menu={aberta ? "aberto" : "fechado"} data-pronto={pronto || undefined}>
      <aside className="lateral nao-imprime fixed inset-y-3 left-3 z-30 hidden rounded-[24px] border border-line bg-white lg:block"
        onPointerEnter={(e) => e.pointerType !== "touch" && daqui(true, 70)} onPointerLeave={(e) => e.pointerType !== "touch" && daqui(false, 160)} onPointerDown={(e) => e.pointerType === "touch" && daqui(true, 0)}
        onFocus={(e) => (e.target as HTMLElement).matches(":focus-visible") && daqui(true, 0)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && !e.currentTarget.matches(":hover") && daqui(false, 60)}>{dentro(false)}</aside>
      {celular && <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="absolute inset-0 bg-[#000]/60" onClick={() => setCelular(false)} />
        <aside className="absolute inset-y-2 left-2 w-[272px] rounded-[26px] border border-line bg-white">{dentro(true)}</aside>
        <button onClick={() => setCelular(false)} aria-label="Fechar menu" className="absolute left-[284px] top-4 grid size-11 place-items-center rounded-full bg-white"><X className="size-5" /></button>
      </div>}
      <Ir aberto={ir} fechar={() => setIr(false)} />
      <div className="corpo min-w-0">
        <header className="nao-imprime sticky top-0 z-20 flex h-16 items-center gap-2 px-3 backdrop-blur-md sm:px-5" style={{ background: "color-mix(in srgb, var(--fundo) 85%, transparent)" }}>
          <button className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-white lg:hidden" onClick={() => setCelular(true)} aria-label="Abrir menu"><Menu className="size-5" /></button>
          <p className="truncate text-[13px] text-muted"><span className="hidden sm:inline">{grupo?.grupo}, </span><b className="font-medium text-ink">{grupo?.telas.find((t) => t.href === rota)?.nome}</b></p>
          <button type="button" onClick={() => setIr(true)} className="ml-auto hidden h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-[13px] text-muted hover:text-ink md:flex"><Search className="size-4" /> Procurar <kbd className="font-mono text-[11px]">⌘K</kbd></button>
          <button type="button" onClick={() => setIr(true)} aria-label="Procurar uma tela" className="ml-auto grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white text-slate md:hidden"><Search className="size-4" /></button>
          <button onClick={trocar} className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white text-slate hover:text-ink" aria-label={tema === "claro" ? "Usar tema escuro" : "Usar tema claro"}>{tema === "claro" ? <Moon className="size-4" /> : <Sun className="size-4" />}</button>
          <Link href="/" className="flex h-10 shrink-0 items-center gap-2 rounded-full bg-(--acento) px-3 text-[13px] font-semibold text-(--sobre) sm:px-4"><ArrowLeft className="size-4" /> <span className="max-sm:sr-only">Voltar ao site</span></Link>
        </header>
        <main id="conteudo" className="w-full min-w-0 px-3 pb-10 pt-2 sm:px-5">{children}</main>
        <p className="px-5 pb-6 text-[12px] text-muted">Seus currículos ficam neste navegador. Nada é enviado. <a className="underline underline-offset-4" href="/legal">Termos e privacidade</a></p>
      </div>
    </div>
  );
}
