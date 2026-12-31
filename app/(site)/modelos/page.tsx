import type { Metadata } from "next";
import { Folhinha } from "@/components/site/vivos";
import { Bt, Capa, Chamada, Duvidas } from "@/components/site/pecas";
import { CORES, MODELOS } from "@/lib/curriculo";
export const metadata: Metadata = { title: "Modelos de currículo", description: "Oito modelos de currículo gratuitos, em PDF e Word, com cor à sua escolha.", alternates: { canonical: "/modelos" } };
export default function Pagina() { return <><Capa titulo="Oito modelos, sem marca do site" acoes={<><Bt href="/painel/conversa">Fazer o meu</Bt><Bt href="/painel/importar" b>Já tenho o texto</Bt></>}>O conteúdo é um só. Você troca de modelo e de cor quando quiser, e a folha se ajusta. Marina Alves, dos exemplos, é uma pessoa inventada.</Capa>
  <section className="secao"><div className="dentro grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">{MODELOS.map((m, i) => <article key={m.id} id={m.id} data-sobe><Folhinha modelo={m.id} cor={CORES[(i + 1) % CORES.length]} /><h2 className="h3 mt-6">{m.nome}</h2><p className="mb-4 mt-2 text-[17px] text-muted">{m.para}</p><a className="elo" href={`/painel/modelos?m=${m.id}`}>Usar este</a></article>)}</div></section>
  <section className="pb-28"><div className="dentro grid gap-12 lg:grid-cols-2"><h2 className="h2">Antes de escolher</h2><div><Duvidas ids={["formatos", "ats", "paginas", "foto"]} /></div></div></section><Chamada /></>; }
