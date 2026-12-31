"use client";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Noticia } from "@/lib/noticias";
const T = ["Tudo", "Educação", "Trabalho", "Tecnologia"];
/** Lista de títulos com filtro. A mesma no site e no painel. */
export function ListaNoticias({ l }: { l: Noticia[] }) {
  const [t, setT] = useState("Tudo"), v = l.filter((n) => t === "Tudo" || n.tema === t);
  if (!l.length) return <p className="py-10 text-[17px]">A Agência Brasil não respondeu agora. Tente mais tarde ou abra <a className="underline underline-offset-4" href="https://agenciabrasil.ebc.com.br">agenciabrasil.ebc.com.br</a>.</p>;
  return <div><div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Tema">{T.map((x) => <button key={x} type="button" aria-pressed={x === t} onClick={() => setT(x)} className="min-h-10 rounded-full border border-line px-4 text-[15px] font-medium aria-[pressed=true]:border-transparent aria-[pressed=true]:bg-[#d1f470] aria-[pressed=true]:text-[#11110d]">{x}</button>)}</div>
    <ul className="border-b border-line">{v.map((n) => <li key={n.link}><a href={n.link} target="_blank" rel="noopener" className="group grid gap-x-6 gap-y-1 border-t border-line py-5 sm:grid-cols-[150px_1fr_24px]"><span className="text-[15px] text-muted">{n.tema}{n.em && `, ${new Date(n.em).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit" })}`}</span><span className="text-[19px] font-medium leading-snug group-hover:underline">{n.titulo}</span><ArrowUpRight className="size-5 max-sm:hidden" aria-hidden /></a></li>)}</ul>{!v.length && <p className="py-8">Nenhuma notícia recente sobre {t.toLowerCase()}.</p>}<p className="mt-5 text-[14.5px] text-muted">Fonte: Agência Brasil.</p></div>;
}
