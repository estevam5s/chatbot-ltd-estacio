/** Marca: a folha do currículo com a ponta de um balão de conversa. As linhas se alternam como pergunta e resposta. Arquivos em docs/marca. */
export const FOLHA = "M64 20H144V64A28 28 0 0 0 172 92H216V176A28 28 0 0 1 188 204H112L56 244V204A20 20 0 0 1 36 184V48A28 28 0 0 1 64 20Z";
export const LINHAS = "M80 112A12 12 0 0 0 80 136H128A12 12 0 0 0 128 112ZM124 152A12 12 0 0 0 124 176H172A12 12 0 0 0 172 152Z";
export const DOBRA = "M164 20L216 72H176A12 12 0 0 1 164 60Z";
export function Simbolo({ className, cor = "currentColor", dobra = "#d1f470" }: { className?: string; cor?: string; dobra?: string }) { return <svg viewBox="0 0 256 256" className={className} aria-hidden><path fill={cor} fillRule="evenodd" d={FOLHA + LINHAS} /><path fill={dobra} d={DOBRA} /></svg>; }
export function Marca({ clara }: { clara?: boolean }) { return <span className="marca"><Simbolo cor={clara ? "#fff" : "#203326"} dobra={clara ? "#d1f470" : "#70a32a"} /><span>chatbot<b>LTD</b></span></span>; }
