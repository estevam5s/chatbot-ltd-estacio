"use client";
import { ArrowUp, CornerUpLeft, FileText, RotateCcw, SkipForward } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDados } from "@/components/dados";
import { Simbolo } from "@/components/marca";
import { Mini } from "@/components/mini";
import { andamento, comecar, PARTES_CONVERSA, PASSOS, responder, voltar, type Conversa as Estado } from "@/lib/conversa";
import { br, dia } from "@/lib/guardado";
import { procurar, RESPOSTAS } from "@/lib/saber";
import { Apagar, B1, B2, Espera, Titulo } from "./pecas";
const oi = () => { const h = new Date().getHours(); return h < 5 ? "Boa noite" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite"; };
/** Rola só a caixa das mensagens, sem mexer na página. */
const desce = (e: HTMLElement | null) => { const c = e?.closest<HTMLElement>(".rolagem"); c?.scrollTo({ top: c.scrollHeight, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
const Avatar = () => <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[#203326]"><Simbolo className="size-5.5" cor="#fff" /></span>;
export function Conversa() {
  const { g, pronto, muda, fez, novoCv } = useDados(), r = useRouter(), [t, setT] = useState(""), [pensa, setPensa] = useState(false), [folha, setFolha] = useState(false), fim = useRef<HTMLDivElement>(null), campo = useRef<HTMLTextAreaElement>(null), iniciou = useRef(false), s = g.conversa;
  useEffect(() => {
    if (!pronto || iniciou.current) return; iniciou.current = true;
    let n = ""; try { n = sessionStorage.getItem("cr_nome") ?? ""; sessionStorage.removeItem("cr_nome"); } catch {}
    if (!s) muda((x) => ({ ...x, conversa: n ? responder(comecar(oi()), n) : comecar(oi()) })); else if (n && s.passo === "nome") muda((x) => ({ ...x, conversa: responder(x.conversa!, n) }));
  }, [pronto, s, muda]);
  useEffect(() => desce(fim.current), [s?.falas.length, pensa, pronto]);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined); useEffect(() => () => clearTimeout(espera.current), []);
  if (!pronto || !s) return <Espera />;
  const p = PASSOS[s.passo], poe = (n: Estado) => { muda((x) => ({ ...x, conversa: n })); setT(""); };
  const vai = (v: string, pular = false) => { if (pensa || s.fim || (!pular && !v.trim())) return; const n = responder(s, v, pular); poe(n); fez(); setPensa(true); espera.current = setTimeout(() => { setPensa(false); if (matchMedia("(pointer: fine)").matches) campo.current?.focus(); }, 420); };
  const falas = pensa ? s.falas.slice(0, -1) : s.falas, parte = s.fim ? 7 : PARTES_CONVERSA.indexOf(p.parte), temFolha = !!s.cv.nome;
  const montar = () => r.push(`/painel/curriculos?id=${novoCv(`${s.cv.cargo || "Currículo"}, ${br(dia())}`, structuredClone(s.cv))}`); 
  return <><Titulo t="Conversa" sub="Responda do seu jeito. Tudo pode ser mudado depois." acao={<><button type="button" className={`${B2} xl:hidden`} onClick={() => setFolha(!folha)}><FileText className="size-4" />{folha ? "Ver a conversa" : "Ver a folha"}</button>{s.antes.length > 0 && <Recomeca fazer={() => { clearTimeout(espera.current); setPensa(false); poe(comecar(oi())); }} />}</>} />
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
      <section className={`flex h-[calc(100dvh-214px)] min-h-[460px] min-w-0 flex-col overflow-hidden rounded-[26px] border border-line bg-white ${folha ? "max-xl:hidden" : ""}`}>
        <div className="border-b border-line px-5 py-3.5"><div className="flex items-center justify-between text-[12.5px] text-muted"><span className="font-medium text-ink">{s.fim ? "Tudo respondido" : p.parte}</span><span>{Math.min(7, parte + 1)} de 7</span></div><div className="mt-2 flex gap-1" role="progressbar" aria-label="Andamento" aria-valuemin={0} aria-valuemax={100} aria-valuenow={andamento(s)}>{PARTES_CONVERSA.map((x, i) => <span key={x} className="h-1.5 flex-1 rounded-full transition-colors duration-500" style={{ background: i <= parte ? "var(--acento)" : "var(--color-line)", opacity: i === parte && !s.fim ? 0.6 : 1 }} />)}</div></div>
        <div className="rolagem flex-1 overflow-y-auto px-4 py-5 sm:px-6" role="log" aria-live="polite" aria-label="Mensagens"><div className="mx-auto grid max-w-[720px] gap-3">{falas.map((f, i) => f.de === "cr" ? <div key={i} className="balao flex items-end gap-2.5">{falas[i + 1]?.de === "cr" ? <span className="w-8 shrink-0" /> : <Avatar />}<p className="max-w-[86%] rounded-[18px] rounded-bl-[5px] bg-soft px-4 py-2.5 text-[15px] leading-relaxed">{f.t}</p></div> : <p key={i} className="balao ml-auto max-w-[82%] whitespace-pre-wrap break-words rounded-[18px] rounded-br-[5px] bg-(--acento) px-4 py-2.5 text-[15px] leading-relaxed text-(--sobre)">{f.t}</p>)}
          {pensa && <div className="flex items-end gap-2.5"><Avatar /><p className="rounded-[18px] rounded-bl-[5px] bg-soft px-4 py-3" aria-label="Escrevendo"><span className="pontos"><i /><i /><i /></span></p></div>}
          {s.fim && !pensa && <div className="balao ml-[42px] flex flex-wrap gap-2"><button type="button" className={B1} onClick={montar}><FileText className="size-4" />Abrir o meu currículo</button><button type="button" className={B2} onClick={() => poe(voltar(s))}><CornerUpLeft className="size-4" />Voltar uma resposta</button></div>}<div ref={fim} /></div></div>
        {!s.fim && <form className="border-t border-line px-4 pb-4 pt-3 sm:px-6" onSubmit={(e) => { e.preventDefault(); vai(t); }}><div className="mx-auto max-w-[720px]">
          <div className="mb-2.5 flex flex-wrap gap-2">{p.opcoes?.map((o) => <button key={o} type="button" className={B1} disabled={pensa} onClick={() => vai(o)}>{o}</button>)}{s.antes.length > 0 && <button type="button" className={B2} disabled={pensa} onClick={() => poe(voltar(s))}><CornerUpLeft className="size-4" />Voltar</button>}{p.pula && <button type="button" className={B2} disabled={pensa} onClick={() => vai("", true)}><SkipForward className="size-4" />Pular</button>}<button type="button" className={B2} disabled={pensa} onClick={() => vai("ajuda")}>Ver exemplo</button></div>
          <div className="flex items-end gap-2 rounded-[20px] border border-line bg-soft p-1.5 focus-within:border-(--acento)"><textarea ref={campo} autoFocus rows={p.longo ? 3 : 1} value={t} maxLength={1500} onChange={(e) => setT(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); vai(t); } }} aria-label="Sua resposta" placeholder={p.opcoes && !p.livre ? "Toque numa opção ou escreva" : "Escreva a sua resposta"} className="min-h-10 flex-1 resize-none bg-transparent px-3 py-2 text-[16px] leading-relaxed outline-none" /><button type="submit" disabled={pensa || !t.trim()} aria-label="Enviar" className="grid size-10 shrink-0 place-items-center rounded-[14px] bg-(--acento) text-(--sobre) disabled:opacity-40"><ArrowUp className="size-5" /></button></div></div></form>}
      </section>
      <aside className={`min-w-0 xl:sticky xl:top-20 xl:self-start ${folha ? "" : "max-xl:hidden"}`}><div className="rolagem overflow-hidden rounded-[26px] border border-line bg-white p-3 xl:max-h-[calc(100dvh-214px)] xl:overflow-y-auto">{temFolha ? <div className="overflow-hidden rounded-[14px] border border-line"><Mini c={s.cv} modelo="classico" cor="#203326" /></div> : <p className="px-6 py-24 text-center text-[14.5px] text-muted">A folha aparece aqui depois da primeira resposta.</p>}</div></aside>
    </div></>;
}
const Recomeca = ({ fazer }: { fazer: () => void }) => { const [c, setC] = useState(false); return <button type="button" className={`${B2} ${c ? "!border-bad !text-bad" : ""}`} onClick={() => { if (c) { fazer(); setC(false); } else { setC(true); setTimeout(() => setC(false), 3500); } }}><RotateCcw className="size-4" />{c ? "Tocar de novo para recomeçar" : "Recomeçar"}</button>; };

const SUGESTOES = ["primeiro", "foto", "paginas", "golpe", "ats", "dados"];
export function TirarDuvida() {
  const { g, pronto, muda } = useDados(), [t, setT] = useState(""), fim = useRef<HTMLDivElement>(null);
  useEffect(() => desce(fim.current), [g.duvidas.length, pronto]);
  if (!pronto) return <Espera />;
  const pergunta = (q: string) => { const x = q.trim().slice(0, 300); if (!x) return; const { achou, perto } = procurar(x); muda((s) => ({ ...s, duvidas: [...s.duvidas, { de: "eu" as const, t: x }, achou ? { de: "cr" as const, t: achou.r, id: achou.id } : { de: "cr" as const, t: perto.length ? "Não tenho uma resposta certa para isso. Talvez uma destas perguntas ajude, ou escreva de outro jeito." : "Não sei responder isso. Eu entendo de currículo, de vaga e deste site." }].slice(-120) })); setT(""); };
  const ultima = [...g.duvidas].reverse().find((d) => d.de === "eu"), sobra = ultima ? procurar(ultima.t).perto : [], sug = sobra.length ? sobra : RESPOSTAS.filter((r) => SUGESTOES.includes(r.id));
  return <><Titulo t="Tirar dúvida" sub="As respostas foram escritas por pessoas. Quando não sei, eu digo." acao={g.duvidas.length > 0 && <Apagar nome="Limpar" fazer={() => muda((s) => ({ ...s, duvidas: [] }))} />} />
    <section className="flex h-[calc(100dvh-200px)] min-h-[440px] flex-col overflow-hidden rounded-[26px] border border-line bg-white"><div className="rolagem flex-1 overflow-y-auto px-4 py-6 sm:px-6"><div className="mx-auto grid max-w-[760px] gap-3" role="log" aria-live="polite"><div className="flex items-end gap-2.5"><Avatar /><p className="max-w-[86%] rounded-[18px] rounded-bl-[5px] bg-soft px-4 py-2.5 text-[15px]">Pode perguntar sobre currículo, vaga, entrevista ou o site.</p></div>
      {g.duvidas.map((f, i) => { const v = f.id ? RESPOSTAS.find((r) => r.id === f.id)?.ver : undefined; return f.de === "cr" ? <div key={i} className="balao flex items-end gap-2.5"><Avatar /><div className="max-w-[86%] rounded-[18px] rounded-bl-[5px] bg-soft px-4 py-2.5 text-[15px] leading-relaxed">{f.t}{v && <> {v[1].startsWith("http") ? <a className="font-medium underline underline-offset-4" href={v[1]}>{v[0]}</a> : <Link className="font-medium underline underline-offset-4" href={v[1]}>{v[0]}</Link>}</>}</div></div> : <p key={i} className="balao ml-auto max-w-[82%] break-words rounded-[18px] rounded-br-[5px] bg-(--acento) px-4 py-2.5 text-[15px] text-(--sobre)">{f.t}</p>; })}<div ref={fim} /></div></div>
      <div className="border-t border-line px-4 pb-4 pt-3 sm:px-6"><div className="mx-auto max-w-[760px]"><div className="rolagem mb-2.5 flex gap-2 overflow-x-auto pb-1">{sug.map((r) => <button key={r.id} type="button" className={`${B2} shrink-0`} onClick={() => pergunta(r.p)}>{r.p}</button>)}</div><form className="flex items-center gap-2 rounded-[20px] border border-line bg-soft p-1.5 focus-within:border-(--acento)" onSubmit={(e) => { e.preventDefault(); pergunta(t); }}><input value={t} maxLength={300} onChange={(e) => setT(e.target.value)} aria-label="Sua pergunta" placeholder="Escreva a sua pergunta" className="h-10 min-w-0 flex-1 bg-transparent px-3 text-[16px] outline-none" /><button type="submit" disabled={!t.trim()} aria-label="Enviar" className="grid size-10 shrink-0 place-items-center rounded-[14px] bg-(--acento) text-(--sobre) disabled:opacity-40"><ArrowUp className="size-5" /></button></form></div></div></section></>;
}
