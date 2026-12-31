"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CornerDownLeft, Search } from "lucide-react";
import { TELAS } from "@/lib/telas";
import { Icone } from "./icone";
const limpa = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
/** Procurar tela (⌘K). */
export function Ir({ aberto, fechar }: { aberto: boolean; fechar: () => void }) {
  const dlg = useRef<HTMLDialogElement>(null), r = useRouter(), [q, setQ] = useState(""), [i, setI] = useState(0);
  useEffect(() => { const d = dlg.current!; if (aberto && !d.open) { setQ(""); setI(0); d.showModal(); } if (!aberto && d.open) d.close(); }, [aberto]);
  const l = useMemo(() => {
    const n = limpa(q.trim()).split(/\s+/).filter(Boolean);
    return TELAS.filter((t) => { const x = limpa(`${t.nome} ${t.texto} ${t.palavras ?? ""}`); return n.every((p) => x.includes(p)); });
  }, [q]);
  const vai = (h?: string) => { if (h) { fechar(); r.push(h); } };
  return (
    <dialog ref={dlg} onClose={fechar} onClick={(e) => e.target === dlg.current && fechar()} aria-label="Procurar uma tela" className="paleta ir m-auto mt-[12vh] w-[min(620px,calc(100vw-24px))] overflow-hidden rounded-[26px] border border-line bg-white p-0">
      <label className="flex items-center gap-3 border-b border-line px-5"><Search className="size-5 text-muted" aria-hidden /><span className="sr-only">Procurar</span><input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setI((i + 1) % Math.max(1, l.length)); } if (e.key === "ArrowUp") { e.preventDefault(); setI((i - 1 + l.length) % Math.max(1, l.length)); } if (e.key === "Enter") { e.preventDefault(); vai(l[i]?.href); } }} placeholder="Tela ou assunto: carta, vaga, PDF" className="h-16 w-full bg-transparent text-[16px] outline-none" /></label>
      <ul className="rolagem max-h-[52vh] overflow-y-auto p-2">{l.map((t, k) => <li key={t.href}><button type="button" onClick={() => vai(t.href)} onPointerMove={() => setI(k)} aria-current={k === i || undefined} className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left ${k === i ? "bg-soft" : ""}`}><span className={`grid size-9 shrink-0 place-items-center rounded-xl ${k === i ? "bg-(--acento) text-(--sobre)" : "bg-soft"}`}><Icone nome={t.icone} className="size-[17px]" /></span><span className="min-w-0 flex-1"><b className="block text-[14px] font-semibold">{t.nome}</b><span className="block truncate text-[12.5px] text-muted">{t.texto}</span></span>{k === i && <CornerDownLeft className="size-4 text-muted" />}</button></li>)}{!l.length && <li className="px-4 py-8 text-center text-[14px] text-muted">Nenhuma tela com esse nome.</li>}</ul>
    </dialog>
  );
}
