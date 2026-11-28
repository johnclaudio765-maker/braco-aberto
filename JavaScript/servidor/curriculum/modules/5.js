// Módulo 5 — Formação de acordes, harmonia e modos litúrgicos
// Base teórica: capítulos XII, XIII e XIV da 5ª edição de "Teoria da Música" (Bohumil Med).

export default {
  id: '5',
  part: 3,
  title: 'Formação de Acordes, Harmonia e Modos Litúrgicos',
  tagline: 'Tríades e tétrades, inversões de baixo, campo harmônico, Sistema CAGED e os modos gregos.',
  reference: 'Capítulos XII, XIII e XIV · Bohumil Med',
  minutes: 60,
  image: '/images/m-4.1.jpg',
  imageAlt: 'Sete cores diferentes distribuídas sobre as casas do braço',
  goals: [
    'Formar tríades maiores, menores, aumentadas e diminutas sobrepostas em terças',
    'Cifrar corretamente inversões e acordes com sétima e tensões',
    'Montar o campo harmônico e reconhecer as funções de tônica, subdominante e dominante',
    'Navegar pelo braço com o Sistema CAGED e improvisar com modos e pentatônicas',
  ],
  sections: [
    {
      h: 'Fundamentação Teórica (Bohumil Med)',
      badge: 'Capítulos XII, XIII e XIV',
      p: [
        'Acorde é um conjunto de três ou mais sons ouvidos juntos. A teoria explica por que certos empilhamentos pedem resolução e outros soam estáveis — e como isso se traduz em cifras.',
      ],
      list: [
        '**Formação de tríades**: a sobreposição de terças produzindo os acordes **perfeito maior**, **perfeito menor**, **aumentado** e **diminuto**.',
        '**Tétrades e tensões**: acordes com **sétima** (**dominante**, **maior**, **menor**, **meio-diminuto** e **diminuto**) e notas acrescentadas (**9ª, 11ª, 13ª**).',
        '**Inversões e cifragem**: **estado fundamental**, **1ª, 2ª e 3ª inversões**, ligando o baixo cifrado clássico à cifra popular (ex.: **C/E**, **C/G**).',
        '**Campo harmônico e funções**: a harmonização diatônica e as funções de **tônica**, **subdominante** e **dominante**.',
        '**Modos litúrgicos (gregos) e escalas simétricas**: **Jônio, Dórico, Frígio, Lídio, Mixolídio, Eólio e Lócrio**, além de **pentatônicas**, **escala blues**, **tons inteiros** e **diminuta**.',
      ],
    },
    {
      h: 'Prática Aplicada no Violão',
      badge: 'Aplicação no instrumento',
      p: [
        'Aqui a harmonia vira mão: cinco regiões do braço, voicings econômicos e escalas que conversam com cada acorde.',
      ],
      list: [
        '**Sistema CAGED**: mapeamento completo de tríades, tétrades e escalas nas **5 regiões** do braço.',
        '**Voicings e acordes dissonantes**: montagem de acordes de **bossa nova**, **MPB** e **jazz** com supressão estratégica da **5ª justa**.',
        '**Improvisação modal e pentatônica**: aplicação de escalas **pentatônicas** e **modos gregos** sobre bases harmônicas.',
      ],
    },
  ],
  guitar: {
    focus: [
      { string: 5, fret: 3, label: 'C' },
      { string: 4, fret: 2, label: 'E' },
      { string: 3, fret: 0, label: 'G' },
      { string: 2, fret: 1, label: 'C' },
      { string: 2, fret: 3, label: 'D' },
      { string: 1, fret: 0, label: 'E' },
    ],
    practice: [
      'Monte C, C/E e C/G e ouça como a inversão muda o baixo sem mudar o acorde.',
      'Percorra as cinco regiões do CAGED tocando Dó maior e a escala de Dó em cada uma.',
      'Improvisie com a pentatônica de Lá menor sobre uma base em Am–G–F, começando e terminando na tônica.',
    ],
  },
  exercises: [
    {
      id: '5-a',
      type: 'quiz',
      prompt: 'Uma tríade maior é formada por:',
      options: [
        'Terça maior + terça menor',
        'Duas terças maiores',
        'Terça menor + terça menor',
        'Terça maior + quarta justa',
      ],
      answer: 0,
      explain: 'Fundamental + 3ª maior + 5ª justa: o intervalo entre a 3ª e a 5ª é uma terça menor.',
    },
    {
      id: '5-b',
      type: 'input',
      prompt: 'Qual é o quinto grau do campo harmônico de Dó maior?',
      placeholder: 'Ex.: Ré',
      answer: 'Sol',
      accept: ['G'],
      explain: 'O V grau de Dó maior é Sol, que forma o acorde dominante G7.',
    },
    {
      id: '5-c',
      type: 'quiz',
      prompt: 'O modo grego idêntico à escala maior natural é o:',
      options: ['Dórico', 'Frígio', 'Jônio', 'Eólio'],
      answer: 2,
      explain: 'O modo Jônio tem a mesma estrutura da escala maior; o Eólio equivale à menor natural.',
    },
  ],
  exam: [
    {
      id: '5-e1',
      type: 'quiz',
      prompt: 'O acorde meio-diminuto é formado por:',
      options: [
        'Tríade diminuta + sétima menor',
        'Tríade menor + sétima maior',
        'Tríade maior + sétima menor',
        'Tríade diminuta + sétima diminuta',
      ],
      answer: 0,
      explain: 'O meio-diminuto (m7b5) tem tríade diminuta e sétima menor — é o VII grau do campo harmônico maior.',
    },
    {
      id: '5-e2',
      type: 'quiz',
      prompt: 'A cifra C/E indica:',
      options: [
        'Dó maior com baixo em Mi',
        'Dó menor com baixo em Mi',
        'Mi maior com baixo em Dó',
        'Dó aumentado',
      ],
      answer: 0,
      explain: 'A barra indica o baixo: C/E é o acorde de Dó maior com a nota Mi no baixo (1ª inversão).',
    },
    {
      id: '5-e3',
      type: 'quiz',
      prompt: 'No campo harmônico maior, o acorde do V grau é:',
      options: ['Maior com sétima maior', 'Maior com sétima menor', 'Menor com sétima', 'Meio-diminuto'],
      answer: 1,
      explain: 'O V grau gera o acorde dominante (ex.: G7): tríade maior com sétima menor.',
    },
    {
      id: '5-e4',
      type: 'quiz',
      prompt: 'O Sistema CAGED organiza o braço em:',
      options: ['Cinco regiões', 'Sete posições', 'Doze posições', 'Três blocos'],
      answer: 0,
      explain: 'CAGED usa os cinco moldes abertos (C, A, G, E, D) como referência para cinco regiões do braço.',
    },
    {
      id: '5-e5',
      type: 'quiz',
      prompt: 'O modo Lócrio é caracterizado por ter:',
      options: [
        'Terça menor e quinta diminuta',
        'Terça maior e quinta justa',
        'Terça menor e quinta justa',
        'Duas terças maiores',
      ],
      answer: 0,
      explain: 'O Lócrio, sétimo modo, tem 5ª diminuta — é o modo instável que corresponde ao acorde meio-diminuto.',
    },
    {
      id: '5-e6',
      type: 'quiz',
      prompt: 'Ao montar voicings de jazz no violão, a supressão mais comum é da:',
      options: ['Tônica', 'Terça', 'Quinta justa', 'Sétima'],
      answer: 2,
      explain: 'A 5ª justa pode ser omitida sem prejuízo da função harmônica, liberando dedos para as tensões.',
    },
  ],
};
