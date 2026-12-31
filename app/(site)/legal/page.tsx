import type { Metadata } from "next";
import Link from "next/link";
import { Capa } from "@/components/site/pecas";
import { LEGAL } from "@/lib/legal";
export const metadata: Metadata = { title: "Documentos legais", description: "Termos, privacidade, cookies, LGPD e segurança do Chatbot do LTD.", alternates: { canonical: "/legal" } };
export default function Pagina() { return <><Capa titulo="Documentos">Nove textos curtos, em português claro.</Capa><section className="secao"><div className="dentro grade" data-fila>{Object.entries(LEGAL).map(([k, d]) => <Link key={k} href={`/legal/${k}`} className="cartao p-7"><b className="h3">{d.titulo}</b><span className="mb-6 mt-2 block">{d.resumo}</span><span className="mt-auto text-[15px] text-muted">{d.em}</span></Link>)}</div></section></>; }
