import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bt, Chamada } from "@/components/site/pecas";
import { GUIA, leitura } from "@/lib/guia";
import { SITE } from "@/lib/site";
type P = { params: Promise<{ id: string }> };
export const dynamicParams = false; export const generateStaticParams = () => GUIA.map((g) => ({ id: g.id }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const g = leitura((await params).id); return g ? { title: g.titulo, description: g.frase, alternates: { canonical: `/guia/${g.id}` }, openGraph: { type: "article", images: [`/fotos/${g.foto}.webp`] } } : {}; }
export default async function Pagina({ params }: P) { const g = leitura((await params).id); if (!g) notFound(); const i = GUIA.indexOf(g), outros = [1, 2, 3].map((n) => GUIA[(i + n) % GUIA.length]);
  return <><article className="dentro pt-10"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: g.titulo, description: g.frase, inLanguage: "pt-BR", image: `${SITE.url}/fotos/${g.foto}.webp`, publisher: { "@type": "Organization", name: "LTD Estácio" } }) }} /><nav aria-label="Trilha" className="mb-10 text-[15px] text-muted"><Link href="/guia" className="elo">Guia do currículo</Link></nav><h1 className="h1 max-w-[18ch]">{g.titulo}</h1><p className="mb-10 mt-6 max-w-[56ch] text-[21px] text-muted">{g.frase}</p><div className="relative aspect-[21/9] overflow-hidden rounded-[32px] max-sm:aspect-[4/3]"><Image src={`/fotos/${g.foto}.webp`} alt="" fill priority sizes="1220px" className="object-cover" /></div>
    <div className="grid gap-14 py-20 lg:grid-cols-[1fr_300px]"><div className="prosa">{g.corpo.map(([t, ps, l]) => <section key={t}><h2>{t}</h2>{ps.map((p) => <p key={p}>{p}</p>)}{l && <ul>{l.map((x) => <li key={x}>{x}</li>)}</ul>}</section>)}</div><aside className="lg:sticky lg:top-28 lg:self-start"><div className="caixa p-7"><p className="mb-5 text-[18px] font-semibold">Ponha em prática</p><Bt href="/painel/conversa">Começar a conversa</Bt></div><p className="mb-3 mt-10 font-semibold">Continue lendo</p><ul className="grid gap-4">{outros.map((o) => <li key={o.id}><Link className="elo" href={`/guia/${o.id}`}>{o.titulo}</Link></li>)}</ul></aside></div></article><Chamada /></>; }
