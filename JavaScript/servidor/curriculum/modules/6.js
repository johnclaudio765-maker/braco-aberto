// Módulo 6 — Expressão, ornamentos, transposição e acústica
// Base teórica: capítulos finais de "Teoria da Música" (Bohumil Med) e técnicas avançadas.

export default {
  id: '6',
  part: 4,
  title: 'Expressão, Ornamentos, Transposição e Acústica',
  tagline: 'Interpretação de partituras, ornamentos, transposição de tonalidades e a série harmônica no braço.',
  reference: 'Capítulos finais · Bohumil Med',
  minutes: 60,
  image: '/images/m-4.7.jpg',
  imageAlt: 'Harmônicos brilhando sobre os nós da corda em casas específicas',
  goals: [
    'Interpretar indicações de andamento, dinâmica e abreviaturas em uma partitura',
    'Executar ornamentos escritos e traduzi-los para a técnica do violão',
    'Transpor uma tonalidade escrita e à primeira vista',
    'Produzir harmônicos naturais e artificiais a partir dos nós da corda',
  ],
  sections: [
    {
      h: 'Fundamentação Teórica (Bohumil Med)',
      badge: 'Capítulos finais',
      p: [
        'O último bloco trata do que faz a nota virar música: andamento, dinâmica, sinais de repetição, ornamentos, transposição e a física que sustenta tudo — a série harmônica.',
      ],
      list: [
        '**Agógica e dinâmica**: termos italianos de andamento **fixo** e **variável** (*accelerando*, *rallentando*, *rubato*), **BPM** e sinais de dinâmica (**ppp** a **fff**).',
        '**Sinais de abreviatura e repetição**: **ritornello**, **casas de 1ª e 2ª vez**, **Da Capo (D.C.)**, **Dal Segno (D.S.)** e **Coda**.',
        '**Ornamentos musicais**: grafia e execução de **apojatura**, **mordente**, **grupeto**, **trinado**, **floreio** e **glissando**.',
        '**Transposição**: métodos de transporte de tonalidade **escrito** e **à primeira vista**.',
        '**Acústica e série harmônica**: a divisão física da **corda vibrante** e a geração natural dos intervalos consonantes.',
      ],
    },
    {
      h: 'Prática Aplicada no Violão',
      badge: 'Aplicação no instrumento',
      p: [
        'A escrita encontra a técnica: ligados, deslizes e harmônicos são a tradução dos ornamentos para as seis cordas.',
      ],
      list: [
        '**Técnica de ornamentos**: execução de **hammer-on**, **pull-off**, **slide**, **bend** e **vibrato**.',
        '**Harmônicos naturais e artificiais**: aplicação da série harmônica nos **pontos nodais** (casas **12, 7, 5 e 4**) e harmônicos **oitavados**.',
        '**Leitura de peça completa e repertório**: interpretação integral de uma obra para violão solo ou arranjo em **chord melody**.',
      ],
    },
  ],
  guitar: {
    focus: [
      { string: 6, fret: 12, label: 'E' },
      { string: 5, fret: 12, label: 'A' },
      { string: 4, fret: 7, label: 'A' },
      { string: 3, fret: 7, label: 'D' },
      { string: 2, fret: 5, label: 'E' },
      { string: 1, fret: 5, label: 'A' },
    ],
    practice: [
      'Toque o harmônico natural da 6ª corda nas casas 12, 7, 5 e 4 e compare as notas obtidas.',
      'Faça hammer-on e pull-off na mesma corda, mantendo o volume igual nas duas notas.',
      'Leia uma peça curta de ponta a ponta, marcando a dinâmica escrita e respeitando as casas de repetição.',
    ],
  },
  exercises: [
    {
      id: '6-a',
      type: 'quiz',
      prompt: 'A indicação "D.C. al Fine" significa:',
      options: [
        'Voltar ao início e tocar até a palavra Fine',
        'Repetir apenas o último compasso',
        'Tocar em dinâmica forte',
        'Ir direto para a Coda',
      ],
      answer: 0,
      explain: 'Da Capo al Fine manda voltar ao começo da peça e encerrar no ponto marcado como Fine.',
    },
    {
      id: '6-b',
      type: 'input',
      prompt: 'Qual é o ornamento que alterna rapidamente entre duas notas vizinhas?',
      placeholder: 'Ex.: mordente',
      answer: 'trinado',
      accept: ['trilo', 'trill'],
      explain: 'O trinado (tr) alterna rapidamente a nota principal com a superior, por toda a duração indicada.',
    },
    {
      id: '6-c',
      type: 'fret',
      prompt: 'Clique na casa 7 da 6ª corda — um dos nós do harmônico natural.',
      targets: [{ string: 6, fret: 7 }],
      hint: 'Os nós mais usados ficam nas casas 12, 7, 5 e 4.',
      explain: 'Na casa 7 a corda se divide em três partes e o harmônico soa uma oitava e uma quinta acima da corda solta.',
    },
  ],
  exam: [
    {
      id: '6-e1',
      type: 'quiz',
      prompt: 'A dinâmica "pp" indica som:',
      options: ['Muito fraco', 'Muito forte', 'Moderado', 'Crescendo'],
      answer: 0,
      explain: 'pianissimo (pp) é muito fraco; fff é o extremo oposto, fortíssimo.',
    },
    {
      id: '6-e2',
      type: 'quiz',
      prompt: 'O sinal "D.S." manda o intérprete:',
      options: [
        'Voltar ao signo (segno)',
        'Repetir do início',
        'Tocar a Coda',
        'Aumentar o andamento',
      ],
      answer: 0,
      explain: 'Dal Segno retorna ao signo indicado na partitura, não necessariamente ao começo.',
    },
    {
      id: '6-e3',
      type: 'quiz',
      prompt: 'O harmônico natural na casa 12 produz:',
      options: [
        'A mesma nota da corda solta, uma oitava acima',
        'A quinta da corda solta',
        'A terça maior',
        'A oitava abaixo',
      ],
      answer: 0,
      explain: 'Na metade da corda (casa 12) vibra o segundo harmônico: a nota fundamental uma oitava acima.',
    },
    {
      id: '6-e4',
      type: 'quiz',
      prompt: 'O rubato é um andamento:',
      options: [
        'Variável, com alongamentos e encurtamentos expressivos',
        'Fixo e rigoroso',
        'Sempre mais rápido',
        'Sempre mais lento',
      ],
      answer: 0,
      explain: 'Rubato é liberdade expressiva dentro do pulso — o tempo respira sem perder a estrutura.',
    },
    {
      id: '6-e5',
      type: 'quiz',
      prompt: 'Transpor uma melodia de Dó maior para Ré maior significa:',
      options: [
        'Subir tudo um tom',
        'Subir tudo uma quinta',
        'Abaixar tudo um semitom',
        'Manter as notas e mudar só a armadura',
      ],
      answer: 0,
      explain: 'De Dó para Ré há um tom de distância: todas as notas sobem um tom.',
    },
    {
      id: '6-e6',
      type: 'quiz',
      prompt: 'Na série harmônica, o primeiro intervalo gerado depois da oitava é:',
      options: ['A quinta justa', 'A terça maior', 'A sétima menor', 'A quarta justa'],
      answer: 0,
      explain: 'A divisão da corda em três partes (casa 7) gera a quinta justa — o harmônico 3 da série.',
    },
  ],
};
