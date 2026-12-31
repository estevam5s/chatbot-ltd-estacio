import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ListaNoticias } from "@/components/noticias";
import { Preferencias } from "@/components/preferencias";
import { Ajustes, Leituras, Materiais, Progresso, Visao } from "@/components/telas/comeco";
import { Conversa, TirarDuvida } from "@/components/telas/conversa";
import { Conferencia, Curriculos, Importar, Modelos } from "@/components/telas/curriculos";
import { Candidaturas, Carta, Comparar, Treino } from "@/components/telas/vagas";
import { Titulo } from "@/components/telas/pecas";
import { noticias } from "@/lib/noticias";
import { TELAS } from "@/lib/telas";
type P = { params: Promise<{ tela?: string[] }>; searchParams: Promise<{ t?: string }> };
const T: Record<string, React.ComponentType> = { "": Visao, conversa: Conversa, duvidas: TirarDuvida, curriculos: Curriculos, modelos: Modelos, conferencia: Conferencia, importar: Importar, candidaturas: Candidaturas, comparar: Comparar, carta: Carta, treino: Treino, materiais: Materiais, progresso: Progresso };
export async function generateMetadata({ params }: P): Promise<Metadata> { const k = (await params).tela?.join("/"); return { title: TELAS.find((t) => t.href === `/painel${k ? `/${k}` : ""}`)?.nome }; }
export default async function Pagina({ params, searchParams }: P) {
  const k = (await params).tela?.join("/") ?? "", c = await cookies();
  if (k === "ajustes") return <Ajustes preferencias={<Preferencias tema={c.get("cr_tema")?.value === "escuro" ? "escuro" : "claro"} fixo={c.get("cr_menu")?.value === "fixo"} />} />;
  if (k === "leituras") return <Leituras abrir={(await searchParams).t} />;
  if (k === "noticias") return <><Titulo t="Notícias" sub="Os títulos mais recentes da Agência Brasil, atualizados a cada hora." /><div className="rounded-[26px] border border-line bg-white p-5 sm:p-7"><ListaNoticias l={await noticias()} /></div></>;
  if (!Object.hasOwn(T, k)) notFound(); const X = T[k]; return <Suspense><X /></Suspense>;
}
