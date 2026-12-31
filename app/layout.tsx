import type { Metadata, Viewport } from "next";
import Abertura from "@/components/abertura";
import { SITE } from "@/lib/site";
import "./globals.css";
export const metadata: Metadata = { metadataBase: new URL(SITE.url), title: { default: "Chatbot do LTD: seu currículo em uma conversa", template: "%s | Chatbot do LTD" }, description: SITE.descricao, applicationName: SITE.nome, openGraph: { type: "website", locale: "pt_BR", siteName: SITE.nome, description: SITE.descricao }, twitter: { card: "summary_large_image" } };
export const viewport: Viewport = { themeColor: "#203326" };
export default function Raiz({ children }: { children: React.ReactNode }) { return <html lang="pt-BR" suppressHydrationWarning><body><Abertura />{children}</body></html>; }
