"use client";
import { ArrowLeft, ArrowRight, Check, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mini } from "@/components/mini";
import { EXEMPLO } from "@/lib/exemplo";
import { CORES, MODELOS } from "@/lib/curriculo";
const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** O primeiro passo da conversa já começa na página: o nome vai junto para o painel, pelo armazenamento do navegador. */
export function PrimeiroNome() {
  const r = useRouter(), [n, setN] = useState("");
  return <form className="campo-h" onSubmit={(e) => { e.preventDefault(); try { if (n.trim()) sessionStorage.setItem("cr_nome", n.trim().slice(0, 120)); } catch {} r.push("/painel/conversa"); }}><label className="contents"><span className="sr-only">Seu nome completo</span><input value={n} onChange={(e) => setN(e.target.value)} maxLength={120} placeholder="Qual é o seu nome?" autoComplete="name" /></label><button className="bt" type="submit">Começar</button></form>;
}
/** Cartela do alto: os passos que o robô dá com cada resposta. */
export function Passos() {
  const L = ["Lê a resposta", "Confere se faz sentido", "Coloca no lugar certo da folha", "Escolhe a próxima pergunta"], [i, setI] = useState(4);
  useEffect(() => { if (calmo()) return; setI(0); const t = setInterval(() => setI((x) => (x >= 6 ? 0 : x + 1)), 1100); return () => clearInterval(t); }, []);
  return <div className="cartela w-[min(300px,100%)]"><p className="flex items-center gap-2 border-b border-white/15 px-4 py-3 font-semibold">O que o robô faz</p><ul className="grid gap-3 px-4 py-4">{L.map((x, k) => <li key={x} className="flex items-center gap-2.5" style={{ opacity: k <= i ? 1 : 0.35, transition: "opacity .4s" }}>{k < i ? <Check className="size-4.5 shrink-0 rounded-full bg-[#70a32a] p-0.5" strokeWidth={3} /> : <LoaderCircle className={`size-4.5 shrink-0 ${k === i ? "animate-spin" : ""}`} />}{x}</li>)}</ul></div>;
}
type F = ["cr" | "eu", string];
/** Falas que aparecem uma a uma quando a peça entra na tela. */
export function Falas({ l, chave, ritmo = 1100 }: { l: F[]; chave?: string; ritmo?: number }) {
  const [n, setN] = useState(l.length), caixa = useRef<HTMLDivElement>(null);
  useEffect(() => { if (calmo()) return setN(l.length); let t: ReturnType<typeof setInterval>; setN(0); const o = new IntersectionObserver(([x]) => { if (!x.isIntersecting) return; o.disconnect(); setN(1); t = setInterval(() => setN((k) => { if (k >= l.length) clearInterval(t); return Math.min(l.length, k + 1); }), ritmo); }, { threshold: 0.3 }); o.observe(caixa.current!); return () => { o.disconnect(); clearInterval(t); }; }, [chave, l, ritmo]);
  return <div ref={caixa} className="grid gap-2.5">{l.map(([de, t], k) => <p key={`${chave}${k}`} className={`fala fala-${de} ${k < n ? "entra" : ""}`} style={{ visibility: k < n ? undefined : "hidden" }}>{t}</p>)}</div>;
}
const ABAS: { nome: string; texto: string; l: F[] }[] = [
  { nome: "Uma pergunta por vez", texto: "Nada de formulário com quarenta campos. O robô pergunta, você responde do seu jeito, e ele segue conforme a resposta.", l: [["cr", "Prazer, Marina. Que vaga ou cargo você procura?"], ["eu", "auxiliar administrativo"], ["cr", "Qual é o seu melhor e-mail?"], ["eu", "marina@exemplo.com"]] },
  { nome: "Ajuda na hora da dúvida", texto: "Escreva ajuda, ou termine com um ponto de interrogação. Cada pergunta tem um exemplo escrito por gente.", l: [["cr", "Agora o seu objetivo. O que você procura e o que já sabe fazer?"], ["eu", "como assim?"], ["cr", "Diga a área, o que você já fez e o que quer aprender. Por exemplo: já ajudei no caixa da mercearia da família."]] },
  { nome: "Errou? Volte", texto: "Voltar desfaz a última resposta, quantas vezes precisar. E tudo pode ser mudado depois, no editor.", l: [["cr", "E o telefone, com DDD?"], ["eu", "99999"], ["cr", "Faltou ou sobrou número. Escreva o DDD e o telefone."], ["eu", "48 90000 0000"], ["cr", "Em que cidade e bairro você mora?"]] },
  { nome: "Primeira vaga também conta", texto: "Projeto da escola, bico e trabalho voluntário entram como experiência. O robô pergunta por eles.", l: [["cr", "Você já trabalhou? Valem estágio, ajuda no negócio da família e trabalho voluntário."], ["eu", "sim"], ["cr", "Onde foi?"], ["eu", "mercearia do meu tio"], ["cr", "Qual era o seu cargo lá?"]] },
  { nome: "Parou no meio? Continue", texto: "A conversa fica guardada neste navegador. Feche a página e volte outro dia, na mesma pergunta.", l: [["cr", "Quer incluir outro trabalho?"], ["eu", "não"], ["cr", "Tem curso livre ou certificado? Curso online também conta."]] },
];
export function Abas() {
  const [i, setI] = useState(0), [para, setPara] = useState(false), a = ABAS[i];
  useEffect(() => { if (para || calmo()) return; const t = setTimeout(() => setI((i + 1) % ABAS.length), 7000); return () => clearTimeout(t); }, [i, para]);
  return <div className="grid items-center gap-10 lg:grid-cols-[1fr_340px_1fr]" onPointerEnter={() => setPara(true)} onPointerLeave={() => setPara(false)}>
    <div role="tablist" aria-label="O que a conversa tem" aria-orientation="vertical" className="border-b border-white/15">{ABAS.map((x, k) => <button key={x.nome} type="button" role="tab" id={`aba-${k}`} aria-controls="aba-tela" aria-selected={k === i} className="aba" onClick={() => { setI(k); setPara(true); }}>{x.nome}</button>)}</div>
    <div className="fone" id="aba-tela" role="tabpanel" aria-labelledby={`aba-${i}`}><Falas key={i} chave={a.nome} l={a.l} ritmo={900} /></div>
    <p className="text-[20px] leading-snug text-white/85 max-lg:text-center" key={a.nome}>{a.texto}</p></div>;
}
/** Os modelos lado a lado, com a cor escolhida pela pessoa. */
export function Vitrine() {
  const [cor, setCor] = useState(CORES[1]), rolo = useRef<HTMLDivElement>(null), anda = (n: number) => rolo.current?.scrollBy({ left: n * 340, behavior: calmo() ? "auto" : "smooth" });
  return <div><div ref={rolo} className="rolo" tabIndex={0} aria-label="Modelos de currículo">{MODELOS.map((m) => <figure key={m.id} className="w-[min(320px,78vw)]"><div className="folha-sombra"><Mini c={EXEMPLO} modelo={m.id} cor={cor} corte /></div><figcaption className="mt-5"><b className="text-[19px] font-semibold">{m.nome}</b><span className="mt-1 block text-[15.5px] text-muted">{m.para}</span></figcaption></figure>)}</div>
    <div className="dentro mt-6 flex flex-wrap items-center justify-between gap-5"><div className="flex flex-wrap gap-2.5" role="group" aria-label="Cor dos modelos">{CORES.map((k) => <button key={k} type="button" aria-label={`Cor ${k}`} aria-pressed={k === cor} onClick={() => setCor(k)} className="grid size-9 place-items-center rounded-full text-white" style={{ background: k }}>{k === cor && <Check className="size-4" />}</button>)}</div><div className="flex gap-2">{([[-1, "Anterior", ArrowLeft], [1, "Próximo", ArrowRight]] as const).map(([n, t, I]) => <button key={t} type="button" aria-label={t} onClick={() => anda(n)} className="grid size-12 place-items-center rounded-full bg-[var(--creme)] hover:bg-[var(--lima)]"><I className="size-5" /></button>)}</div></div></div>;
}
export function Folhinha({ modelo = "moderno", cor = "#203326", corte = true }: { modelo?: string; cor?: string; corte?: boolean }) { return <div className="folha-sombra"><Mini c={EXEMPLO} modelo={modelo} cor={cor} corte={corte} /></div>; }
