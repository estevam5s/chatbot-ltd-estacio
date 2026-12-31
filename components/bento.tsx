"use client";
import Link from "next/link";
import { useEffect, useId, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/** Peças do painel bento. */
const EASE = "cubic-bezier(0.22,1,0.36,1)";
const CORES = ["var(--acento)", "var(--acento-2)", "oklch(0.78 0.04 280)", "oklch(0.62 0.03 280)", "oklch(0.47 0.02 280)", "oklch(0.36 0.02 280)"];

export type Fmt = { t: "num" } | { t: "moeda"; m: string } | { t: "seg" } | { t: "pct" };
const ZERO = new Set(["bif", "clp", "djf", "gnf", "jpy", "kmf", "krw", "mga", "pyg", "rwf", "ugx", "vnd", "vuv", "xaf", "xof", "xpf"]);
export function mostrar(v: number, f: Fmt = { t: "num" }) {
  if (f.t === "moeda") return new Intl.NumberFormat("pt-BR", { style: "currency", currency: f.m.toUpperCase() }).format(v / (ZERO.has(f.m.toLowerCase()) ? 1 : 100));
  if (f.t === "pct") return `${v.toFixed(1).replace(".", ",")}%`;
  if (f.t === "seg") { const s = Math.round(v); return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, "0")} s`; }
  return new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(v);
}
const dia = (d: string) => new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`)).replace(".", "");

function useMontado() {
  const [on, set] = useState(false);
  useEffect(() => { const id = requestAnimationFrame(() => set(true)); return () => cancelAnimationFrame(id); }, []);
  return on;
}
function useContagem(alvo: number) {
  const [v, set] = useState(alvo);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return set(alvo);
    let raf = 0; const t0 = performance.now();
    const passo = (t: number) => { const p = Math.min(1, (t - t0) / 1100); set(p < 1 ? Math.round(alvo * (1 - Math.pow(1 - p, 4))) : alvo); if (p < 1) raf = requestAnimationFrame(passo); };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [alvo]);
  return v;
}

export function Bento({ children }: { children: ReactNode }) {
  return <div className="bento grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">{children}</div>;
}

export function Tile({ titulo, acao, className = "", children }: { titulo?: ReactNode; acao?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={`relative flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-line bg-white p-5 ${className}`}>
      {(titulo || acao) && <header className="mb-4 flex min-h-6 flex-wrap items-center justify-between gap-2">{titulo && <h2 className="text-[13px] font-medium text-muted">{titulo}</h2>}{acao}</header>}
      {children}
    </section>
  );
}

export function Mais({ href, children = "Ver tudo" }: { href: string; children?: ReactNode }) {
  return <Link href={href} className="inline-flex items-center gap-0.5 text-[12px] font-medium text-slate hover:text-ink">{children} <ArrowUpRight className="size-3.5" /></Link>;
}

function Pilulas({ valor, opcoes, mudar, nome }: { valor: string; opcoes: string[]; mudar: (v: string) => void; nome: string }) {
  return (
    <div role="group" aria-label={nome} className="inline-flex flex-wrap justify-center rounded-full border border-line p-0.5">
      {opcoes.map((o) => (
        <button key={o} type="button" aria-pressed={o === valor} onClick={() => mudar(o)}
          className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${o === valor ? "bg-ink text-white" : "text-muted hover:text-ink"}`}>{o}</button>
      ))}
    </div>
  );
}

/** Saudação, número principal e a faixa dos últimos dias. */
export function Heroi({ nome, frase, rotulo, valor, fmt, nota, notaBoa, dias, unidade, acoes }: {
  nome: string; frase: ReactNode; rotulo: string; valor: number; fmt?: Fmt; nota?: string; notaBoa?: boolean;
  dias: { d: string; v: number; ruim?: boolean }[]; unidade: string; acoes?: ReactNode;
}) {
  const on = useMontado(); const n = useContagem(valor);
  const [h, setH] = useState<number | null>(null);
  const max = Math.max(1, ...dias.map((x) => x.v));
  const hora = useHora();
  return (
    <Tile className="sm:col-span-2">
      <div className="flex flex-col items-start justify-between gap-5 sm:flex-row">
        <div className="min-w-0 flex-1">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[34px]">{hora}. <span className="text-brand">{nome}</span></h1>
          <p className="mt-1.5 max-w-[340px] text-[14px] text-muted">{frase}</p>
        </div>
        <div className="shrink-0 sm:text-right">
          <p className="text-[12px] text-muted">{rotulo}</p>
          <p className="font-mono whitespace-nowrap text-[32px] font-semibold leading-none tracking-[-0.05em] tabular-nums">{mostrar(n, fmt)}</p>
          {nota && <p className={`mt-1.5 font-mono text-[12px] ${notaBoa === undefined ? "text-muted" : notaBoa ? "text-ok" : "text-bad"}`}>{nota}</p>}
        </div>
      </div>
      <div className="mt-6 flex flex-1 flex-col justify-end">
        <div className="flex h-[84px] items-end gap-[3px]" onPointerLeave={() => setH(null)} role="img" aria-label={unidade}>
          {dias.map((x, i) => (
            <span key={x.d} onPointerEnter={() => setH(i)} className="flex h-full flex-1 items-end">
              <span className="w-full rounded-[4px]" style={{
                height: on ? `${x.v ? 14 + (x.v / max) * 86 : 5}%` : "5%",
                background: x.ruim ? "var(--acento-2)" : "var(--acento)",
                opacity: h === null ? (x.v ? 0.4 + (x.v / max) * 0.6 : 0.18) : h === i ? 1 : 0.22,
                transition: `height 900ms ${EASE} ${i * 16}ms, opacity 200ms`,
              }} />
            </span>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
          <span>{dias[0]?.d}</span>
          <span className="text-ink">{h !== null ? `${dias[h].d}: ${mostrar(dias[h].v, fmt)}` : unidade}</span>
          <span>{dias.length > 1 && dias[dias.length - 1].d}</span>
        </div>
      </div>
      {acoes && <div className="mt-4 flex flex-wrap gap-2 border-t border-line-2 pt-4">{acoes}</div>}
    </Tile>
  );
}
function useHora() {
  const [t, set] = useState("Olá");
  useEffect(() => { const h = new Date().getHours(); set(h < 5 ? "Boa noite" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite"); }, []);
  return t;
}

/** Leque de cartões: clicar traz para a frente. */
export function Leque({ titulo, itens, acao }: { titulo: string; itens: { id: string; nome: string; final: string; detalhe: string; valor: string; href: string }[]; acao?: ReactNode }) {
  const lista = itens.slice(0, 4);
  const [ordem, setOrdem] = useState(() => lista.map((c) => c.id).reverse());
  const on = useMontado();
  if (!lista.length) return <Tile titulo={titulo} acao={acao}><p className="text-[13.5px] text-muted">Nada lido ainda.</p></Tile>;
  const vivos = [...ordem.filter((id) => lista.some((c) => c.id === id)), ...lista.map((c) => c.id).filter((id) => !ordem.includes(id))];
  const frente = lista.find((c) => c.id === vivos[vivos.length - 1])!;
  const PASSO = 44, fundo = vivos.length - 1;
  return (
    <Tile titulo={<>{titulo} <sup className="font-mono text-[10px]">{itens.length}</sup></>} acao={acao}>
      <div className="relative -mx-5 -mb-5 flex flex-1 flex-col justify-end overflow-hidden pt-1">
        <div className="relative" style={{ height: fundo * PASSO + 88 }}>
          {vivos.map((id, pos) => {
            const c = lista.find((x) => x.id === id)!, atras = fundo - pos, k = lista.indexOf(c);
            return (
              <button key={id} type="button" aria-pressed={!atras} aria-label={`${c.nome}, ${c.valor}`} onClick={() => atras && setOrdem([...vivos.filter((x) => x !== id), id])}
                className="absolute left-1/2 flex h-[170px] flex-col justify-start w-[calc(100%-32px)] max-w-[320px] rounded-[14px] px-4 pt-3.5 text-left"
                style={{ top: pos * PASSO, zIndex: pos + 1, transform: `translateX(-50%) scale(${1 - atras * 0.05}) translateY(${on ? 0 : 20}px)`, transformOrigin: "top center",
                  color: "var(--sobre)", background: `linear-gradient(135deg, color-mix(in oklch, ${CORES[k % 4]} 100%, white 14%), ${CORES[k % 4]})`,
                  boxShadow: "0 -10px 26px -14px rgb(0 0 0 / .7), inset 0 1px 0 rgb(255 255 255 / .45)", transition: `top .6s cubic-bezier(.34,1.35,.64,1), transform .6s cubic-bezier(.34,1.35,.64,1)`, cursor: atras ? "pointer" : "default" }}>
                <span className="flex w-full items-center justify-between gap-3"><span className="truncate text-[13px] font-bold">{c.nome}</span><span className="shrink-0 font-mono text-[11.5px] font-semibold">{c.final}</span></span>
              </button>
            );
          })}
        </div>
        <Link href={frente.href} className="group relative z-10 flex h-[88px] shrink-0 items-end justify-between gap-3 border-t border-line px-5 pb-4 backdrop-blur-lg" style={{ background: "color-mix(in oklch, var(--color-white) 78%, transparent)" }}>
          <span className="min-w-0"><span className="block truncate text-[14px] font-semibold group-hover:underline">{frente.nome}</span><span className="mt-0.5 block truncate text-[11.5px] text-muted">{frente.detalhe}</span></span>
          <span className="shrink-0 font-mono text-[15px] font-semibold tabular-nums">{frente.valor}</span>
        </Link>
      </div>
    </Tile>
  );
}

/** Medidor em meia-lua, com pílulas para trocar a medida. */
export function Medidor({ titulo, medidas, href }: { titulo: string; medidas: { nome: string; valor: number; total: number; texto: string; nota: string }[]; href?: string }) {
  const [qual, setQual] = useState(medidas[0].nome); const on = useMontado();
  const m = medidas.find((x) => x.nome === qual) ?? medidas[0];
  const t = m.total ? Math.min(1, m.valor / m.total) : 0, len = Math.PI * 62, p = on ? t : 0;
  return (
    <Tile titulo={titulo} acao={href && <Mais href={href}>Abrir</Mais>}>
      <div className="flex flex-1 flex-col items-center justify-center">
        <svg width="160" height="92" viewBox="0 0 150 86" role="img" aria-label={`${m.nome}: ${m.texto}`}>
          <path d="M 13 78 A 62 62 0 0 1 137 78" fill="none" strokeWidth="10" strokeLinecap="round" stroke="var(--color-line)" />
          {t > 0 && <path d="M 13 78 A 62 62 0 0 1 137 78" fill="none" strokeWidth="10" strokeLinecap="round" strokeDasharray={len} stroke="var(--acento)" style={{ strokeDashoffset: len * (1 - p), transition: `stroke-dashoffset 900ms ${EASE}` }} />}
          <g style={{ transform: `rotate(${-90 + p * 180}deg)`, transformOrigin: "75px 78px", transition: `transform 900ms ${EASE}` }}><line x1="75" y1="78" x2="75" y2="32" strokeWidth="2.5" strokeLinecap="round" stroke="var(--color-ink)" /></g>
          <circle cx="75" cy="78" r="5" fill="var(--color-ink)" />
        </svg>
        <p className="mt-2 font-mono text-[25px] font-semibold leading-none tabular-nums">{m.texto}</p>
        <p className="mt-1.5 text-center text-[12px] text-muted">{m.nota}</p>
      </div>
      {medidas.length > 1 && <div className="mt-4 flex justify-center"><Pilulas nome={titulo} valor={m.nome} opcoes={medidas.map((x) => x.nome)} mudar={setQual} /></div>}
    </Tile>
  );
}

function curva(p: (readonly [number, number])[]) {
  return p.map(([x, y], i) => { if (!i) return `M ${x.toFixed(1)} ${y.toFixed(1)}`; const [a, b] = p[i - 1], m = (a + x) / 2; return `C ${m.toFixed(1)} ${b.toFixed(1)}, ${m.toFixed(1)} ${y.toFixed(1)}, ${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ");
}

/** Linha do período contra o período anterior. Recebe o dobro de dias do maior período. */
export function Linha({ titulo, dias, periodos = [7, 30, 90], inicial = 30, fmt, r1 = "Período atual", r2 = "Período anterior", className = "sm:col-span-2 lg:row-span-2" }: {
  titulo: string; dias: { d: string; v: number }[]; periodos?: number[]; inicial?: number; fmt?: Fmt; r1?: string; r2?: string; className?: string;
}) {
  const uid = useId().replace(/[^a-z0-9]/gi, ""); const [n, setN] = useState(inicial); const [h, setH] = useState<number | null>(null);
  const cru = dias.slice(-n), antes = dias.slice(-2 * n, -n);
  const bloco = n > 60 ? 7 : 1; // períodos longos somam por semana, para o traço não virar serrilha
  const juntar = (l: { d: string; v: number }[]) => { const o: { d: string; v: number }[] = []; for (let i = l.length; i > 0; i -= bloco) { const g = l.slice(Math.max(0, i - bloco), i); o.unshift({ d: g[0].d, v: g.reduce((s, x) => s + x.v, 0) }); } return o; };
  const a = juntar(cru), b = juntar(antes);
  const W = 640, H = 220, hi = Math.max(1, ...a.map((x) => x.v), ...b.map((x) => x.v));
  const pt = (l: { v: number }[]) => l.map((x, i) => [(i / Math.max(1, l.length - 1)) * W, H - 10 - (x.v / hi) * (H - 34)] as const);
  const pa = pt(a), pb = pt(b), soma = (l: { v: number }[]) => l.reduce((s, x) => s + x.v, 0);
  const sa = soma(cru), sb = soma(antes), dif = sb ? ((sa - sb) / sb) * 100 : null;
  const i = h === null ? null : Math.min(h, a.length - 1);
  return (
    <Tile titulo={titulo} className={className} acao={<Pilulas nome="Período" valor={`${n}d`} opcoes={periodos.map((p) => `${p}d`)} mudar={(v) => { setN(parseInt(v)); setH(null); }} />}>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-2">
        <div><p className="flex items-center gap-2 text-[12px] text-muted"><span className="h-[3px] w-4 rounded-full bg-(--acento)" />{i === null ? r1 : `${dia(a[i].d)}${bloco > 1 ? ", semana" : ""}`}</p><p className="mt-1 font-mono text-[22px] font-semibold tabular-nums">{mostrar(i === null ? sa : a[i].v, fmt)}</p></div>
        <div><p className="flex items-center gap-2 text-[12px] text-muted"><span className="h-0 w-4 border-t-2 border-dashed border-faint" />{r2}</p><p className="mt-1 font-mono text-[22px] font-semibold tabular-nums text-muted">{mostrar(i === null ? sb : b[i]?.v ?? 0, fmt)}</p></div>
        {dif !== null && <span className="ml-auto rounded-full bg-brand-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-brand">{dif >= 0 ? "+" : ""}{dif.toFixed(1).replace(".", ",")}%</span>}
      </div>
      <div className="relative mt-4 min-h-[210px] flex-1 touch-pan-y" role="img" aria-label={`${titulo}: ${mostrar(sa, fmt)} em ${n} dias, contra ${mostrar(sb, fmt)} antes`} onPointerLeave={() => setH(null)}
        onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setH(Math.max(0, Math.min(a.length - 1, Math.round(((e.clientX - r.left) / r.width) * (a.length - 1))))); }}>
        <svg key={n} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="bento-traco absolute inset-0 h-full w-full" aria-hidden>
          <defs><linearGradient id={uid} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--acento)" stopOpacity=".28" /><stop offset="1" stopColor="var(--acento)" stopOpacity="0" /></linearGradient></defs>
          {[0.25, 0.5, 0.75].map((f) => <line key={f} x1={0} x2={W} y1={H * f} y2={H * f} vectorEffect="non-scaling-stroke" strokeDasharray="1 5" stroke="var(--color-faint)" />)}
          <path d={`${curva(pa)} L ${W} ${H} L 0 ${H} Z`} fill={`url(#${uid})`} />
          {b.length > 1 && <path d={curva(pb)} fill="none" strokeWidth={1.5} strokeDasharray="4 5" vectorEffect="non-scaling-stroke" stroke="var(--color-muted)" />}
          <path d={curva(pa)} fill="none" strokeWidth={2.5} strokeLinecap="round" vectorEffect="non-scaling-stroke" stroke="var(--acento)" />
        </svg>
        {i !== null && <><span className="pointer-events-none absolute inset-y-0 w-px bg-line" style={{ left: `${(pa[i][0] / W) * 100}%` }} />
          <span className="pointer-events-none absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-(--acento)" style={{ left: `${(pa[i][0] / W) * 100}%`, top: `${(pa[i][1] / H) * 100}%` }} /></>}
      </div>
      <div className="mt-3 flex justify-between font-mono text-[11px] text-muted">{[0, .25, .5, .75, 1].map((f) => <span key={f}>{a.length ? dia(a[Math.round(f * (a.length - 1))].d) : ""}</span>)}</div>
    </Tile>
  );
}

/** Barra dividida em partes, com a legenda embaixo. */
export function Partes({ titulo, itens, fmt, acao, total, className = "" }: { titulo: string; itens: { nome: string; valor: number; href?: string }[]; fmt?: Fmt; acao?: ReactNode; total?: string; className?: string }) {
  const on = useMontado(); const [h, setH] = useState<number | null>(null);
  const vis = itens.filter((x) => x.valor > 0).sort((a, b) => b.valor - a.valor);
  const top = vis.slice(0, 5), resto = vis.slice(5).reduce((s, x) => s + x.valor, 0);
  const l: typeof itens = resto ? [...top, { nome: "Outros", valor: resto }] : top;
  const soma = l.reduce((s, x) => s + x.valor, 0);
  return (
    <Tile titulo={titulo} acao={acao} className={className}>
      <p className="font-mono text-[22px] font-semibold tabular-nums">{total ?? mostrar(soma, fmt)}</p>
      {l.length ? <>
        <div className="mt-4 flex h-9 gap-1" onPointerLeave={() => setH(null)} aria-hidden>
          {l.map((x, i) => <span key={x.nome} onPointerEnter={() => setH(i)} className="min-w-[4px] rounded-[8px]" style={{ flexBasis: `${on ? (x.valor / soma) * 100 : 100 / l.length}%`, background: CORES[i], opacity: h === null || h === i ? 1 : .3, transition: `flex-basis 1s ${EASE} ${150 + i * 50}ms, opacity .2s` }} />)}
        </div>
        <ul className="mt-4 grid grid-cols-1 gap-y-2">
          {l.map((x, i) => { const dentro = <><span className="flex min-w-0 items-center gap-2"><span className="size-2 shrink-0 rounded-full" style={{ background: CORES[i] }} /><span className="truncate">{x.nome}</span></span><span className="shrink-0 font-mono tabular-nums text-muted">{mostrar(x.valor, fmt)}</span></>;
            return <li key={x.nome} onPointerEnter={() => setH(i)} onPointerLeave={() => setH(null)} className="text-[12.5px]">{x.href ? <Link href={x.href} className="flex items-center justify-between gap-2 hover:underline">{dentro}</Link> : <span className="flex items-center justify-between gap-2">{dentro}</span>}</li>; })}
        </ul>
      </> : <p className="mt-3 text-[13px] text-muted">Nada para mostrar ainda.</p>}
    </Tile>
  );
}

/** Bloco cheio na cor da marca. */
export function Bloco({ titulo, valor, texto, href, chamada }: { titulo: string; valor: string; texto: ReactNode; href: string; chamada: string }) {
  return (
    <Link href={href} className="group flex min-h-[190px] min-w-0 flex-col justify-between rounded-[26px] p-5" style={{ background: "var(--acento)", color: "var(--sobre)" }}>
      <span className="text-[13px] font-medium">{titulo}</span>
      <span><span className="block break-words font-mono text-[34px] font-semibold leading-none tracking-[-0.04em]">{valor}</span><span className="mt-2 block text-[13px] leading-snug">{texto}</span></span>
      <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold">{chamada} <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
    </Link>
  );
}

/** Colunas simples (por semana, por hora, por faixa). */
export function Colunas({ titulo, itens, fmt, acao, className = "", nota }: { titulo: string; itens: { nome: string; valor: number; ruim?: number }[]; fmt?: Fmt; acao?: ReactNode; className?: string; nota?: string }) {
  const on = useMontado(); const [h, setH] = useState<number | null>(null); const max = Math.max(1, ...itens.map((x) => x.valor));
  return (
    <Tile titulo={titulo} acao={acao} className={className}>
      <p className="min-h-5 font-mono text-[12px] text-slate">{h !== null ? `${itens[h].nome}: ${mostrar(itens[h].valor, fmt)}${itens[h].ruim ? `, ${mostrar(itens[h].ruim!, fmt)} com erro` : ""}` : nota ?? ""}</p>
      <div className="mt-3 flex min-h-[110px] flex-1 items-end gap-[3px]" onPointerLeave={() => setH(null)} role="img" aria-label={titulo}>
        {itens.map((x, i) => (
          <span key={i} onPointerEnter={() => setH(i)} className="flex h-full min-h-[110px] flex-1 items-end">
            <span className="flex w-full flex-col justify-end overflow-hidden rounded-[4px]" style={{ height: on && x.valor ? `${8 + (x.valor / max) * 92}%` : "3%", background: x.valor ? "var(--acento)" : "var(--color-line)", opacity: h === null || h === i ? 1 : .35, transition: `height .9s ${EASE} ${i * 12}ms, opacity .2s` }}>
              {!!x.ruim && <span className="block w-full" style={{ height: `${(x.ruim / x.valor) * 100}%`, background: "var(--acento-2)" }} />}
            </span>
          </span>
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[11px] text-muted"><span>{itens[0]?.nome}</span><span>{itens[itens.length - 1]?.nome}</span></div>
    </Tile>
  );
}
