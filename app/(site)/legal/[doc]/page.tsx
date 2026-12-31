import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Capa } from "@/components/site/pecas";
import { LEGAL } from "@/lib/legal";
type P = { params: Promise<{ doc: string }> };
export const dynamicParams = false; export const generateStaticParams = () => Object.keys(LEGAL).map((doc) => ({ doc }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { doc } = await params, d = LEGAL[doc]; return d ? { title: d.titulo, description: d.resumo, alternates: { canonical: `/legal/${doc}` } } : {}; }
export default async function Pagina({ params }: P) { const { doc } = await params, d = LEGAL[doc]; if (!d) notFound(); return <><Capa titulo={d.titulo}>{d.resumo}</Capa><section className="secao"><div className="dentro grid gap-14 lg:grid-cols-[1fr_320px]"><article className="prosa" dangerouslySetInnerHTML={{ __html: d.html }} /><aside><p className="mb-5">Em vigor desde {d.em}.</p><nav aria-label="Outros documentos"><ul className="grid gap-3">{Object.entries(LEGAL).map(([k, x]) => <li key={k}><Link className="elo" aria-current={k === doc ? "page" : undefined} href={`/legal/${k}`}>{x.titulo}</Link></li>)}</ul></nav></aside></div></section></>; }
