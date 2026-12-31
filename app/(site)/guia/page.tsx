import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Capa, Chamada } from "@/components/site/pecas";
import { GUIA } from "@/lib/guia";
export const metadata: Metadata = { title: "Guia do currículo", description: "Oito leituras curtas: primeiro emprego, resumo, tópicos, tamanho, vaga falsa e entrevista.", alternates: { canonical: "/guia" } };
export default function Pagina() { return <><Capa titulo="Guia do currículo">Oito leituras de dois ou três minutos. Sem segredo e sem fórmula, com exemplos para adaptar.</Capa><section className="secao"><div className="dentro grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-fila>{GUIA.map((g) => <Link key={g.id} href={`/guia/${g.id}`} className="cartao"><span className="foto"><Image src={`/fotos/${g.foto}.webp`} alt="" width={560} height={420} /></span><span className="flex flex-1 flex-col p-7"><b className="h3">{g.titulo}</b><span className="mt-2 text-[16.5px] text-muted">{g.frase}</span><span className="mt-auto pt-6 text-[15px]">{g.tempo} minutos</span></span></Link>)}</div></section><Chamada /></>; }
