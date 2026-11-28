// Módulo 2 — Ritmo, figuras de valor e compassos
// Base teórica: capítulos III, IV e V da 5ª edição de "Teoria da Música" (Bohumil Med).

export default {
  id: '2',
  part: 1,
  title: 'Ritmo, Figuras de Valor e Estrutura de Compassos',
  tagline: 'Precisão rítmica, matemática das divisões temporais, fórmulas de compasso e as primeiras levadas.',
  reference: 'Capítulos III, IV e V · Bohumil Med',
  minutes: 50,
  image: '/images/m-2.1.jpg',
  imageAlt: 'Cinco desenhos de acorde iluminados em posições diferentes do braço',
  goals: [
    'Ler e escrever figuras positivas e negativas respeitando a proporção binária',
    'Identificar compassos simples e compostos pela fórmula e pela acentuação',
    'Reconhecer síncope, contratempo e quiálteras em uma célula rítmica',
    'Tocar levadas de pop, rock, valsa e ritmos sincopados com acordes abertos',
  ],
  sections: [
    {
      h: 'Fundamentação Teórica (Bohumil Med)',
      badge: 'Capítulos III, IV e V',
      p: [
        'O ritmo é a organização do tempo. Aqui entram as figuras, as pausas, os modificadores de duração, as fórmulas de compasso e os deslocamentos que dão vida às levadas.',
      ],
      list: [
        '**Figuras positivas e negativas (pausas)**: a **proporção binária** da **semibreve** à **semifusa** e a anatomia de cada figura (cabeça, haste e bandeirola).',
        '**Modificadores de duração**: **ponto de aumento** (simples e duplo), **ligadura** (prolongamento e portamento) e **fermata**.',
        '**Compassos simples e compostos**: **Unidade de Tempo (U.T.)**, **Unidade de Compasso (U.C.)**, fórmulas simples (**2/4, 3/4, 4/4**), **acentuação métrica** e subdivisão ternária (**6/8, 9/8, 12/8**).',
        '**Deslocamentos rítmicos**: **síncope** (regular e irregular), **contratempo** e **quiálteras** (tercinas).',
      ],
    },
    {
      h: 'Prática Aplicada no Violão',
      badge: 'Aplicação no instrumento',
      p: [
        'Cada célula rítmica estudada na pauta vira mão direita no violão: pulso no pé, ataque nas cordas e acordes abertos limpos.',
      ],
      list: [
        '**Solfejo rítmico e coordenação**: leitura marcando a pulsação com o pé e atacando as cordas no tempo certo.',
        '**Acordes naturais abertos**: montagem limpa dos maiores (**C, G, D, A, E**) e menores (**Am, Em, Dm**) com **dedos-guia** e **dedos-pivô**.',
        '**Levadas rítmicas estruturadas**: tradução das células da pauta para batidas de **pop**, **rock**, **valsa** e **ritmos sincopados brasileiros**.',
      ],
    },
  ],
  guitar: {
    focus: [
      { string: 5, fret: 3, label: 'C' },
      { string: 4, fret: 2, label: 'E' },
      { string: 3, fret: 0, label: 'G' },
      { string: 2, fret: 1, label: 'C' },
      { string: 1, fret: 0, label: 'E' },
    ],
    practice: [
      'Leia a célula semínima–colcheia–colcheia marcando o pé em 4/4 e batendo a mão na perna antes de tocar.',
      'Monte C, G, D, A e E mantendo os dedos-guia; depois Am, Em e Dm, conferindo se cada corda soa limpa.',
      'Toque a mesma progressão em 4/4 seguido e em 6/8, sentindo a diferença entre a divisão binária e a ternária.',
    ],
  },
  exercises: [
    {
      id: '2-a',
      type: 'quiz',
      prompt: 'Quantas semínimas cabem em uma semibreve?',
      options: ['2', '3', '4', '8'],
      answer: 2,
      explain: 'A proporção é binária: uma semibreve vale duas mínimas, quatro semínimas, oito colcheias.',
    },
    {
      id: '2-b',
      type: 'input',
      prompt: 'Quantos tempos tem um compasso 4/4 preenchido por uma semibreve?',
      placeholder: 'Ex.: 3',
      answer: '4',
      accept: ['quatro'],
      explain: 'Em 4/4 a semibreve ocupa o compasso inteiro: quatro tempos.',
    },
    {
      id: '2-c',
      type: 'quiz',
      prompt: 'Qual figura corresponde à pausa de um tempo em 4/4?',
      options: ['Pausa de semibreve', 'Pausa de mínima', 'Pausa de semínima', 'Pausa de colcheia'],
      answer: 2,
      explain: 'Em 4/4 cada tempo vale uma semínima; a pausa correspondente é a de semínima.',
    },
  ],
  exam: [
    {
      id: '2-e1',
      type: 'quiz',
      prompt: 'Uma colcheia pontuada vale:',
      options: ['Meia colcheia', 'Uma colcheia e meia', 'Duas colcheias', 'Quatro colcheias'],
      answer: 1,
      explain: 'O ponto de aumento acrescenta metade do valor da figura: colcheia + semicolcheia = colcheia pontuada.',
    },
    {
      id: '2-e2',
      type: 'quiz',
      prompt: 'Em um compasso 6/8, a unidade de tempo é:',
      options: ['A semínima', 'A colcheia', 'A semínima pontuada', 'A mínima'],
      answer: 1,
      explain: 'Em compassos compostos como 6/8 a U.T. é a colcheia, agrupada de três em três (dois tempos ternários).',
    },
    {
      id: '2-e3',
      type: 'quiz',
      prompt: 'A síncope acontece quando:',
      options: [
        'Um som começa no tempo fraco e se prolonga até o tempo forte',
        'O som é interrompido por uma pausa no tempo forte',
        'Duas notas são ligadas sem mudança de som',
        'O compasso muda de fórmula',
      ],
      answer: 0,
      explain: 'Na síncope o acento desloca-se para o tempo fraco: o som começa nele e se prolonga sobre o forte.',
    },
    {
      id: '2-e4',
      type: 'quiz',
      prompt: 'Uma tercina (quiáltera) consiste em:',
      options: [
        'Três figuras no tempo de duas',
        'Duas figuras no tempo de três',
        'Três compassos iguais',
        'Uma pausa de três tempos',
      ],
      answer: 0,
      explain: 'A tercina divide o valor de duas figuras em três partes iguais — três notas onde caberiam duas.',
    },
    {
      id: '2-e5',
      type: 'quiz',
      prompt: 'Qual destes acordes é uma tríade menor aberta?',
      options: ['C', 'G', 'Am', 'E'],
      answer: 2,
      explain: 'Am (Lá menor) é formado por Lá, Dó e Mi — tríade menor na posição aberta.',
    },
    {
      id: '2-e6',
      type: 'quiz',
      prompt: 'A fórmula de compasso 3/4 indica:',
      options: [
        'Três tempos por compasso, cada um valendo uma semínima',
        'Quatro tempos por compasso, cada um valendo uma mínima',
        'Três colcheias por tempo',
        'Compasso composto de divisão ternária',
      ],
      answer: 0,
      explain: 'O numerador indica a quantidade de tempos e o denominador a figura que vale um tempo: 3/4 são três semínimas por compasso.',
    },
  ],
};
