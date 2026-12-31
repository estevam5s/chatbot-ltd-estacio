export const SITE = { nome: 'Chatbot do LTD', url: 'https://chatbot.ltdestacio.com.br', descricao: 'Um robô que pergunta, você responde, e o currículo sai pronto em PDF e Word. Gratuito, sem cadastro e sem enviar seus dados. Projeto do LTD Estácio.' };
export type Item = [nome: string, href: string, frase: string];
export const MENU: { nome: string; itens?: Item[]; href?: string }[] = [
  { nome: 'O robô', itens: [['Como funciona', '/como-funciona', 'Da primeira pergunta ao arquivo pronto'], ['Conferência', '/conferencia', 'As 14 regras que olham o seu currículo'], ['Comparar com a vaga', '/vagas', 'O que o anúncio pede e a sua folha não diz'], ['Treino de entrevista', '/entrevista', 'Perguntas comuns, com tempo e anotação']] },
  { nome: 'Modelos', href: '/modelos' },
  { nome: 'Aprender', itens: [['Guia do currículo', '/guia', 'Oito leituras curtas'], ['Notícias', '/noticias', 'Educação e trabalho, da Agência Brasil'], ['Materiais', '/materiais', 'As pastas de apoio do laboratório'], ['Perguntas', '/perguntas', 'Dúvidas sobre o robô e o currículo']] },
  { nome: 'O projeto', itens: [['Sobre e créditos', '/projeto', 'Quem começou e quem cuida hoje'], ['Seus dados', '/seus-dados', 'O que fica no navegador'], ['Contato', '/contato', 'Fale com quem mantém o site']] },
];
export const ROTAS = ['/', '/como-funciona', '/conferencia', '/vagas', '/entrevista', '/modelos', '/guia', '/noticias', '/materiais', '/perguntas', '/projeto', '/seus-dados', '/contato'];
const D = 'https://drive.google.com/drive/folders/';
export const MATERIAIS = [
  { id: 'curriculo', nome: 'Currículo', foto: 'digitando', url: `${D}1W3LqVf1waEbyDLQU92fCAPzMzjpkszmM`, texto: 'Um tutorial para montar o currículo, uma lista de geradores e um site de currículo com o código aberto para estudar.', para: 'Para quem quer fazer a folha à mão ou aprender a publicar um currículo em página própria.' },
  { id: 'ia', nome: 'Inteligência artificial', foto: 'quadro', url: `${D}1IlWp7zQ6HNQVuYOnjhkXJ9Wh8zhU7iUm`, texto: 'Modelos e ferramentas de inteligência artificial reunidos pela turma.', para: 'Para quem quer conhecer as ferramentas antes de escolher uma.' },
  { id: 'seguranca', nome: 'Segurança da informação', foto: 'foco', url: `${D}1VuDt6rouIkN1J9gEP5OxpHqptRFlamms`, texto: 'Um roteiro de estudos e uma pasta de ferramentas da área.', para: 'Para quem pensa em trabalhar com segurança e não sabe por onde começar.' },
];
export const IRMAOS: [string, string][] = [['Química para Todos', 'https://quimica.ltdestacio.com.br'], ['MathLearn', 'https://matematica.ltdestacio.com.br'], ['Informática Básica', 'https://informatica.ltdestacio.com.br'], ['Proteja seu Idoso', 'https://idoso.ltdestacio.com.br'], ['NAF Estácio', 'https://naf.ltdestacio.com.br'], ['DataScience Pro', 'https://dados.ltdestacio.com.br']];
