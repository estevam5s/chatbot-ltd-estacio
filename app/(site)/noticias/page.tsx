import type { Metadata } from "next";
import { Capa, Chamada } from "@/components/site/pecas";
import { ListaNoticias } from "@/components/noticias";
import { noticias } from "@/lib/noticias";
export const revalidate = 3600;
export const metadata: Metadata = { title: "Notícias", description: "Educação, trabalho e tecnologia, com os títulos da Agência Brasil.", alternates: { canonical: "/noticias" } };
export default async function Pagina() { return <><Capa titulo="Educação, trabalho e tecnologia">Os títulos mais recentes da Agência Brasil, atualizados a cada hora. Cada um abre a página original.</Capa><section className="secao"><div className="dentro"><ListaNoticias l={await noticias()} /></div></section><Chamada /></>; }
