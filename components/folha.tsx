import { ordemDe, TITULOS, type Bloco, type Cv } from '@/lib/curriculo';

/** Folha A4 do currículo. A mesma folha aparece na tela e vai para o PDF. */
export function Folha({ c, modelo, cor }: { c: Cv; modelo: string; cor: string }) {
  const T = TITULOS[c.idioma ?? 'pt'], cont = c.contatos.filter((x) => x.valor);
  const it = (l: string[]) => l.some(Boolean) && <ul>{l.filter(Boolean).map((i, k) => <li key={k}>{i}</li>)}</ul>;
  const bl = (l: Bloco[]) => l.map((b, k) => <div className="b" key={k}><div className="l"><p className="t"><b>{b.titulo}</b>{b.lugar && <span>{b.lugar}</span>}</p>{b.periodo && <p className="d">{b.periodo}</p>}</div>{it(b.itens)}</div>);
  const parte = { resumo: c.resumo && <section key="r"><h2>{T.resumo}</h2>{c.resumo.split(/\n+/).map((p, k) => <p key={k}>{p}</p>)}</section>, experiencias: c.experiencias.length > 0 && <section key="e"><h2>{T.experiencias}</h2>{bl(c.experiencias)}</section>, formacao: c.formacao.length > 0 && <section key="f"><h2>{T.formacao}</h2>{bl(c.formacao)}</section>, extras: c.extras.filter((x) => x.itens.some(Boolean)).map((x, k) => <section key={`x${k}`} className="x"><h2>{x.titulo}</h2>{it(x.itens)}</section>) };
  const topo = <header><p className="nm">{c.nome || 'Seu nome'}</p>{c.cargo && <p className="cg">{c.cargo}</p>}{modelo !== 'lateral' && <ul className="ct">{cont.map((x, k) => <li key={k}><b>{x.rotulo}</b>{x.valor}</li>)}</ul>}</header>;
  const ordem = ordemDe(c, modelo);
  return <article className={`cv cv-${modelo}`} style={{ ['--c' as any]: cor }} lang={c.idioma === 'en' ? 'en' : 'pt-BR'}>{topo}{modelo === 'lateral' ? <div className="duas"><aside><section><h2>{c.idioma === 'en' ? 'Contact' : 'Contato'}</h2><ul className="ct">{cont.map((x, k) => <li key={k}><b>{x.rotulo}</b>{x.valor}</li>)}</ul></section>{parte.formacao}{parte.extras}</aside><div>{ordem.filter((p) => p === 'resumo' || p === 'experiencias').map((p) => parte[p])}</div></div> : ordem.map((p) => parte[p])}</article>;
}
export const CSS_CV = `
.cv{--c:#1c1c1c;box-sizing:border-box;width:210mm;min-height:297mm;padding:13mm 15mm;background:#fff;color:#1f2328;font:10.3pt/1.42 Calibri,Carlito,"Segoe UI",Arial,sans-serif;letter-spacing:0;text-align:left}
.cv *{box-sizing:border-box;margin:0;padding:0;letter-spacing:0}.cv ul{list-style:none}
.cv .nm{font-family:inherit;font-weight:700;font-size:21pt;line-height:1.1;color:var(--c)}.cv .cg{font-size:11.5pt;margin-top:1mm;color:#3b4148}
.cv .ct{display:flex;flex-wrap:wrap;gap:.6mm 5mm;margin-top:2mm;font-size:9.6pt}.cv .ct b{font-weight:600;margin-right:1.2mm}
.cv section{margin-top:4.2mm}.cv h2{font-family:inherit;font-weight:700;font-size:10.6pt;line-height:1.2;text-transform:uppercase;color:var(--c);padding-bottom:1mm;margin-bottom:1.8mm;border-bottom:.3mm solid var(--c);break-after:avoid}
.cv .b{margin-top:2.2mm}.cv .b:first-of-type{margin-top:0}.cv .l{display:flex;justify-content:space-between;gap:5mm;break-after:avoid}.cv .t span::before{content:", "}.cv .d{white-space:nowrap;color:#5b636c;font-size:9.4pt}
.cv section>ul,.cv .b>ul{padding-left:4mm}.cv section>ul li,.cv .b>ul li{position:relative;margin-top:.55mm;break-inside:avoid}.cv section>ul li::before,.cv .b>ul li::before{content:"";position:absolute;left:-3.3mm;top:.58em;width:1.1mm;height:1.1mm;border-radius:50%;background:var(--c)}
.cv aside .ct{padding-left:0!important}.cv aside .ct li::before{display:none}
.cv-classico header{text-align:center}.cv-classico .ct{justify-content:center}.cv-classico .nm{text-transform:uppercase}
.cv-simples{--c:#111!important}.cv-simples h2{border:0;padding:0;margin-bottom:1mm}.cv-simples .nm{font-size:17pt}
.cv-moderno header{margin:-13mm -15mm 0;padding:11mm 15mm 8mm;background:var(--c);color:#fff}.cv-moderno .nm{color:#fff;font-size:25pt}.cv-moderno .cg{color:#ffffffd9}.cv-moderno .ct b{opacity:.75}.cv-moderno h2{border:0;text-transform:none;font-size:13pt}.cv-moderno .t span::before{content:""}.cv-moderno .t span{display:block;color:#4b535b}
.cv-lateral{padding:0}.cv-lateral header{padding:13mm 15mm 7mm}.cv-lateral .duas{display:grid;grid-template-columns:66mm 1fr;min-height:255mm}.cv-lateral aside{padding:1mm 7mm 12mm 15mm;background:color-mix(in srgb,var(--c) 7%,#fff)}.cv-lateral .duas>div{padding:1mm 15mm 12mm 8mm}.cv-lateral .ct{display:block}.cv-lateral .ct li{margin-top:1.6mm;overflow-wrap:anywhere}.cv-lateral .ct b{display:block;color:var(--c);font-size:8.6pt}.cv-lateral aside .l{display:block}.cv-lateral .t span::before{content:""}.cv-lateral .t span{display:block;color:#4b535b}
.cv-linha .b{position:relative;padding-left:39mm}.cv-linha .b .l{display:block}.cv-linha .b .d{position:absolute;left:0;top:0;width:32mm;white-space:normal}.cv-linha .b::before{content:"";position:absolute;left:34.4mm;top:.55em;width:2mm;height:2mm;border-radius:50%;background:var(--c)}.cv-linha .b::after{content:"";position:absolute;left:35.25mm;top:1.3em;bottom:-2.6mm;width:.3mm;background:color-mix(in srgb,var(--c) 28%,#fff)}.cv-linha .b:last-child::after{display:none}.cv-linha h2{border:0}
.cv-compacto{font-size:9.1pt;line-height:1.33;padding:9mm 12mm}.cv-compacto section{margin-top:2.8mm}.cv-compacto .nm{font-size:16pt}.cv-compacto h2{font-size:9.4pt;margin-bottom:1.1mm;padding-bottom:.6mm}.cv-compacto .b{margin-top:1.3mm}.cv-compacto .ct{font-size:8.7pt;margin-top:1mm}.cv-compacto .cg{font-size:10pt}
.cv-elegante{font-family:Georgia,"Times New Roman",serif;font-size:10pt}.cv-elegante header{padding-bottom:4mm;border-bottom:.8mm double var(--c)}.cv-elegante .nm{font-weight:400;font-size:25pt}.cv-elegante h2{border:0;text-transform:none;font-weight:400;font-size:14pt}.cv-elegante .cg{font-style:italic}
.cv-tecnico .nm{font-size:19pt}.cv-tecnico h2{border:0;padding:1mm 2.4mm;border-radius:1mm;background:color-mix(in srgb,var(--c) 10%,#fff)}.cv-tecnico .x ul{display:flex;flex-wrap:wrap;gap:1.2mm;padding:0}.cv-tecnico .x li{margin:0;padding:.6mm 2.2mm;border:.25mm solid color-mix(in srgb,var(--c) 30%,#fff);border-radius:1mm}.cv-tecnico .x li::before{display:none}
@media print{.cv{width:auto;min-height:0;padding:0}.cv-moderno header{margin:0;border-radius:1.5mm;padding:7mm}.cv-lateral header{padding:0 0 5mm}.cv-lateral aside{padding-left:6mm}.cv-lateral .duas>div{padding-right:0}.cv *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
`;
/** Imprime só a folha, num quadro à parte. O navegador salva em PDF com texto de verdade, que os sistemas de triagem conseguem ler. */
export function imprimirFolha(folha: HTMLElement, nome: string) {
  const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; f.title = 'Impressão'; document.body.append(f);
  const d = f.contentDocument!, s = d.createElement('style'); d.title = nome; s.textContent = `@page{size:A4;margin:12mm 14mm}html,body{margin:0;background:#fff}${CSS_CV}`; d.head.append(s); d.body.append(d.importNode(folha, true));
  const antes = document.title; document.title = nome; setTimeout(() => { f.contentWindow!.focus(); f.contentWindow!.print(); document.title = antes; setTimeout(() => f.remove(), 60000); }, 150);
}
