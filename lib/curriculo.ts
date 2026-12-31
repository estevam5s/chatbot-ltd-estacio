import { achador, chavoesEm } from './analise';

/** Currículo em blocos. O mesmo conteúdo serve a todos os modelos de página. */
export type Bloco = { titulo: string; lugar: string; periodo: string; itens: string[] };
export type Cv = { nome: string; cargo: string; contatos: { rotulo: string; valor: string }[]; resumo: string; experiencias: Bloco[]; formacao: Bloco[]; extras: { titulo: string; itens: string[] }[]; carta?: string; entrevista?: { p: string; r: string }[]; idioma?: 'pt' | 'en'; ordem?: Parte[] };
export type Parte = 'resumo' | 'experiencias' | 'formacao' | 'extras';
export type Curriculo = { id: string; nome: string; modelo: string; cor: string; vaga_id?: string | null; dados: Cv; criado_em: string; atualizado_em: string };
export const PARTES: Parte[] = ['resumo', 'experiencias', 'formacao', 'extras'];
export const MODELOS = [
  { id: 'classico', nome: 'Clássico', para: 'Nome no centro e títulos com linha. Serve a qualquer vaga.' },
  { id: 'simples', nome: 'Direto', para: 'Uma coluna, sem enfeite. O mais seguro para triagem automática.' },
  { id: 'moderno', nome: 'Moderno', para: 'Cabeçalho largo com a sua cor e datas à direita.' },
  { id: 'lateral', nome: 'Lateral', para: 'Contatos e formação ao lado, experiência em destaque.' },
  { id: 'linha', nome: 'Linha do tempo', para: 'Datas à esquerda, para mostrar a sequência da carreira.' },
  { id: 'compacto', nome: 'Compacto', para: 'Letra menor e menos espaço, para caber em uma página.' },
  { id: 'elegante', nome: 'Elegante', para: 'Letra com serifa, para direito, ensino e gestão.' },
  { id: 'tecnico', nome: 'Técnico', para: 'Competências antes da experiência, para tecnologia.' },
] as const;
export const CORES = ['#1c1c1c', '#0f5c64', '#1d4ed8', '#7c2d12', '#166534', '#9f1239', '#4338ca'];
export const nomeModelo = (id: string) => MODELOS.find((m) => m.id === id)?.nome ?? 'Clássico';
export const TITULOS = { pt: { resumo: 'Sobre', experiencias: 'Experiência profissional', formacao: 'Formação acadêmica' }, en: { resumo: 'Summary', experiencias: 'Experience', formacao: 'Education' } } as const;
export const VAZIO: Cv = { nome: '', cargo: '', contatos: [{ rotulo: 'Telefone', valor: '' }, { rotulo: 'E-mail', valor: '' }], resumo: '', experiencias: [], formacao: [], extras: [{ titulo: 'Competências', itens: [] }] };
export const ordemDe = (c: Cv, modelo: string): Parte[] => (c.ordem?.length ? [...c.ordem, ...PARTES.filter((p) => !c.ordem!.includes(p))] : modelo === 'tecnico' ? ['resumo', 'extras', 'experiencias', 'formacao'] : PARTES);

export const linhas = (t?: string | null) => (t || '').split(/\n+/).map((l) => l.replace(/^\s*(?:[-*•▪●\uf0b7\uf0a7]|\d+[.)])\s*/, '').trim()).filter(Boolean);
/** Garante a forma do que veio do banco ou de um arquivo. */
export function arrumar(x: any): Cv {
  const t = (v: any, n = 4000) => (typeof v === 'string' ? v.slice(0, n) : ''), l = (v: any) => (Array.isArray(v) ? v : []), b = (v: any): Bloco[] => l(v).slice(0, 60).map((e) => ({ titulo: t(e?.titulo, 200), lugar: t(e?.lugar, 200), periodo: t(e?.periodo, 80), itens: l(e?.itens).slice(0, 40).map((i) => t(i, 1000)) }));
  return { nome: t(x?.nome, 160), cargo: t(x?.cargo, 200), resumo: t(x?.resumo), contatos: l(x?.contatos).slice(0, 12).map((c) => ({ rotulo: t(c?.rotulo, 40), valor: t(c?.valor, 200) })), experiencias: b(x?.experiencias), formacao: b(x?.formacao), extras: l(x?.extras).slice(0, 20).map((e) => ({ titulo: t(e?.titulo, 100), itens: l(e?.itens).slice(0, 80).map((i) => t(i, 1000)) })), carta: t(x?.carta, 6000) || undefined, entrevista: l(x?.entrevista).slice(0, 40).map((e) => ({ p: t(e?.p, 600), r: t(e?.r, 4000) })), idioma: x?.idioma === 'en' ? 'en' : 'pt', ordem: l(x?.ordem).filter((p) => PARTES.includes(p)) };
}
export function textoCv(c: Cv, md = false) {
  const T = TITULOS[c.idioma ?? 'pt'], h = (t: string) => (md ? `\n## ${t}\n` : `\n${t.toUpperCase()}`), b = (e: Bloco) => [`${md ? '### ' : ''}${[e.titulo, e.lugar].filter(Boolean).join(md ? ', ' : ' - ')}${e.periodo ? ` (${e.periodo})` : ''}`, ...e.itens.filter(Boolean).map((i) => `- ${i}`)].join('\n');
  return [`${md ? '# ' : ''}${c.nome}`, c.cargo, ...c.contatos.filter((x) => x.valor).map((x) => `${x.rotulo}: ${x.valor}`), ...ordemDe(c, '').flatMap((p) => p === 'resumo' ? (c.resumo ? [h(T.resumo), c.resumo] : []) : p === 'extras' ? c.extras.filter((e) => e.itens.some(Boolean)).flatMap((e) => [h(e.titulo), ...e.itens.filter(Boolean).map((i) => `- ${i}`)]) : c[p].length ? [h(T[p]), ...c[p].map(b)] : [])].filter(Boolean).join('\n');
}

export type Ponto = { nome: string; ok: boolean; dica: string; peso: number };
const VERBO = /^(?:[A-ZÀ-Ú][\wà-ú]+(?:ei|ou|i|u|ndo|r|ção|são|mento|gem|ria|nto)\b|[A-Z][a-z]+(?:ed|ing)\b)/;
/** Regras fixas, para a pessoa ver o motivo de cada ponto. Não é a nota de nenhum sistema de recrutamento. */
export function conferir(c: Cv, paginas = 1): { nota: number; pontos: Ponto[] } {
  const its = c.experiencias.flatMap((e) => e.itens.filter(Boolean)), tudo = textoCv(c), comp = c.extras.flatMap((e) => e.itens.join(',').split(/[,;]/)).filter((x) => x.trim()).length, longos = its.filter((i) => i.length > 220).length, cha = chavoesEm(tudo), tem = (r: RegExp) => c.contatos.some((x) => r.test(x.valor)), num = its.filter((i) => /\d/.test(i)).length;
  const p = (nome: string, peso: number, ok: boolean, dica: string): Ponto => ({ nome, peso, ok, dica });
  const pontos = [
    p('Nome e cargo no topo', 8, !!c.nome && !!c.cargo, 'Ponha logo abaixo do nome o cargo que você procura.'),
    p('E-mail', 8, tem(/@/), 'Sem e-mail ninguém consegue responder.'),
    p('Telefone', 6, tem(/\d[\d\s().-]{7,}/), 'Inclua o DDD.'),
    p('Endereço de um perfil ou site', 4, tem(/linkedin|github|www\.|https?:|\.com|\.br/i), 'LinkedIn, portfólio ou GitHub.'),
    p('Resumo de 200 a 700 letras', 10, c.resumo.length >= 200 && c.resumo.length <= 700, `O seu tem ${c.resumo.length}.`),
    p('Experiência ou projeto descrito', 14, its.length >= 3, 'Conte em tópicos o que você fazia em cada lugar.'),
    p('Datas em todos os cargos', 8, c.experiencias.length > 0 && c.experiencias.every((e) => e.periodo), 'Cargo sem data gera dúvida.'),
    p('Tópicos que começam pela ação', 8, its.length > 0 && its.filter((i) => VERBO.test(i)).length / its.length >= 0.5, 'Comece por "Automatizei", "Atendimento", "Criação".'),
    p('Números nos resultados', 10, num >= 2, num ? 'Só um tópico tem número. Mais um já ajuda.' : 'Volume, prazo, equipe: só o que for verdade.'),
    p('Tópicos curtos', 6, its.length > 0 && !longos, longos ? `${longos} passam de 220 letras.` : 'Uma ideia por tópico.'),
    p('Formação', 6, c.formacao.length > 0, 'Curso técnico e livre também contam.'),
    p('Seis competências ou mais', 6, comp >= 6, `Você listou ${comp}.`),
    p('Sem frase pronta', 3, !cha.length, `Troque por um fato: ${cha.join(', ')}.`),
    p('Nada por preencher', 3, !/\[[^\]]+\]/.test(tudo), 'Ainda há texto entre colchetes.'),
  ];
  pontos.push(p('Até duas páginas', 0, paginas <= 2, `Está com ${paginas}. Corte o que não ajuda nesta vaga.`));
  return { nota: pontos.reduce((s, x) => s + (x.ok ? x.peso : 0), 0), pontos };
}
export const termoEm = (c: Cv, termo: string) => achador(textoCv(c))(termo);

/** Lê o texto copiado de um currículo comum. O que não reconhece vai para uma seção própria, sem se perder. */
export function lerTexto(t: string): Cv {
  const L = t.replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).filter((l) => l.trim()), c: Cv = { ...VAZIO, contatos: [], extras: [] as Cv['extras'], experiencias: [], formacao: [], nome: L[0]?.trim() || '' };
  const SEC: [RegExp, Parte | 'livre'][] = [[/^(sobre|resumo|perfil|objetivo|summary|about)( profissional)?$/i, 'resumo'], [/^(experi[êe]ncias?|hist[óo]rico|experience|work experience)( profissiona(l|is))?$/i, 'experiencias'], [/^(forma[çc][ãa]o|educa[çc][ãa]o|escolaridade|education)( acad[êe]mica)?$/i, 'formacao'], [/^(compet[êe]ncias|habilidades|conhecimentos|idiomas|cursos|certifica[çc][õo]es|projetos|informa[çc][õo]es adicionais|skills|languages|projects)( t[ée]cnicas)?$/i, 'livre']];
  const DATA = /((?:[A-Za-zç]{3,9}\.?\s+(?:de\s+)?|\d{2}\/)?(?:19|20)\d{2}\s*(?:-|–|a|até|to)\s*(?:(?:[A-Za-zç]{3,9}\.?\s+(?:de\s+)?|\d{2}\/)?(?:19|20)\d{2}|atual|presente|hoje|present))\s*$/i, MARCA = /^\s*(?:[-*•▪·●○◦‣■□\uf0a7\uf0b7\uf02d\uf076]|o(?=\s{2}))\s*/;
  let em: Parte | 'livre' | 'topo' = 'topo'; const res: string[] = [];
  for (const l of L.slice(1)) {
    const x = l.trim(), s = SEC.find(([r]) => r.test(x.replace(/:$/, '')));
    if (s) { em = s[1]; if (em === 'livre') c.extras.push({ titulo: x.replace(/:$/, '')[0].toUpperCase() + x.replace(/:$/, '').slice(1).toLowerCase(), itens: [] }); continue; }
    if (em === 'topo') { const m = /^(endere[çc]o|telefone|e-?mail|website|site|linkedin|github|celular|cidade)\s*:?\s+(.+)$/i.exec(x); if (m) c.contatos.push({ rotulo: m[1][0].toUpperCase() + m[1].slice(1), valor: m[2].trim() }); else if (/@/.test(x)) c.contatos.push({ rotulo: 'E-mail', valor: x }); else if (/^\+?[\d\s().-]{9,}$/.test(x)) c.contatos.push({ rotulo: 'Telefone', valor: x }); else if (!c.cargo) c.cargo = x; else c.contatos.push({ rotulo: 'Contato', valor: x }); }
    else if (em === 'resumo') res.push(x);
    else if (em === 'livre') { const e = c.extras[c.extras.length - 1]; if (MARCA.test(l) || !e.itens.length || /[.;]$/.test(e.itens[e.itens.length - 1])) e.itens.push(x.replace(MARCA, '')); else e.itens[e.itens.length - 1] += ` ${x}`; }
    else { const lista: Bloco[] = c[em as 'experiencias' | 'formacao'], d = DATA.exec(x), u = lista[lista.length - 1];
      if (d) { const [ti, ...lu] = x.slice(0, d.index).trim().split(/\s+[-–|]\s+/); lista.push(em === 'experiencias' && lu.length ? { titulo: lu.join(' - '), lugar: ti, periodo: d[1], itens: [] } : { titulo: ti, lugar: lu.join(' - '), periodo: d[1], itens: [] }); }
      else if (MARCA.test(l) && u) u.itens.push(x.replace(MARCA, '')); else if (u && !u.lugar && !u.itens.length && x.length < 80 && !/[.;]$/.test(x)) u.lugar = x; else if (u?.itens.length && !/[.;!]$/.test(u.itens[u.itens.length - 1])) u.itens[u.itens.length - 1] += ` ${x}`; else if (u?.periodo) u.itens.push(x); else lista.push({ titulo: x, lugar: '', periodo: '', itens: [] }); }
  }
  c.resumo = res.join(' '); return c;
}

/** Word de verdade (.docx), montado aqui mesmo: um zip sem compressão com o documento dentro. */
export function docx(c: Cv, cor: string): Blob {
  const e = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ''), T = TITULOS[c.idioma ?? 'pt'], hex = cor.replace('#', '');
  const r = (t: string, o = '') => `<w:r><w:rPr>${o}</w:rPr><w:t xml:space="preserve">${e(t)}</w:t></w:r>`, p = (x: string, o = '') => `<w:p><w:pPr>${o}</w:pPr>${x}</w:p>`;
  const h = (t: string) => p(r(t.toUpperCase(), `<w:b/><w:color w:val="${hex}"/><w:sz w:val="23"/>`), `<w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="${hex}"/></w:pBdr><w:spacing w:before="220" w:after="80"/>`), item = (t: string) => p(r(`•  ${t}`), '<w:spacing w:after="30"/><w:ind w:left="284" w:hanging="200"/>');
  const bl = (b: Bloco) => p(`${r(b.titulo, '<w:b/>')}${b.lugar ? r(`, ${b.lugar}`) : ''}${b.periodo ? `<w:r><w:tab/></w:r>${r(b.periodo, '<w:color w:val="555555"/>')}` : ''}`, '<w:keepNext/><w:tabs><w:tab w:val="right" w:pos="9900"/></w:tabs><w:spacing w:before="110" w:after="30"/>') + b.itens.filter(Boolean).map(item).join('');
  const corpo = p(r(c.nome, `<w:b/><w:sz w:val="40"/><w:color w:val="${hex}"/>`), '<w:spacing w:after="20"/><w:jc w:val="center"/>') + (c.cargo ? p(r(c.cargo, '<w:sz w:val="24"/>'), '<w:jc w:val="center"/><w:spacing w:after="40"/>') : '') + p(r(c.contatos.filter((x) => x.valor).map((x) => x.valor).join('  |  ')), '<w:jc w:val="center"/>')
    + ordemDe(c, '').map((q) => q === 'resumo' ? (c.resumo ? h(T.resumo) + c.resumo.split(/\n+/).map((x) => p(r(x), '<w:spacing w:after="60"/>')).join('') : '') : q === 'extras' ? c.extras.filter((x) => x.itens.some(Boolean)).map((x) => h(x.titulo) + x.itens.filter(Boolean).map(item).join('')).join('') : c[q].length ? h(T[q]) + c[q].map(bl).join('') : '').join('');
  const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"', X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  return zip([
    ['[Content_Types].xml', `${X}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`],
    ['_rels/.rels', `${X}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`],
    ['word/_rels/document.xml.rels', `${X}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
    ['word/styles.xml', `${X}<w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="21"/></w:rPr></w:rPrDefault></w:docDefaults></w:styles>`],
    ['word/document.xml', `${X}<w:document ${W}><w:body>${corpo}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="900" w:right="1000" w:bottom="900" w:left="1000" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>`],
  ]);
}
const TAB = Uint32Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
export const crc32 = (b: Uint8Array) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = TAB[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function zip(arq: [string, string][]): Blob {
  const enc = new TextEncoder(), partes: Uint8Array[] = [], central: Uint8Array[] = []; let pos = 0;
  const cab = (n: number, f: (v: DataView) => void) => { const u = new Uint8Array(n); f(new DataView(u.buffer)); return u; };
  for (const [nome, txt] of arq) {
    const n = enc.encode(nome), d = enc.encode(txt), crc = crc32(d);
    const comum = (v: DataView, o: number) => { v.setUint16(o, 20, true); v.setUint16(o + 2, 0x800, true); v.setUint16(o + 8, 0x5c21, true); v.setUint32(o + 10, crc, true); v.setUint32(o + 14, d.length, true); v.setUint32(o + 18, d.length, true); v.setUint16(o + 22, n.length, true); };
    partes.push(cab(30, (v) => { v.setUint32(0, 0x04034b50, true); comum(v, 4); }), n, d);
    central.push(cab(46, (v) => { v.setUint32(0, 0x02014b50, true); v.setUint16(4, 20, true); comum(v, 6); v.setUint32(42, pos, true); }), n); pos += 30 + n.length + d.length;
  }
  const tam = central.reduce((s, x) => s + x.length, 0);
  return new Blob([...partes, ...central, cab(22, (v) => { v.setUint32(0, 0x06054b50, true); v.setUint16(8, arq.length, true); v.setUint16(10, arq.length, true); v.setUint32(12, tam, true); v.setUint32(16, pos, true); })] as BlobPart[], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}
