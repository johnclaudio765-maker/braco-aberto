// Módulo 3.4 — Dominantes secundários e acordes diminutos
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "3.4",
  "part": 3,
  "title": "Dominantes secundários e acordes diminutos",
  "tagline": "Preparações II–V–I e o diminuto que se repete a cada três casas.",
  "minutes": 40,
  "image": "/images/m-3.4.jpg",
  "imageAlt": "Acordes diminutos simétricos repetidos em três casas do braço",
  "goals": [
    "Construir o V7 de qualquer grau",
    "Encadear II–V–I em acordes-alvo diferentes",
    "Usar o dim7 como passagem cromática"
  ],
  "sections": [
    {
      "h": "Dominante de qualquer grau",
      "p": [
        "Um dominante secundário é o V7 de um acorde que não é a tônica. Em Dó, o V7 do ii (Ré menor) é Lá7; o V7 do vi (Lá menor) é Mi7. São acordes \"emprestados\" que criam preparação para um alvo.",
        "A cifra escreve V7/ii, V7/vi. Na prática, é só subir uma quinta a partir do alvo e transformar em dominante."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Em Dó: o V7/vi (Mi7) na 5ª casa prepara o vi (Lá menor) na 5ª casa.",
        "marks": [
          {
            "string": 6,
            "fret": 5,
            "label": "A"
          },
          {
            "string": 5,
            "fret": 7,
            "label": "E"
          },
          {
            "string": 5,
            "fret": 12,
            "label": "A"
          }
        ]
      }
    },
    {
      "h": "Diminuto simétrico",
      "p": [
        "O acorde diminuto é construído por terças menores: Dó, Mi♭, Sol♭, Lá. Como cada terça menor tem três semitons, o mesmo acorde reaparece a cada três casas — o mesmo desenho serve para quatro acordes diferentes.",
        "Por isso ele é o acorde de passagem perfeito: entre dois acordes distantes, um dim7 a três casas do destino cria cromatismo sem exigir um novo shape."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Cdim7: o mesmo desenho em 1, 4, 7 e 10 — quatro acordes em um só shape.",
        "marks": [
          {
            "string": 5,
            "fret": 3,
            "label": "C"
          },
          {
            "string": 4,
            "fret": 4,
            "label": "E♭"
          },
          {
            "string": 3,
            "fret": 4,
            "label": "G♭"
          },
          {
            "string": 2,
            "fret": 4,
            "label": "A"
          }
        ]
      }
    },
    {
      "h": "II–V–I na prática",
      "p": [
        "O encadeamento ii–V–I é a cadência mais comum da música popular. Em Dó: Dm7–G7–C7M. Você pode preparar qualquer alvo: para Fá, Em7♭5–A7–F7M; para Sol, Am7–D7–G7M.",
        "O segredo é escolher voicings que mantenham a mão na mesma região — normalmente shells e drop 2 resolvem isso com duas casas de deslocamento."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 5,
        "fret": 7,
        "label": "E7"
      },
      {
        "string": 5,
        "fret": 12,
        "label": "A"
      },
      {
        "string": 5,
        "fret": 3,
        "label": "C"
      },
      {
        "string": 4,
        "fret": 4,
        "label": "E♭"
      }
    ],
    "practice": [
      "Toque Dm7–G7–C7M e depois Dm7–D♭7–C7M, comparando o baixo.",
      "Suba um mesmo desenho de dim7 de três em três casas.",
      "Prepare o vi grau com seu V7 e escute a resolução."
    ]
  },
  "exercises": [
    {
      "id": "3.4-a",
      "type": "quiz",
      "prompt": "Em Dó maior, qual é o V7 do vi (Lá menor)?",
      "options": [
        "Ré7",
        "Mi7",
        "Sol7",
        "Si7"
      ],
      "answer": 1,
      "explain": "O V de Lá é Mi. Como é dominante secundário, vira Mi7. Ele prepara o Am com uma quinta de distância."
    },
    {
      "id": "3.4-b",
      "type": "fret",
      "prompt": "O dim7 se repete a cada três casas. Se um desenho de Cdim7 está na 4ª casa, clique na próxima repetição do mesmo acorde na 5ª corda.",
      "targets": [
        {
          "string": 5,
          "fret": 7
        }
      ],
      "hint": "4 + 3 = 7.",
      "explain": "A cada três casas o desenho se repete. Um único shape de dim7 cobre quatro acordes diferentes, o que o torna a ferramenta de passagem mais econômica do braço."
    },
    {
      "id": "3.4-c",
      "type": "input",
      "prompt": "Complete a cadência em Sol maior: Am7 – ? – G7M",
      "placeholder": "Ex.: E7",
      "answer": "D7",
      "accept": [
        "Ré7",
        "D7"
      ],
      "explain": "Am7 é o ii e D7 é o V de Sol maior. A cadência ii–V–I em Sol é Am7–D7–G7M."
    },
    {
      "id": "3.4-d",
      "type": "quiz",
      "prompt": "Qual é a função do acorde diminuto como passagem?",
      "options": [
        "Substituir a tônica",
        "Criar cromatismo entre dois acordes distantes",
        "Aumentar o volume",
        "Encerrar a música"
      ],
      "answer": 1,
      "explain": "O dim7 preenche o intervalo entre dois acordes com movimento cromático, aproveitando a simetria de terças menores."
    }
  ],
  "exam": [
    {
      "id": "3.4-e1",
      "type": "quiz",
      "prompt": "Em Dó maior, o V7 do vi (Lá menor) é:",
      "options": [
        "Ré7",
        "Mi7",
        "Sol7",
        "Si7"
      ],
      "answer": 1,
      "explain": "Mi é o V de Lá."
    },
    {
      "id": "3.4-e2",
      "type": "quiz",
      "prompt": "Em Dó maior, o V7 do ii (Ré menor) é:",
      "options": [
        "Lá7",
        "Sol7",
        "Mi7",
        "Dó7"
      ],
      "answer": 0,
      "explain": "Lá é o V de Ré."
    },
    {
      "id": "3.4-e3",
      "type": "quiz",
      "prompt": "O V7 de Fá maior é:",
      "options": [
        "Sol7",
        "Dó7",
        "Lá7",
        "Mi7"
      ],
      "answer": 1,
      "explain": "Dó7 resolve em Fá."
    },
    {
      "id": "3.4-e4",
      "type": "quiz",
      "prompt": "A cadência ii–V–I em Sol maior é:",
      "options": [
        "Am7 – D7 – G7M",
        "Dm7 – G7 – C7M",
        "Em7 – A7 – D7M",
        "Bm7 – E7 – A7M"
      ],
      "answer": 0,
      "explain": "Am7 é ii, D7 é V, G7M é I."
    },
    {
      "id": "3.4-e5",
      "type": "quiz",
      "prompt": "O acorde diminuto é construído por:",
      "options": [
        "Terças maiores",
        "Terças menores",
        "Quartas justas",
        "Quintas"
      ],
      "answer": 1,
      "explain": "Empilhamento simétrico de terças menores."
    },
    {
      "id": "3.4-e6",
      "type": "quiz",
      "prompt": "O mesmo desenho de dim7 se repete a cada:",
      "options": [
        "2 casas",
        "3 casas",
        "4 casas",
        "5 casas"
      ],
      "answer": 1,
      "explain": "Simetria de três semitons."
    },
    {
      "id": "3.4-e7",
      "type": "quiz",
      "prompt": "O dim7 é usado como:",
      "options": [
        "Tônica",
        "Passagem cromática",
        "Baixo pedal",
        "Acorde final"
      ],
      "answer": 1,
      "explain": "Preenche o caminho entre dois acordes."
    },
    {
      "id": "3.4-e8",
      "type": "quiz",
      "prompt": "Para preparar Lá menor em Dó maior, o dominante é:",
      "options": [
        "E7",
        "A7",
        "D7",
        "B7"
      ],
      "answer": 0,
      "explain": "E7 é o V de Lá."
    },
    {
      "id": "3.4-e9",
      "type": "quiz",
      "prompt": "O V7 do V em Dó maior é:",
      "options": [
        "Ré7",
        "Sol7",
        "Lá7",
        "Mi7"
      ],
      "answer": 0,
      "explain": "D7 prepara G7."
    },
    {
      "id": "3.4-e10",
      "type": "quiz",
      "prompt": "Uma cadência ii–V–I para Fá maior começa com:",
      "options": [
        "Gm7",
        "Am7",
        "Dm7",
        "Cm7"
      ],
      "answer": 0,
      "explain": "Gm7 é o ii de Fá."
    }
  ]
};
