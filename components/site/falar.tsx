"use client";
import type { ReactNode } from "react";
/** Abre o chat do atendimento, que chega para uma pessoa do laboratório. */
export function Falar({ children, className = "bt" }: { children: ReactNode; className?: string }) { return <button type="button" className={className} onClick={() => { const h = [...document.querySelectorAll("*")].find((e) => e.shadowRoot?.querySelector(".b")), b = h?.shadowRoot?.querySelector(".b"); ((b?.tagName === "BUTTON" ? b : b?.querySelector("button")) as HTMLElement | null)?.click(); }}>{children}</button>; }
