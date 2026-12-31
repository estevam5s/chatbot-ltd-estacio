/** Todas as telas do painel. O menu e a busca (⌘K) leem daqui. */
export type Tela = { href: string; nome: string; icone: string; texto: string; palavras?: string };
export type Grupo = { grupo: string; telas: Tela[] };
export const GRUPOS: Grupo[] = [
  { grupo: "Começo", telas: [
    { href: "/painel", nome: "Visão geral", icone: "painel", texto: "Onde você parou e o que falta." },
    { href: "/painel/conversa", nome: "Conversa", icone: "conversa", texto: "O robô pergunta e a folha se monta ao lado.", palavras: "chat robo entrevista comecar" },
    { href: "/painel/duvidas", nome: "Tirar dúvida", icone: "duvida", texto: "Pergunte sobre currículo, vaga e o site.", palavras: "ajuda perguntas faq" } ] },
  { grupo: "Currículo", telas: [
    { href: "/painel/curriculos", nome: "Meus currículos", icone: "folha", texto: "Todas as versões, para abrir, copiar e baixar.", palavras: "pdf word editar baixar" },
    { href: "/painel/modelos", nome: "Modelos", icone: "modelos", texto: "Oito modelos com o seu conteúdo.", palavras: "aparencia cor layout" },
    { href: "/painel/conferencia", nome: "Conferência", icone: "conferir", texto: "Catorze regras e o que falta em cada currículo.", palavras: "nota revisar pontos" },
    { href: "/painel/importar", nome: "Colar um pronto", icone: "colar", texto: "Transforme o texto do seu currículo em blocos.", palavras: "importar texto copiar" } ] },
  { grupo: "Vagas", telas: [
    { href: "/painel/candidaturas", nome: "Candidaturas", icone: "quadro", texto: "Quadro com cada vaga, do interesse à resposta.", palavras: "vaga kanban empresa acompanhar" },
    { href: "/painel/comparar", nome: "Comparar com a vaga", icone: "comparar", texto: "O que o anúncio pede e a folha não diz.", palavras: "ats termos anuncio" },
    { href: "/painel/carta", nome: "Carta", icone: "carta", texto: "Rascunho de apresentação com os seus dados.", palavras: "email apresentacao mensagem" },
    { href: "/painel/treino", nome: "Treino de entrevista", icone: "treino", texto: "Perguntas sorteadas, relógio e anotação.", palavras: "entrevista perguntas tempo" } ] },
  { grupo: "Aprender", telas: [
    { href: "/painel/leituras", nome: "Leituras", icone: "livro", texto: "O guia do currículo, com o que você já leu.", palavras: "guia artigo" },
    { href: "/painel/noticias", nome: "Notícias", icone: "jornal", texto: "Educação, trabalho e tecnologia.", palavras: "agencia brasil" },
    { href: "/painel/materiais", nome: "Materiais", icone: "pasta", texto: "As pastas de apoio do laboratório.", palavras: "drive arquivos" } ] },
  { grupo: "Conta", telas: [
    { href: "/painel/progresso", nome: "Progresso", icone: "colunas", texto: "Seu ritmo, as vagas e os treinos em números.", palavras: "analytics numeros grafico" },
    { href: "/painel/ajustes", nome: "Ajustes", icone: "engrenagem", texto: "Cores, menu, cópia de segurança e apagar tudo.", palavras: "tema escuro backup apagar" } ] },
];
export const TELAS = GRUPOS.flatMap((g) => g.telas);
