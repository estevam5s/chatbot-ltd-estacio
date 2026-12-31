'use client';
import { useLayoutEffect, useRef, useState } from 'react';
import { CSS_CV, Folha } from '@/components/folha';
import { nomeModelo, type Cv } from '@/lib/curriculo';
/** Folha em escala: ocupa a largura do lugar onde está. `corte` mostra só o alto da página. */
export function Mini({ c, modelo, cor, corte, aoMedir, refFolha }: { c: Cv; modelo: string; cor: string; corte?: boolean; aoMedir?: (paginas: number) => void; refFolha?: React.RefObject<HTMLDivElement | null> }) {
  const caixa = useRef<HTMLDivElement>(null), meu = useRef<HTMLDivElement>(null), dentro = refFolha ?? meu, [e, setE] = useState(0), [alto, setAlto] = useState(1123);
  useLayoutEffect(() => {
    const f = () => { const l = caixa.current?.clientWidth ?? 0, a = dentro.current?.firstElementChild ? (dentro.current.firstElementChild as HTMLElement).offsetHeight : 1123; setE(l / 793.7); setAlto(a); aoMedir?.(Math.max(1, Math.ceil((a - 8) / 1122.5))); };
    f(); const o = new ResizeObserver(f); if (caixa.current) o.observe(caixa.current); if (dentro.current) o.observe(dentro.current); return () => o.disconnect();
  }, [aoMedir, dentro]);
  return <div ref={caixa} role={corte ? "img" : undefined} aria-label={corte ? `Folha no modelo ${nomeModelo(modelo)}` : undefined} className="relative overflow-hidden bg-white" style={{ height: corte ? undefined : alto * e, aspectRatio: corte ? '210/297' : undefined }}><style>{CSS_CV}</style><div ref={dentro} style={{ width: '210mm', transform: `scale(${e})`, transformOrigin: '0 0', visibility: e ? undefined : 'hidden' }}><Folha c={c} modelo={modelo} cor={cor} /></div>{!corte && Array.from({ length: Math.ceil((alto - 8) / 1122.5) - 1 }, (_, i) => <span key={i} aria-hidden className="absolute inset-x-0 border-t border-dashed border-sky-500/60" style={{ top: (i + 1) * 1122.5 * e }} />)}</div>;
}
