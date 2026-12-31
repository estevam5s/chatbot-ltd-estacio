import { Plus } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Marca, Simbolo } from "@/components/marca";
import { LEGAL } from "@/lib/legal";
import { IRMAOS, MENU } from "@/lib/site";
import { RESPOSTAS } from "@/lib/saber";
export function Bt({ href, children, b }: { href: string; children: ReactNode; b?: boolean }) { return href.startsWith("http") ? <a className={`bt ${b ? "bt-2" : ""}`} href={href} target="_blank" rel="noopener">{children}</a> : <Link className={`bt ${b ? "bt-2" : ""}`} href={href}>{children}</Link>; }
/** Alto das páginas internas. */
export function Capa({ titulo, children, acoes, lado }: { titulo: string; children: ReactNode; acoes?: ReactNode; lado?: ReactNode }) {
  return <section className="capa escuro"><div className={`dentro grid items-center gap-12 py-[clamp(52px,7vw,104px)] ${lado ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}><div><h1 className="h1" data-sobe>{titulo}</h1><p className="mt-6 max-w-[56ch] text-[clamp(18px,1.6vw,21px)] text-white/85" data-sobe=".08">{children}</p>{acoes && <div className="mt-9 flex flex-wrap gap-3" data-sobe=".16">{acoes}</div>}</div>{lado && <div data-sobe=".2">{lado}</div>}</div></section>;
}
export function Duvidas({ ids }: { ids: string[] }) { return <>{RESPOSTAS.filter((r) => ids.includes(r.id)).map((r) => <details key={r.id} id={r.id} className="duvida"><summary>{r.p}<Plus aria-hidden /></summary><div><p>{r.r}</p>{r.ver && <p className="mt-3">{r.ver[1].startsWith("http") ? <a className="elo" href={r.ver[1]}>{r.ver[0]}</a> : <Link className="elo" href={r.ver[1]}>{r.ver[0]}</Link>}</p>}</div></details>)}</>; }
export function Chamada({ titulo = "Seu currículo, uma pergunta por vez", texto = "Sem conta, sem anúncio e sem enviar os seus dados." }: { titulo?: string; texto?: string }) {
  return <section className="escuro secao text-center"><div className="dentro" data-sobe><Simbolo className="mx-auto size-16" cor="#fff" /><h2 className="h2 mt-6">{titulo}</h2><p className="mx-auto mt-4 max-w-[46ch] text-white/80">{texto}</p><div className="mt-9 flex flex-wrap justify-center gap-3"><Bt href="/painel/conversa">Começar a conversa</Bt><Bt href="/como-funciona" b>Ver como funciona</Bt></div></div></section>;
}
export function Rodape() {
  const col = (t: string, l: [string, string][]) => <div key={t}><p className="mb-3 font-semibold">{t}</p><ul>{l.map(([n, h]) => <li key={h}>{h.startsWith("http") ? <a href={h}>{n}</a> : <Link href={h}>{n}</Link>}</li>)}</ul></div>;
  return <footer className="rodape"><div className="dentro grid gap-x-8 gap-y-12 py-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]"><div><Marca clara /><p className="mt-5 max-w-[30ch] text-[15.5px] text-white/70">Projeto do Laboratório de Transformação Digital da Estácio Florianópolis.</p></div>
    {MENU.filter((m) => m.itens).map((m) => col(m.nome, m.nome === "O robô" ? [...m.itens!.map(([n, h]) => [n, h] as [string, string]), ["Modelos", "/modelos"], ["Painel", "/painel"]] : m.itens!.map(([n, h]) => [n, h] as [string, string])))}{col("Outros sistemas do LTD", IRMAOS)}</div>
    <div className="dentro flex flex-wrap items-end justify-between gap-8 border-t border-white/15 py-14"><p className="h2">Ficou uma dúvida?<br /><Link href="/contato" className="text-[var(--lima)] underline decoration-1 underline-offset-8">Fale com a gente.</Link></p><ul className="flex flex-wrap gap-x-6">{([["LTD Estácio", "https://ltdestacio.com.br"], ["Instagram", "https://www.instagram.com/ltdestacio/"], ["LinkedIn", "https://www.linkedin.com/company/ltdestacio/"], ["GitHub", "https://github.com/ltd-estacio"]] as const).map(([n, h]) => <li key={h}><a href={h}>{n}</a></li>)}</ul></div>
    <div className="dentro border-t border-white/15 py-8"><ul className="flex flex-wrap gap-x-6">{Object.entries(LEGAL).map(([k, d]) => <li key={k}><Link href={`/legal/${k}`} className="!text-[14px]">{d.titulo}</Link></li>)}</ul><p className="mt-4 text-[14px] text-white/60">Fotos: Unsplash. Código aberto em <a className="underline" href="https://github.com/ltd-estacio/chatbot-ltd-estacio">github.com/ltd-estacio</a>.</p></div></footer>;
}
