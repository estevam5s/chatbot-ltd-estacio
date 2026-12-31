import { type Bloco, type Cv } from './curriculo';
import { semAcento } from './analise';
/** O robô é um roteiro, não um modelo de linguagem: cada pergunta sabe onde guardar a resposta e qual é a próxima. Por isso ele não inventa nada. */
export type Fala = { de: 'cr' | 'eu'; t: string };
export type Conversa = { v: 1; passo: string; cv: Cv; falas: Fala[]; antes: string[]; fim: boolean };
type Passo = {
  parte: string; p: (c: Cv) => string; ajuda: string; opcoes?: string[]; livre?: boolean; pula?: boolean; longo?: boolean;
  confere?: (t: string) => string | null; guarda?: (c: Cv, t: string) => void; vai: string | ((t: string, c: Cv) => string);
};
export const CV_NOVO = (): Cv => ({ nome: '', cargo: '', contatos: [], resumo: '', experiencias: [], formacao: [], extras: [] });
export const PARTES_CONVERSA = ['Dados', 'Objetivo', 'Formação', 'Experiência', 'Cursos', 'Competências', 'Idiomas'];
const limpa = (t: string) => semAcento(t).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const SIM = /^(s|si|sim|claro|quero|isso|ok|pode|podemos|vamos|bora|aham|uhum|com certeza|tenho|ja|mais|outra?|positivo|yes)\b/, NAO = /^(n|na|nao|nunca|nenhuma?|negativo|nada|ainda nao|agora nao|so isso|pronto|acabou|chega|e so|no)\b/;
export const ehSim = (t: string) => SIM.test(limpa(t)) && !NAO.test(limpa(t));
export const ehNao = (t: string) => NAO.test(limpa(t));
/** Nas perguntas de texto livre, só uma negativa curta encerra: "Não" para, "Não faltei nenhum dia" é resposta. */
const encerra = (t: string) => ehNao(t) && limpa(t).split(' ').length <= 3;
const primeiro = (c: Cv) => c.nome.split(/\s+/)[0] || '';
const maius = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
/** "ANA PAULA DE SOUZA" e "ana paula de souza" viram "Ana Paula de Souza". Nome já misto fica como foi escrito. */
export const nomeBonito = (t: string) => (t !== t.toUpperCase() && t !== t.toLowerCase() ? t : t.toLowerCase().split(/\s+/).map((p) => (/^(d[aeo]s?|e)$/.test(p) ? p : p.replace(/(^|['-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()))).join(' ')).trim();
const contato = (rotulo: string) => (c: Cv, t: string) => { c.contatos = [...c.contatos.filter((x) => x.rotulo !== rotulo), { rotulo, valor: t }]; };
const extra = (c: Cv, titulo: string, item: string, junta = false) => { const x = c.extras.find((e) => e.titulo === titulo); if (!x) c.extras.push({ titulo, itens: [item] }); else if (junta) x.itens[x.itens.length - 1] += item; else x.itens.push(item); };
const ult = (l: Bloco[]) => l[l.length - 1];
const bloco = (titulo: string): Bloco => ({ titulo, lugar: '', periodo: '', itens: [] });
export function telefone(t: string) { let d = t.replace(/\D/g, ''); if (d.length > 11 && d.startsWith('55')) d = d.slice(2); return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : null; }
const perfil = (t: string) => t.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, '');

export const PASSOS: Record<string, Passo> = {
  nome: { parte: 'Dados', p: () => 'Para começar: qual é o seu nome completo?', ajuda: 'Escreva como quer que apareça no alto da folha. Pode ser o nome social.', confere: (t) => (/\p{L}{2,}/u.test(t) && !/\d/.test(t) ? null : 'Preciso de um nome com letras. Como você quer que apareça no currículo?'), guarda: (c, t) => { c.nome = nomeBonito(t); }, vai: 'cargo' },
  cargo: { parte: 'Dados', p: (c) => `Prazer, ${primeiro(c)}. Que vaga ou cargo você procura?`, ajuda: 'O cargo fica logo abaixo do nome e ajuda quem lê a entender o pedido. Exemplo: Auxiliar administrativo, Estágio em enfermagem.', pula: true, guarda: (c, t) => { c.cargo = maius(t); }, vai: 'email' },
  email: { parte: 'Dados', p: () => 'Qual é o seu melhor e-mail?', ajuda: 'É por ele que a empresa responde. Prefira um endereço com o seu nome.', confere: (t) => (/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(t) ? null : 'Esse e-mail parece incompleto. Ele precisa ter arroba e final, como nome@exemplo.com.'), pula: true, guarda: (c, t) => contato('E-mail')(c, t.toLowerCase()), vai: 'telefone' },
  telefone: { parte: 'Dados', p: () => 'E o telefone, com DDD?', ajuda: 'Pode digitar só os números. Eu arrumo os parênteses e o traço.', confere: (t) => (telefone(t) ? null : 'Faltou ou sobrou número. Escreva o DDD e o telefone, como 48 99999 0000.'), pula: true, guarda: (c, t) => contato('Telefone')(c, telefone(t)!), vai: 'cidade' },
  cidade: { parte: 'Dados', p: () => 'Em que cidade e bairro você mora?', ajuda: 'Basta cidade e bairro. Rua, número, CPF, idade e estado civil não precisam entrar num currículo.', pula: true, guarda: (c, t) => contato('Cidade')(c, maius(t)), vai: 'linkedin' },
  linkedin: { parte: 'Dados', p: () => 'Tem LinkedIn, portfólio ou GitHub? Cole o endereço aqui.', ajuda: 'Não é obrigatório. Se não tiver, toque em Pular.', opcoes: ['Não tenho'], livre: true, pula: true, confere: (t) => (ehNao(t) || /[\w-]+\.[a-z]{2,}/i.test(t) ? null : 'Isso não parece um endereço. Ele costuma ser assim: linkedin.com/in/seu-nome. Se não tiver, toque em Não tenho.'), guarda: (c, t) => { if (!ehNao(t)) contato(/linkedin/i.test(t) ? 'LinkedIn' : /github/i.test(t) ? 'GitHub' : 'Site')(c, perfil(t)); }, vai: 'objetivo' },
  objetivo: { parte: 'Objetivo', p: () => 'Agora o seu objetivo. Em duas ou três frases: o que você procura e o que já sabe fazer?', ajuda: 'Diga a área, o que você já fez e o que quer aprender. Exemplo: "Procuro a primeira vaga em atendimento. Já ajudei no caixa da mercearia da família e gosto de falar com gente."', longo: true, pula: true, guarda: (c, t) => { c.resumo = maius(t); }, vai: 'temFormacao' },
  temFormacao: { parte: 'Formação', p: () => 'Vamos à formação. Você estuda ou já estudou? Escola, curso técnico e faculdade contam.', ajuda: 'Se parou no meio, também vale: você conta a situação daqui a pouco.', opcoes: ['Sim', 'Não'], vai: (t) => (ehSim(t) ? 'curso' : 'temExperiencia') },
  curso: { parte: 'Formação', p: (c) => (c.formacao.length ? 'Qual é o outro curso?' : 'Qual é o curso?'), ajuda: 'Exemplo: Ensino médio, Técnico em enfermagem, Análise e Desenvolvimento de Sistemas.', guarda: (c, t) => { c.formacao.push(bloco(maius(t))); }, vai: 'instituicao' },
  instituicao: { parte: 'Formação', p: () => 'Em qual escola ou instituição?', ajuda: 'O nome da escola, do instituto ou da faculdade.', pula: true, guarda: (c, t) => { ult(c.formacao).lugar = maius(t); }, vai: 'situacao' },
  situacao: { parte: 'Formação', p: () => 'Como está esse curso hoje?', ajuda: 'Toque em uma das opções.', opcoes: ['Concluído', 'Em andamento', 'Parado'], guarda: (c, t) => { ult(c.formacao).periodo = t === 'Parado' ? 'Não concluído' : t; }, vai: (t) => (t === 'Concluído' ? 'anoFim' : t === 'Em andamento' ? 'fase' : 'outraFormacao') },
  anoFim: { parte: 'Formação', p: () => 'Em que ano terminou?', ajuda: 'Só o ano, com quatro números.', confere: (t) => (/\b(19|20)\d\d\b/.test(t) ? null : 'Escreva o ano com quatro números, como 2024.'), pula: true, guarda: (c, t) => { ult(c.formacao).periodo = `Concluído em ${/\b(19|20)\d\d\b/.exec(t)![0]}`; }, vai: 'outraFormacao' },
  fase: { parte: 'Formação', p: () => 'Em que fase você está e quantas o curso tem ao todo?', ajuda: 'Exemplo: 3 de 8. Também pode escrever a previsão: termina em 2028.', pula: true, guarda: (c, t) => { const m = /^\D*(\d{1,2})\D+(\d{1,2})\D*$/.exec(t); ult(c.formacao).periodo = m ? `Em andamento, fase ${m[1]} de ${m[2]}` : `Em andamento, ${t}`; }, vai: 'outraFormacao' },
  outraFormacao: { parte: 'Formação', p: () => 'Quer incluir outra formação?', ajuda: 'Comece pela mais recente. Duas ou três bastam.', opcoes: ['Sim', 'Não'], vai: (t) => (ehSim(t) ? 'curso' : 'temExperiencia') },
  temExperiencia: { parte: 'Experiência', p: () => 'Você já trabalhou? Valem estágio, trabalho sem carteira, ajuda no negócio da família, projeto da escola e trabalho voluntário.', ajuda: 'Quem busca a primeira vaga pode contar um projeto ou uma tarefa de responsabilidade. Isso é experiência.', opcoes: ['Sim', 'Não'], vai: (t) => (ehSim(t) ? 'empresa' : 'temCurso') },
  empresa: { parte: 'Experiência', p: (c) => (c.experiencias.length ? 'Onde foi o outro trabalho?' : 'Onde foi? Comece pelo trabalho mais recente.'), ajuda: 'O nome da empresa, da escola ou do projeto. Se foi por conta própria, escreva Autônomo.', guarda: (c, t) => { c.experiencias.push({ ...bloco(''), lugar: maius(t) }); }, vai: 'funcao' },
  funcao: { parte: 'Experiência', p: () => 'Qual era ou é o seu cargo lá?', ajuda: 'Se não tinha nome, diga o papel: Ajudante de cozinha, Monitor de informática.', guarda: (c, t) => { ult(c.experiencias).titulo = maius(t); }, vai: 'duracao' },
  duracao: { parte: 'Experiência', p: () => 'De quando até quando?', ajuda: 'Exemplo: Mar 2023 - Atual. Se não lembrar o mês, escreva só os anos.', confere: (t) => (/\d/.test(t) ? null : 'Coloque ao menos o ano, como 2023 - 2024 ou 2025 - Atual.'), pula: true, guarda: (c, t) => { ult(c.experiencias).periodo = maius(t).replace(/\s+(at[eé]|a)\s+/i, ' - '); }, vai: 'tarefa' },
  tarefa: { parte: 'Experiência', p: () => 'Conte uma coisa que você fazia lá. Comece pela ação.', ajuda: 'Exemplo: Atendi cerca de 40 clientes por dia no balcão. Se tiver um número verdadeiro, use.', longo: true, pula: true, guarda: (c, t) => { ult(c.experiencias).itens.push(maius(t)); }, vai: 'outraTarefa' },
  outraTarefa: { parte: 'Experiência', p: () => 'Boa. Fez mais alguma coisa que vale contar? Escreva, ou toque em Só isso.', ajuda: 'Três tópicos por trabalho é um bom tamanho. O que mais as pessoas pediam para você?', opcoes: ['Só isso'], livre: true, longo: true, guarda: (c, t) => { if (!encerra(t)) ult(c.experiencias).itens.push(maius(t)); }, vai: (t, c) => (encerra(t) || ult(c.experiencias).itens.length >= 6 ? 'outraExperiencia' : 'outraTarefa') },
  outraExperiencia: { parte: 'Experiência', p: () => 'Quer incluir outro trabalho?', ajuda: 'Os três mais recentes costumam bastar.', opcoes: ['Sim', 'Não'], vai: (t) => (ehSim(t) ? 'empresa' : 'temCurso') },
  temCurso: { parte: 'Cursos', p: () => 'Tem curso livre ou certificado? Curso online também conta.', ajuda: 'Só inclua o que você consegue mostrar ou explicar numa entrevista.', opcoes: ['Sim', 'Não'], vai: (t) => (ehSim(t) ? 'certificado' : 'competencias') },
  certificado: { parte: 'Cursos', p: () => 'Qual é o nome do curso ou certificado?', ajuda: 'Exemplo: Excel básico, NR 10, Inglês para viagem.', guarda: (c, t) => extra(c, 'Cursos e certificados', maius(t)), vai: 'emissora' },
  emissora: { parte: 'Cursos', p: () => 'Quem deu o curso, e em que ano?', ajuda: 'Exemplo: Senac, 2025.', pula: true, guarda: (c, t) => extra(c, 'Cursos e certificados', `, ${t}`, true), vai: 'outroCurso' },
  outroCurso: { parte: 'Cursos', p: () => 'Quer incluir outro certificado?', ajuda: 'Ponha os que ajudam na vaga que você procura.', opcoes: ['Sim', 'Não'], vai: (t) => (ehSim(t) ? 'certificado' : 'competencias') },
  competencias: { parte: 'Competências', p: () => 'O que você sabe fazer? Escreva separado por vírgula.', ajuda: 'Programas, máquinas, tarefas. Exemplo: Excel, atendimento, controle de estoque, CNH B. Seis já é um bom número.', longo: true, pula: true, guarda: (c, t) => { const l = t.split(/[,;\n]+/).map((x) => maius(x.trim().replace(/\.$/, ''))).filter(Boolean); if (l.length) c.extras.unshift({ titulo: 'Competências', itens: [...new Set(l)].slice(0, 30) }); }, vai: 'temIdioma' },
  temIdioma: { parte: 'Idiomas', p: () => 'Última parte. Fala outro idioma, além do português?', ajuda: 'Vale o básico. Libras também entra aqui.', opcoes: ['Sim', 'Não'], vai: (t) => (ehSim(t) ? 'idioma' : 'fim') },
  idioma: { parte: 'Idiomas', p: () => 'Qual idioma?', ajuda: 'Um de cada vez. Depois eu pergunto se tem outro.', guarda: (c, t) => extra(c, 'Idiomas', maius(t)), vai: 'nivel' },
  nivel: { parte: 'Idiomas', p: () => 'E o seu nível nele?', ajuda: 'Básico: entende frases simples. Intermediário: conversa com pausas. Avançado: trabalha no idioma. Fluente: fala sem esforço.', opcoes: ['Básico', 'Intermediário', 'Avançado', 'Fluente'], guarda: (c, t) => extra(c, 'Idiomas', `, ${t.toLowerCase()}`, true), vai: 'outroIdioma' },
  outroIdioma: { parte: 'Idiomas', p: () => 'Fala mais algum?', ajuda: 'Se não, terminamos.', opcoes: ['Sim', 'Não'], vai: (t) => (ehSim(t) ? 'idioma' : 'fim') },
};
export const TOTAL_PERGUNTAS = Object.keys(PASSOS).length;
const FIM = (c: Cv) => `Pronto, ${primeiro(c)}. Seu currículo está montado. Agora escolha o modelo, confira os pontos que faltam e baixe em PDF ou Word.`;
export const comecar = (oi = 'Olá'): Conversa => { const cv = CV_NOVO(); return { v: 1, passo: 'nome', cv, antes: [], fim: false, falas: [{ de: 'cr', t: `${oi}. Eu sou o CR, o robô de currículos do LTD. Vou fazer uma pergunta por vez. Se errar, toque em Voltar; se não quiser responder, em Pular.` }, { de: 'cr', t: PASSOS.nome.p(cv) }] }; };
/** Encaixa a resposta numa das opções: "concluido", "ja terminei" ou "2" valem. */
function opcao(p: Passo, t: string): string | null {
  const o = p.opcoes!, l = limpa(t), n = Number(l); if (Number.isInteger(n) && n >= 1 && n <= o.length && !p.livre) return o[n - 1];
  const igual = o.find((x) => limpa(x) === l || (l.length > 3 && limpa(x).startsWith(l)) || (!p.livre && l.startsWith(limpa(x)))); if (igual) return igual;
  if (o[0] === 'Sim' && o.length === 2) return ehNao(t) ? 'Não' : ehSim(t) ? 'Sim' : null;
  if (o[0] === 'Concluído') return /termin|conclu|formad|complet|acab/.test(l) ? 'Concluído' : /andamento|curs|fazendo|estud|ainda/.test(l) ? 'Em andamento' : /par|tranc|desist|incomplet/.test(l) ? 'Parado' : null;
  return null;
}
export function voltar(s: Conversa): Conversa { const a = s.antes[s.antes.length - 1]; if (!a) return s; const { passo, cv, n } = JSON.parse(a); return { ...s, passo, cv, fim: false, falas: s.falas.slice(0, n), antes: s.antes.slice(0, -1) }; }
export function responder(s: Conversa, bruto: string, pular = false): Conversa {
  if (s.fim) return s;
  const p = PASSOS[s.passo], l = limpa(bruto), texto = bruto.trim().slice(0, 1500), diz = (t: string): Conversa => ({ ...s, falas: [...s.falas, { de: 'eu', t: texto }, { de: 'cr', t }] });
  if (/^(voltar|volta|corrigir)$/.test(l) && !pular) return voltar(s);
  pular ||= /^(pular|pula|passar|nao sei|nao quero responder|prefiro nao)$/.test(l);
  if (pular && !p.pula) return p.opcoes?.includes('Não') ? responder(s, 'Não') : { ...s, falas: [...s.falas, { de: 'eu', t: 'Pular' }, { de: 'cr', t: `Essa eu preciso saber para continuar. ${p.p(s.cv)}` }] };
  if (!pular && !texto) return s;
  if (!pular && (/^(ajuda|exemplo|como assim|nao entendi|o que e isso)$/.test(l) || (texto.endsWith('?') && texto.length < 120))) return diz(p.ajuda);
  let v = texto;
  if (!pular && p.opcoes) { const o = opcao(p, texto); if (o) v = o; else if (!p.livre) return diz(`Não entendi. Responda com ${p.opcoes.slice(0, -1).join(', ')} ou ${p.opcoes.at(-1)}.`); }
  const erro = pular ? null : p.confere?.(v); if (erro) return diz(erro);
  const cv: Cv = structuredClone(s.cv); if (!pular) p.guarda?.(cv, v);
  const passo = typeof p.vai === 'string' ? p.vai : p.vai(v, cv), fim = passo === 'fim', foto = JSON.stringify({ passo: s.passo, cv: s.cv, n: s.falas.length });
  return { ...s, cv, passo: fim ? s.passo : passo, fim, antes: [...s.antes, foto].slice(-40), falas: [...s.falas, { de: 'eu', t: pular ? 'Pular' : v }, { de: 'cr', t: fim ? FIM(cv) : PASSOS[passo].p(cv) }] };
}
/** Quanto falta, pelas sete partes. Não promete número de perguntas, porque ele depende das respostas. */
export const andamento = (s: Conversa) => { const i = PARTES_CONVERSA.indexOf(PASSOS[s.passo].parte); return s.fim ? 100 : Math.round(((i + 0.3) / PARTES_CONVERSA.length) * 100); };
/** Lê o que ficou guardado no navegador. Se não tem o formato certo, começa outra. */
export function lerConversa(x: unknown): Conversa | null { const o = x as Conversa; return o && o.v === 1 && typeof o.passo === 'string' && Object.hasOwn(PASSOS, o.passo) && Array.isArray(o.falas) && Array.isArray(o.antes) && Array.isArray(o.cv?.experiencias) && Array.isArray(o.cv.formacao) && Array.isArray(o.cv.extras) && Array.isArray(o.cv.contatos) ? { ...o, falas: o.falas.filter((f) => typeof f?.t === 'string'), fim: !!o.fim } : null; }
