export type Pergunta = { id: string; grupo: string; p: string; dica: string };
const g = (grupo: string, l: [string, string, string][]): Pergunta[] => l.map(([id, p, dica]) => ({ id, grupo, p, dica }));
export const PERGUNTAS: Pergunta[] = [
  ...g('Sobre você', [
    ['fale', 'Fale um pouco sobre você.', 'Um minuto: o que faz hoje, uma coisa que já fez e por que está aqui. Deixe a vida pessoal de fora.'],
    ['forte', 'Qual é o seu ponto forte?', 'Escolha um só e conte um caso em que ele apareceu.'],
    ['melhorar', 'O que você precisa melhorar?', 'Algo verdadeiro, que não impeça o trabalho, e o que você já está fazendo a respeito.'],
    ['orgulho', 'De que trabalho você mais se orgulha?', 'Vale projeto da escola. Diga o tamanho do problema e a sua parte nele.'],
    ['futuro', 'Onde você quer estar daqui a alguns anos?', 'Fale de aprender e de assumir tarefas. Não precisa prometer que fica para sempre.'],
    ['aprende', 'Como você aprende uma coisa nova?', 'Conte a última: o que era, como estudou e em quanto tempo usou.'],
  ]),
  ...g('A vaga', [
    ['porque-aqui', 'Por que você quer trabalhar aqui?', 'Cite algo que leu sobre a empresa e ligue ao que você sabe fazer.'],
    ['porque-voce', 'Por que devemos escolher você?', 'Pegue dois itens do anúncio e mostre onde você já fez aquilo.'],
    ['salario', 'Qual é a sua pretensão salarial?', 'Pesquise antes. Dê uma faixa e pergunte o que mais faz parte do pacote.'],
    ['horario', 'Você tem disponibilidade de horário?', 'Diga a verdade, com os dias e as horas em que estuda.'],
    ['saiu', 'Por que saiu do último trabalho?', 'Uma frase, sem falar mal de ninguém. Depois, volte ao que procura agora.'],
    ['duvidas', 'Você tem alguma pergunta para nós?', 'Sempre tenha uma: como é o primeiro mês, com quem vai trabalhar, como o trabalho é avaliado.'],
  ]),
  ...g('Situações', [
    ['erro', 'Conte um erro seu e o que aconteceu depois.', 'O erro, quem você avisou, como resolveu e o que mudou desde então.'],
    ['conflito', 'Já discordou de um colega ou chefe?', 'Mostre que ouviu, disse o que pensava e seguiu o combinado.'],
    ['pressao', 'Como você trabalha com prazo curto?', 'Um caso real: o que fez primeiro e o que deixou para depois.'],
    ['cliente', 'Um cliente está bravo com você. O que faz?', 'Escute, repita o problema para mostrar que entendeu, diga o que consegue fazer e em quanto tempo.'],
    ['nao-sei', 'O que você faz quando não sabe resolver algo?', 'Onde procura, quanto tempo tenta sozinho e a quem pergunta.'],
    ['varias', 'Três pessoas pedem coisas urgentes ao mesmo tempo. E agora?', 'Pergunte o prazo de cada uma, avise a ordem e cumpra.'],
  ]),
  ...g('Primeira vaga', [
    ['sem-exp', 'Você não tem experiência. Como vai dar conta?', 'Fale de um compromisso que você cumpriu: escola, casa, projeto. Diga como pretende aprender.'],
    ['escola', 'Como concilia o estudo e o trabalho?', 'Mostre a sua semana: horário de aula, de deslocamento e de estudo.'],
    ['grupo', 'Conte um trabalho em grupo que deu certo.', 'Qual era a sua parte e como vocês dividiram as tarefas.'],
    ['curso', 'Por que escolheu esse curso?', 'O motivo verdadeiro, em duas frases, e uma matéria de que você gosta.'],
  ]),
];
export const GRUPOS_TREINO = [...new Set(PERGUNTAS.map((p) => p.grupo))];
