"use client";
import { useRouter } from "next/navigation";
/** Os mesmos cookies do menu. A página inteira recarrega para o servidor desenhar no tema novo. */
export function Preferencias({ tema, fixo }: { tema: "claro" | "escuro"; fixo: boolean }) {
  const r = useRouter(), poe = (n: string, v: string) => { document.cookie = `${n}=${v}; path=/; max-age=31536000; samesite=lax`; r.refresh(); location.reload(); };
  const L = ({ t, op, v, k }: { t: string; op: [string, string][]; v: string; k: string }) => <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-2 py-4 last:border-0"><span className="text-[14.5px]">{t}</span><div role="group" aria-label={t} className="flex rounded-full border border-line p-1">{op.map(([a, n]) => <button key={a} type="button" aria-pressed={v === a} onClick={() => v !== a && poe(k, a)} className="rounded-full px-4 py-2 text-[13px] font-medium text-muted aria-[pressed=true]:bg-(--acento) aria-[pressed=true]:text-(--sobre)">{n}</button>)}</div></div>;
  return <div className="-my-2"><L t="Cores do painel" k="cr_tema" v={tema} op={[["escuro", "Escuro"], ["claro", "Claro"]]} /><L t="Menu lateral" k="cr_menu" v={fixo ? "fixo" : "solto"} op={[["solto", "Abre com o mouse"], ["fixo", "Sempre aberto"]]} /></div>;
}
