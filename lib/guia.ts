export type Leitura = { id: string; titulo: string; frase: string; foto: string; tempo: number; corpo: [titulo: string, texto: string[], lista?: string[]][] };
export const GUIA: Leitura[] = [
  { id: 'primeiro-emprego', titulo: 'Primeiro emprego: o que contar quando nunca trabalhou', frase: 'Você já fez mais coisa do que imagina. Falta dar nome a ela.', foto: 'sala', tempo: 3, corpo: [
    ['Experiência não é só carteira assinada', ['Quem lê um currículo de primeira vaga sabe que não vai achar três empregos ali. Procura outra coisa: sinal de que a pessoa assume uma tarefa e termina.', 'Isso aparece em projeto da escola, monitoria, grêmio, igreja, time, venda de doces, cuidado com um irmão mais novo, caixa da mercearia da família.']],
    ['Como transformar em tópico', ['Escreva a ação, a tarefa e o tamanho dela. Só use número que você consegue explicar.'], ['Organizei a feira de ciências da turma, com 12 grupos.', 'Atendi no balcão da mercearia da família aos sábados.', 'Ajudei colegas em matemática, uma tarde por semana.']],
    ['Mude a ordem da folha', ['Sem trabalho formal, a formação e os cursos vêm antes. No editor, abra Aparência e suba essas partes.']],
    ['Jovem aprendiz e estágio', ['O aprendiz tem de 14 a 24 anos, contrato com carteira assinada e curso junto com o trabalho. Para pessoa com deficiência não há idade máxima. O estágio exige matrícula e frequência na escola ou na faculdade. Diga no currículo o turno em que você estuda, porque o horário decide muita vaga dessas.']],
  ] },
  { id: 'resumo', titulo: 'O resumo que alguém lê até o fim', frase: 'Três frases: o que você procura, o que sabe fazer e uma prova.', foto: 'digitando', tempo: 2, corpo: [
    ['A regra das três frases', ['A primeira diz a vaga. A segunda diz o que você faz bem. A terceira prova com um fato.'], ['Procuro vaga de auxiliar administrativo em Florianópolis.', 'Cuido de planilha, atendimento por telefone e arquivo.', 'No último trabalho, passei para o Excel o controle de 200 clientes que ficava em caderno.']],
    ['O que cortar', ['"Proativo", "dinâmico", "foco em resultados". São palavras que qualquer pessoa escreveria e que ninguém consegue conferir. A nossa conferência avisa quando acha uma delas.']],
    ['Teste em voz alta', ['Leia para alguém que não conhece a sua área. Se a pessoa souber dizer que trabalho você procura, está bom.']],
  ] },
  { id: 'topicos', titulo: 'Tópicos que mostram trabalho', frase: 'Comece pela ação. Termine pelo tamanho ou pelo que mudou.', foto: 'notebook', tempo: 2, corpo: [
    ['De descrição para ação', ['"Responsável pelo atendimento" diz o cargo. "Atendi cerca de 40 pessoas por dia no balcão" diz o que você fez.']],
    ['Quantos por trabalho', ['De três a cinco no emprego mais recente, um ou dois nos antigos. Se um trabalho de dez anos atrás não ajuda na vaga, deixe só a linha com o cargo e a data.']],
    ['Se não tem número', ['Não invente. Diga a frequência, a ferramenta ou para quem era.'], ['Fechei o caixa todas as noites.', 'Conferi as notas de entrada no sistema da loja.', 'Preparei o material das aulas para duas professoras.']],
  ] },
  { id: 'uma-pagina-ou-duas', titulo: 'Uma página ou duas', frase: 'O tamanho certo é o que cabe sem encher.', foto: 'mesa', tempo: 2, corpo: [
    ['Quando uma basta', ['Até uns cinco anos de trabalho, uma página resolve. Se está sobrando espaço, tudo bem: folha vazia no fim é melhor do que frase repetida.']],
    ['Quando usar duas', ['Muitos trabalhos na mesma área, projetos técnicos ou publicações. A segunda página precisa ter ao menos um terço de texto; menos do que isso, ajuste para uma.']],
    ['Como encurtar', ['Antes de diminuir a letra, corte.'], ['Junte tópicos que dizem a mesma coisa.', 'Tire cursos de poucas horas que não têm relação com a vaga.', 'Use o modelo Compacto.']],
  ] },
  { id: 'o-que-nao-entra', titulo: 'O que não entra na folha', frase: 'CPF, foto, estado civil e outras coisas que só ocupam espaço.', foto: 'foco', tempo: 2, corpo: [
    ['Documento e endereço completo', ['CPF, RG, título de eleitor e rua com número não servem para escolher ninguém. Com eles, um golpista abre conta no seu nome. Cidade e bairro bastam.']],
    ['Idade, estado civil, religião, filhos', ['A lei 9.029, de 1995, proíbe discriminar por sexo, origem, raça, cor, estado civil, situação familiar, deficiência e idade no acesso ao trabalho. Não ofereça essa informação.']],
    ['Foto', ['Só quando o anúncio pedir com um motivo claro.']],
    ['Pretensão salarial e "referências a pedido"', ['O salário entra na conversa ou no formulário da vaga. A frase das referências não diz nada: se precisarem, pedem.']],
  ] },
  { id: 'uma-folha-por-vaga', titulo: 'Uma folha para cada vaga', frase: 'Dez minutos de ajuste valem mais que cinquenta envios iguais.', foto: 'dupla', tempo: 3, corpo: [
    ['Guarde um currículo completo', ['Nele entra tudo. Para cada vaga, faça uma cópia e corte.']],
    ['Leia o anúncio com uma caneta', ['Separe o que é obrigatório, o que é desejável e as palavras que se repetem. A tela Comparar com a vaga faz essa separação e mostra o que falta.']],
    ['Mude só três lugares', ['O cargo no topo, a ordem dos tópicos e as competências. O resto pode ficar igual.']],
    ['Não copie o que não sabe', ['Se o anúncio pede uma ferramenta que você não usou, deixe de fora. Se está estudando, escreva "em curso".']],
  ] },
  { id: 'vaga-falsa', titulo: 'Vaga falsa: sinais e o que fazer', frase: 'Emprego de verdade não cobra para contratar.', foto: 'conversa', tempo: 3, corpo: [
    ['Sinais de golpe', ['Um já é motivo para parar.'], ['Pedem dinheiro para exame, uniforme, curso ou cadastro.', 'O salário é alto demais para uma tarefa simples.', 'A conversa só acontece por aplicativo de mensagem, com pressa.', 'Querem foto do documento ou do seu rosto antes de qualquer entrevista.', 'O e-mail não é do endereço da empresa.']],
    ['Como conferir', ['Ache o site da empresa por conta própria, sem usar o link que mandaram. Veja se a vaga está lá e ligue para o telefone do site.']],
    ['Se você já mandou documento ou dinheiro', ['Fale com o banco na mesma hora. Se pagou por Pix, peça a devolução pelo mecanismo próprio do Pix. Registre um boletim de ocorrência e guarde as conversas.']],
    ['E o e-mail do currículo', ['Se possível, use um endereço só para procurar trabalho. Assim fica mais fácil notar o que é estranho.']],
  ] },
  { id: 'entrevista', titulo: 'A véspera e o dia da entrevista', frase: 'Preparar três histórias resolve quase todas as perguntas.', foto: 'grupo', tempo: 3, corpo: [
    ['Três histórias', ['Escolha um problema que você resolveu, um erro que corrigiu e um trabalho em grupo. Para cada uma: a situação, o que você fez e o que mudou. Quase toda pergunta cabe em uma das três.']],
    ['Na véspera', ['Releia o anúncio e o currículo que você mandou para aquela vaga.'], ['Confira o caminho e o tempo até o lugar.', 'Se for por vídeo, teste a câmera, o som e a luz.', 'Separe uma pergunta sua para o fim.']],
    ['No dia', ['Chegue dez minutos antes. Se não entender uma pergunta, peça para repetir. Se não souber, diga que não sabe e conte como descobriria.']],
    ['Depois', ['Mande uma mensagem curta agradecendo. Anote o que perguntaram: a próxima entrevista começa daí.']],
  ] },
];
export const leitura = (id: string) => GUIA.find((g) => g.id === id);
