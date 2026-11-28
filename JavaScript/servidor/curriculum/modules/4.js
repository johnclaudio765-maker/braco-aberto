// Módulo 4 — Intervalos musicais e escalas menores
// Base teórica: capítulos IX, X e XI da 5ª edição de "Teoria da Música" (Bohumil Med).

export default {
  id: '4',
  part: 2,
  title: 'Intervalos Musicais e Escalas Menores',
  tagline: 'Classificação quantitativa e qualitativa dos intervalos, geometria no braço e as três formas da escala menor.',
  reference: 'Capítulos IX, X e XI · Bohumil Med',
  minutes: 55,
  image: '/images/m-3.1.jpg',
  imageAlt: 'Quatro notas empilhadas brilhando sobre o braço do violão',
  goals: [
    'Classificar qualquer intervalo em quantidade e qualidade',
    'Reconhecer intervalos consonantes, dissonantes, simples e compostos',
    'Inverter intervalos aplicando a regra dos 9',
    'Tocar as escalas menor natural, harmônica e melódica e arpejar acordes',
  ],
  sections: [
    {
      h: 'Fundamentação Teórica (Bohumil Med)',
      badge: 'Capítulos IX, X e XI',
      p: [
        'Intervalo é a distância entre duas alturas. Medir essa distância com precisão é o que permite entender acordes, escalas e tonalidades — inclusive o parentesco entre elas.',
      ],
      list: [
        '**Classificação de intervalos**: análise **quantitativa** (2ª a 8ª) e **qualitativa** (**justo**, **maior**, **menor**, **aumentado** e **diminuto**).',
        '**Intervalos simples, compostos, consonantes e dissonantes**: o estudo das **9ªs, 11ªs e 13ªs** e a sensação de estabilidade sonora.',
        '**Inversão de intervalos**: a aplicação da **regra dos 9** e a inversão das qualidades (maior vira menor, aumentado vira diminuto).',
        '**Escalas menores**: **menor primitiva** (relativa menor), **menor harmônica** (elevação do VII grau, gerando a **sensível**) e **menor melódica** (elevação do VI e do VII graus).',
        '**Tons vizinhos e afastados**: o parentesco entre tonalidades dentro da harmonia.',
      ],
    },
    {
      h: 'Prática Aplicada no Violão',
      badge: 'Aplicação no instrumento',
      p: [
        'No braço, o intervalo vira desenho: o mesmo shape serve em qualquer região — desde que se compense a mudança entre a 3ª e a 2ª corda.',
      ],
      list: [
        '**Geometria dos intervalos**: visualização dos **shapes intervalares** no braço, incluindo a compensação de afinação entre a **3ª corda (Sol)** e a **2ª corda (Si)**.',
        '**Prática das escalas menores**: digitação e aplicação melódica das escalas **menor natural**, **harmônica** e **melódica**.',
        '**Técnica de arpejos (dedilhado)**: padrões de mão direita **P–I–M–A** aplicados em progressões maiores e menores.',
      ],
    },
  ],
  guitar: {
    focus: [
      { string: 6, fret: 5, label: 'A' },
      { string: 5, fret: 3, label: 'C' },
      { string: 4, fret: 2, label: 'E' },
      { string: 3, fret: 2, label: 'A' },
      { string: 2, fret: 1, label: 'C' },
      { string: 1, fret: 0, label: 'E' },
    ],
    practice: [
      'Toque um intervalo de quinta justa em três regiões diferentes do braço e cante a nota de chegada.',
      'Execute Lá menor natural em duas oitavas; depois eleve o VII grau (Sol#) e ouça a sensível da menor harmônica.',
      'Arpeje Am e C com o padrão P–I–M–A mantendo o polegar só nos bordões.',
    ],
  },
  exercises: [
    {
      id: '4-a',
      type: 'quiz',
      prompt: 'Uma quinta justa tem quantos semitons?',
      options: ['5', '6', '7', '8'],
      answer: 2,
      explain: 'A quinta justa (Dó–Sol, por exemplo) tem 7 semitons.',
    },
    {
      id: '4-b',
      type: 'input',
      prompt: 'Qual é a sensível da escala de Lá menor harmônica?',
      placeholder: 'Ex.: Fá#',
      answer: 'Sol#',
      accept: ['G#', 'sol sustenido'],
      explain: 'A menor harmônica eleva o VII grau: em Lá menor, o Sol natural sobe para Sol#, a sensível.',
    },
    {
      id: '4-c',
      type: 'fret',
      prompt: 'Clique na casa 3 da 2ª corda — o Ré.',
      targets: [{ string: 2, fret: 3 }],
      hint: 'A 2ª corda solta é o Si: conte três semitons.',
      explain: 'Si + 3 semitons = Ré. A casa 3 da 2ª corda é o Ré, que forma uma terça menor com o Si solto.',
    },
  ],
  exam: [
    {
      id: '4-e1',
      type: 'quiz',
      prompt: 'A inversão de uma terça maior resulta em:',
      options: ['Sexta menor', 'Sexta maior', 'Quarta justa', 'Segunda menor'],
      answer: 0,
      explain: 'Pela regra dos 9: 9 − 3 = 6, e a qualidade inverte (maior vira menor). Terça maior → sexta menor.',
    },
    {
      id: '4-e2',
      type: 'quiz',
      prompt: 'Um intervalo de nona é classificado como:',
      options: ['Simples e consonante', 'Composto e dissonante', 'Simples e diminuto', 'Composto e justo'],
      answer: 1,
      explain: 'A nona é um intervalo composto (8ª + 2ª) e, na prática harmônica, dissonante: pede resolução.',
    },
    {
      id: '4-e3',
      type: 'quiz',
      prompt: 'A escala menor primitiva é também chamada de:',
      options: [
        'Menor harmônica',
        'Menor melódica',
        'Relativa menor',
        'Menor cromática',
      ],
      answer: 2,
      explain: 'A menor primitiva usa as mesmas notas da sua relativa maior — é a chamada relativa menor.',
    },
    {
      id: '4-e4',
      type: 'quiz',
      prompt: 'A menor harmônica se diferencia da primitiva pela elevação:',
      options: ['Do VI grau', 'Do VII grau', 'Do III grau', 'Do IV grau'],
      answer: 1,
      explain: 'Elevar o VII grau cria a sensível, que dá à menor harmônica seu caráter tenso e resolutivo.',
    },
    {
      id: '4-e5',
      type: 'quiz',
      prompt: 'Na escala menor melódica, sobem-se os graus:',
      options: ['VI e VII', 'III e IV', 'II e III', 'V e VI'],
      answer: 0,
      explain: 'A menor melódica eleva o VI e o VII graus na subida, evitando o salto aumentado da harmônica.',
    },
    {
      id: '4-e6',
      type: 'quiz',
      prompt: 'Entre a 3ª (Sol) e a 2ª (Si) corda do violão, os shapes de intervalo:',
      options: [
        'São idênticos aos das outras cordas',
        'Precisam de compensação de uma casa',
        'Não podem ser usados',
        'Mudam de tom, não de posição',
      ],
      answer: 1,
      explain: 'A afinação em terças entre a 3ª e a 2ª corda desloca os shapes em uma casa — por isso a compensação.',
    },
  ],
};
