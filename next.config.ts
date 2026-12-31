import type { NextConfig } from "next";
const cabecalhos = [
  { key: "Content-Security-Policy", value: `default-src 'self'; img-src 'self' data: blob:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://sistemas.estevamsouza.com.br; connect-src 'self' https://sistemas.estevamsouza.com.br; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'` },
  { key: "Strict-Transport-Security", value: "max-age=31536000" }, { key: "X-Content-Type-Options", value: "nosniff" }, { key: "X-Frame-Options", value: "DENY" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }, { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
const config: NextConfig = { poweredByHeader: false,
  async headers() { return [{ source: "/(.*)", headers: cabecalhos }, { source: "/painel/:p*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]; },
  async redirects() { return ([["/chat", "/painel/conversa"], ["/login", "/painel"], ["/cadastro", "/painel"], ["/configuracao", "/materiais"], ["/creditos", "/projeto"], ["/privacidade", "/legal/privacidade"], ["/termos", "/legal/termos"]] as const).map(([source, destination]) => ({ source, destination, permanent: true })); } };
export default config;
