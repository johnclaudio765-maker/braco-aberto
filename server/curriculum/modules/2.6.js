// Módulo 2.6 — Inversões de acordes e baixo alternado
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "2.6",
  "part": 2,
  "title": "Inversões de acordes e baixo alternado",
  "tagline": "C/E, G/B, D/F♯: o baixo como linha melódica entre acordes.",
  "minutes": 35,
  "image": "/images/m-2.6.jpg",
  "imageAlt": "Acorde com uma seta indicando uma linha de baixo descendente",
  "goals": [
    "Ler e montar acordes com baixo invertido",
    "Escolher inversões que criem condução suave",
    "Tocar linhas de baixo descendentes e ascendentes"
  ],
  "sections": [
    {
      "h": "O que a barra significa",
      "p": [
        "Em C/E, a letra antes da barra é o acorde e a depois é a nota mais grave. C/E é um Dó maior com Mi no baixo — primeira inversão. C/G é a segunda inversão, com a quinta no baixo.",
        "A barra não muda a harmonia, muda a distribuição: o mesmo acorde, outra nota embaixo. Isso altera o peso e permite ligar acordes por movimento de semitom."
      ],
      "visual": {
        "type": "chords",
        "caption": "Dó maior, sua primeira inversão (C/E) e G/B.",
        "chords": [
          {
            "name": "C",
            "frets": [
              "x",
              3,
              2,
              0,
              1,
              0
            ],
            "baseFret": 1
          },
          {
            "name": "C/E",
            "frets": [
              0,
              3,
              2,
              0,
              1,
              0
            ],
            "baseFret": 1
          },
          {
            "name": "G/B",
            "frets": [
              "x",
              2,
              0,
              0,
              0,
              3
            ],
            "baseFret": 1
          }
        ]
      }
    },
    {
      "h": "Condução suave",
      "p": [
        "Numa progressão C–G–Am–F, usar C/E e G/B cria uma linha de baixo que desce: Dó, Si, Lá, Lá... O ouvido segue o baixo, e a troca de acordes deixa de ser um salto para virar um caminho.",
        "A regra prática: procure a nota do próximo acorde que está a um ou dois semitons do baixo atual. Inversões existem para isso."
      ]
    },
    {
      "h": "Baixo alternado",
      "p": [
        "No dedilhado, o polegar alterna entre a fundamental e a quinta (ou a terça) do acorde enquanto os outros dedos tocam a harmonia. Isso cria a sensação de dois instrumentos — baixo e acorde — em um só violão.",
        "Em C/E, o polegar começa no Mi (6ª corda solta), alterna para o Dó (5ª corda, casa 3) e volta. O padrão é o embrião do fingerstyle do módulo 4.5."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 6,
        "fret": 0,
        "label": "E"
      },
      {
        "string": 5,
        "fret": 3,
        "label": "C"
      },
      {
        "string": 5,
        "fret": 2,
        "label": "B"
      },
      {
        "string": 4,
        "fret": 2,
        "label": "E"
      }
    ],
    "practice": [
      "Toque C–G/B–Am–F e cante a linha do baixo.",
      "Troque uma fundamental por sua terça no baixo e observe o efeito.",
      "Faça um dedilhado alternando fundamental e quinta em Lá menor."
    ]
  },
  "exercises": [
    {
      "id": "2.6-a",
      "type": "quiz",
      "prompt": "Em G/B, qual nota deve estar no baixo?",
      "options": [
        "Sol",
        "Si",
        "Ré",
        "Mi"
      ],
      "answer": 1,
      "explain": "G/B é Sol maior com Si no baixo. Si é a terça do acorde — por isso é a primeira inversão."
    },
    {
      "id": "2.6-b",
      "type": "fret",
      "prompt": "Clique no baixo de D/F♯ — a nota Fá♯ — na 6ª corda.",
      "targets": [
        {
          "string": 6,
          "fret": 2
        }
      ],
      "hint": "Fá♯ está um tom acima de Mi.",
      "explain": "Fá♯ na 2ª casa da 6ª corda. D/F♯ cria uma linha ascendente Mi→Fá♯→Sol quando vem de um acorde de Mi ou vai para Sol."
    },
    {
      "id": "2.6-c",
      "type": "quiz",
      "prompt": "C/E e C têm a mesma harmonia. O que muda?",
      "options": [
        "A fundamental do acorde",
        "A nota mais grave e, com ela, o peso sonoro",
        "A qualidade maior ou menor",
        "A quantidade de notas"
      ],
      "answer": 1,
      "explain": "As notas são as mesmas; o que muda é qual delas fica embaixo. A inversão redistribui o acorde e altera a condução do baixo."
    },
    {
      "id": "2.6-d",
      "type": "quiz",
      "prompt": "Em um dedilhado de baixo alternado, o polegar costuma alternar entre:",
      "options": [
        "A fundamental e a quinta",
        "A terça e a sétima",
        "Duas cordas primas",
        "Duas notas da melodia"
      ],
      "answer": 0,
      "explain": "O padrão clássico é fundamental–quinta (ou fundamental–terça), imitando um baixo. Com o tempo, essa alternância ganha notas de passagem."
    }
  ],
  "exam": [
    {
      "id": "2.6-e1",
      "type": "quiz",
      "prompt": "C/E significa:",
      "options": [
        "Dó com Mi no baixo",
        "Mi com Dó no baixo",
        "Dó menor",
        "Dó com sétima"
      ],
      "answer": 0,
      "explain": "A nota após a barra vai para o baixo."
    },
    {
      "id": "2.6-e2",
      "type": "quiz",
      "prompt": "G/B tem no baixo:",
      "options": [
        "Sol",
        "Si",
        "Ré",
        "Fá"
      ],
      "answer": 1,
      "explain": "Si é a terça de Sol: primeira inversão."
    },
    {
      "id": "2.6-e3",
      "type": "quiz",
      "prompt": "D/F♯ tem no baixo:",
      "options": [
        "Ré",
        "Fá",
        "Fá♯",
        "Lá"
      ],
      "answer": 2,
      "explain": "Fá♯ é a terça de Ré."
    },
    {
      "id": "2.6-e4",
      "type": "quiz",
      "prompt": "C/G é a:",
      "options": [
        "Primeira inversão",
        "Segunda inversão",
        "Terça inversão",
        "Fundamental"
      ],
      "answer": 1,
      "explain": "Quinta no baixo: segunda inversão."
    },
    {
      "id": "2.6-e5",
      "type": "quiz",
      "prompt": "C/E é a:",
      "options": [
        "Primeira inversão",
        "Segunda inversão",
        "Fundamental",
        "Terça inversão"
      ],
      "answer": 0,
      "explain": "Terça no baixo: primeira inversão."
    },
    {
      "id": "2.6-e6",
      "type": "quiz",
      "prompt": "Uma inversão muda:",
      "options": [
        "As notas do acorde",
        "A nota mais grave",
        "A qualidade maior/menor",
        "O número de cordas"
      ],
      "answer": 1,
      "explain": "As notas permanecem; o baixo muda."
    },
    {
      "id": "2.6-e7",
      "type": "quiz",
      "prompt": "No baixo alternado, o polegar costuma alternar entre:",
      "options": [
        "Fundamental e quinta",
        "Terça e sétima",
        "Duas primas",
        "Duas notas melódicas"
      ],
      "answer": 0,
      "explain": "Padrão de baixo fundamental–quinta."
    },
    {
      "id": "2.6-e8",
      "type": "quiz",
      "prompt": "Para conduzir o baixo por semitom, escolha:",
      "options": [
        "Uma inversão próxima do baixo atual",
        "Sempre a fundamental",
        "Um acorde com nona",
        "Um acorde diminuto"
      ],
      "answer": 0,
      "explain": "Inversões criam o movimento suave."
    },
    {
      "id": "2.6-e9",
      "type": "quiz",
      "prompt": "Para um baixo descendente Dó–Si–Lá, use:",
      "options": [
        "C – G/B – Am",
        "C – F – G",
        "Am – Dm – G",
        "C – C/E – F"
      ],
      "answer": 0,
      "explain": "Sol com Si no baixo conecta Dó a Lá menor."
    },
    {
      "id": "2.6-e10",
      "type": "quiz",
      "prompt": "Am/E tem no baixo:",
      "options": [
        "Lá",
        "Mi",
        "Dó",
        "Sol"
      ],
      "answer": 1,
      "explain": "Mi é a quinta de Lá menor."
    }
  ]
};
