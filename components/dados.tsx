"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dia, id, validar, VAZIO_G, type Guardado } from "@/lib/guardado";
import type { Curriculo, Cv } from "@/lib/curriculo";
const CHAVE = "cr_dados";
type Ctx = { g: Guardado; pronto: boolean; muda: (f: (g: Guardado) => Guardado) => void; /** conta uma ação do dia */ fez: () => void; novoCv: (nome: string, dados: Cv, extra?: Partial<Curriculo>) => string; mudaCv: (id: string, v: Partial<Curriculo>) => void };
const C = createContext<Ctx | null>(null);
/** Guarda tudo no navegador. Outra aba aberta recebe a mudança, para uma não apagar o que a outra fez. */
export function Dados({ children }: { children: ReactNode }) {
  const [g, setG] = useState<Guardado>(VAZIO_G), [pronto, setPronto] = useState(false), [cheio, setCheio] = useState(false);
  useEffect(() => { const ler = () => { try { const x = localStorage.getItem(CHAVE); setG(x ? validar(JSON.parse(x)) : VAZIO_G); } catch { setG(VAZIO_G); } }; ler(); setPronto(true); const on = (e: StorageEvent) => (e.key === CHAVE || e.key === null) && ler(); addEventListener("storage", on); return () => removeEventListener("storage", on); }, []);
  useEffect(() => { if (!pronto) return; const n = JSON.stringify(g); try { if (g === VAZIO_G) return; if (localStorage.getItem(CHAVE) !== n) localStorage.setItem(CHAVE, n); setCheio(false); } catch { setCheio(true); } }, [g, pronto]);
  const muda = useCallback((f: (g: Guardado) => Guardado) => setG((x) => f(x)), []);
  const v = useMemo<Ctx>(() => ({ g, pronto, muda, fez: () => muda((x) => ({ ...x, dias: { ...x.dias, [dia()]: (x.dias[dia()] ?? 0) + 1 } })),
    novoCv: (nome, dados, extra) => { const k = id(); muda((x) => ({ ...x, curriculos: [{ id: k, nome, modelo: "classico", cor: "#1c1c1c", criado_em: dia(), ...extra, atualizado_em: dia(), dados }, ...x.curriculos].slice(0, 60) })); return k; },
    mudaCv: (k, n) => muda((x) => ({ ...x, curriculos: x.curriculos.map((c) => (c.id === k ? { ...c, ...n, atualizado_em: dia() } : c)) })) }), [g, pronto, muda]);
  return <C.Provider value={v}>{cheio && <p role="alert" className="fixed inset-x-3 top-3 z-50 rounded-2xl bg-warn-bg px-4 py-3 text-[14px] text-warn">O navegador não deixou guardar. Baixe o arquivo agora: a janela pode ser anônima ou estar sem espaço.</p>}{children}</C.Provider>;
}
export const useDados = () => useContext(C)!;
