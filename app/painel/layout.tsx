import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Dados } from "@/components/dados";
import { Shell } from "@/components/shell";
export const metadata: Metadata = { title: { default: "Painel", template: "%s | Chatbot do LTD" }, robots: { index: false, follow: false } };
export default async function PainelLayout({ children }: { children: React.ReactNode }) { const c = await cookies(); return <Dados><Shell tema={c.get("cr_tema")?.value === "escuro" ? "escuro" : "claro"} fixo={c.get("cr_menu")?.value === "fixo"}>{children}</Shell></Dados>; }
