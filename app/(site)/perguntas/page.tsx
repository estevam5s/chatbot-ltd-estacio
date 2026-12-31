import type { Metadata } from "next";
import { Bt, Capa, Chamada, Duvidas } from "@/components/site/pecas";
import { RESPOSTAS } from "@/lib/saber";
export const metadata: Metadata = { title: "Perguntas", description: "Dúvidas sobre o robô, o currículo, a vaga e o laboratório.", alternates: { canonical: "/perguntas" } };
export default function Pagina() { const g = [...new Set(RESPOSTAS.map((r) => r.grupo))]; return <><Capa titulo="Perguntas" acoes={<Bt href="/painel/duvidas">Perguntar ao robô</Bt>}>As mesmas respostas que o robô usa. Se a sua não estiver aqui, escreva pelo contato.</Capa><section className="secao"><div className="dentro grid gap-20">{g.map((x) => <div key={x} className="grid gap-6 lg:grid-cols-[.6fr_1.4fr]"><h2 className="h2">{x}</h2><div className="border-b border-line"><Duvidas ids={RESPOSTAS.filter((r) => r.grupo === x).map((r) => r.id)} /></div></div>)}</div></section><Chamada /></>; }
