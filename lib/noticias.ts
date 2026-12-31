/** Notícias da Agência Brasil, que permite a reprodução com a fonte citada. Aqui aparecem só o título, a data e o link. */
export type Noticia = { titulo: string; link: string; em: string; tema: 'Educação' | 'Trabalho' | 'Tecnologia' };
const F = (t: string) => `https://agenciabrasil.ebc.com.br/rss/${t}/feed.xml`;
const solta = (t: string) => t.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&amp;/g, '&').replace(/<[^>]+>/g, '').replace(/\s*[—–]\s*/g, ', ').replace(/\s+/g, ' ').trim();
const TRABALHO = /empreg|trabalh|vaga|sal[áa]ri|concurs|est[áa]gi|aprendiz|carteira|FGTS|INSS|CLT|profission|renda|sal[áa]rio/i, TEC = /tecnolog|internet|digital|intelig[êe]ncia artificial|ciber|aplicativo|software|dados|computa|startup|ci[êe]ncia|pesquis/i;
export function lerFeed(xml: string, fixo?: Noticia['tema']): Noticia[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].flatMap(([, i]) => {
    const pega = (n: string) => new RegExp(`<${n}[^>]*>([\\s\\S]*?)</${n}>`).exec(i)?.[1] ?? '', titulo = solta(pega('title')), link = solta(pega('link')), d = new Date(solta(pega('pubDate')));
    if (!titulo || !link.startsWith('https://agenciabrasil.ebc.com.br/')) return [];
    const tema = fixo ?? (TRABALHO.test(titulo) ? 'Trabalho' : TEC.test(titulo) ? 'Tecnologia' : null); return tema ? [{ titulo, link, em: Number.isNaN(+d) ? '' : d.toISOString(), tema }] : [];
  });
}
export async function noticias(): Promise<Noticia[]> {
  const le = async (t: string, fixo?: Noticia['tema']) => { try { const r = await fetch(F(t), { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }); return r.ok ? lerFeed(await r.text(), fixo) : []; } catch { return []; } };
  const l = (await Promise.all([le('educacao', 'Educação'), le('economia'), le('geral'), le('ultimasnoticias'), le('pesquisa-e-inovacao', 'Tecnologia')])).flat(), ja = new Set<string>();
  return l.filter((n) => !ja.has(n.link) && ja.add(n.link)).sort((a, b) => b.em.localeCompare(a.em));
}
