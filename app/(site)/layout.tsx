import Chat from "@/components/site/chat";
import { Efeitos } from "@/components/site/efeitos";
import { Rodape } from "@/components/site/pecas";
import { Topo } from "@/components/site/topo";
export default function SiteLayout({ children }: { children: React.ReactNode }) { return <div className="site"><a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">Pular para o conteúdo</a><Topo /><main id="conteudo">{children}</main><Rodape /><Efeitos /><Chat /></div>; }
