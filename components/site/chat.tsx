"use client";
import { useEffect } from "react";

// Chat de atendimento. O botão e a janela vêm do Portal de Sistemas (portal-sistemas/chat); cada página diz o seu canal.
const SCRIPT = "https://sistemas.estevamsouza.com.br/chat/chatbotltd.js";
type Central = { mostrar: () => void; esconder: () => void };
const central = () => (window as unknown as { chatSistema?: Central }).chatSistema;

export default function ChatSistema() {
  useEffect(() => {
    const pronto = () => central()?.mostrar();
    if (central()) pronto();
    else {
      window.addEventListener("chat:pronto", pronto, { once: true });
      if (!document.querySelector(`script[src="${SCRIPT}"]`)) document.body.append(Object.assign(document.createElement("script"), { src: SCRIPT, async: true }));
    }
    return () => { window.removeEventListener("chat:pronto", pronto); central()?.esconder(); };
  }, []);
  return null;
}
