// Módulo 4.3 — Acordes quartais, clusters e cordas soltas
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "4.3",
  "part": 4,
  "title": "Acordes quartais, clusters e cordas soltas",
  "tagline": "Empilhamentos de quarta, segundas vizinhas e ressonância aberta.",
  "minutes": 45,
  "image": "/images/m-4.3.jpg",
  "imageAlt": "Acorde moderno formado por quartas, com cordas soltas ressoando",
  "goals": [
    "Construir acordes por quartas justas",
    "Usar clusters de segunda para tensão controlada",
    "Combinar notas presas com cordas soltas"
  ],
  "sections": [
    {
      "h": "Harmonia por quartas",
      "p": [
        "Em vez de empilhar terças, empilhe quartas: Dó, Fá, Si♭, Mi♭. O resultado não tem terça, portanto não é maior nem menor — é ambíguo, suspenso, moderno.",
        "Esse som aparece no jazz modal (McCoy Tyner), na MPB de Egberto Gismonti e em trilhas de cinema. No violão, o desenho é confortável: as quartas caem quase sempre na mesma casa ou uma acima."
      ],
      "visual": {
        "type": "chords",
        "caption": "Empilhamento de quartas: Dó–Fá–Si♭–Mi♭ nas cordas 4 a 1.",
        "chords": [
          {
            "name": "quartal",
            "frets": [
              "x",
              "x",
              10,
              10,
              11,
              11
            ],
            "baseFret": 10
          }
        ]
      }
    },
    {
      "h": "Clusters",
      "p": [
        "Cluster é um grupo de notas vizinhas, separadas por semitom ou tom. Dó e Ré juntos, ou Dó, Ré e Mi♭, produzem atrito deliberado — usado como cor, não como acorde funcional.",
        "No violão, clusters funcionam melhor no registro médio-agudo; nos bordões eles embolam. Use-os como pincelada, não como base harmônica."
      ]
    },
    {
      "h": "Cordas soltas como pedal",
      "p": [
        "Deixar Mi agudo ou Si solto soar sob acordes deslocados cria uma ressonância que nenhum acorde fechado reproduz. É o truque por trás de voicings como F/G, C/D e Am7(add9).",
        "Ao compor, tente manter uma corda solta como pedal e mova apenas as notas presas. O resultado soa maior do que o violão é."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 4,
        "fret": 10,
        "label": "C"
      },
      {
        "string": 3,
        "fret": 10,
        "label": "F"
      },
      {
        "string": 2,
        "fret": 11,
        "label": "B♭"
      },
      {
        "string": 1,
        "fret": 11,
        "label": "E♭"
      }
    ],
    "practice": [
      "Empilhe quartas a partir de três notas diferentes e ouça a ambiguidade.",
      "Toque um cluster de duas notas vizinhas e resolva em um acorde estável.",
      "Mantenha o Mi agudo solto enquanto move o acorde abaixo."
    ]
  },
  "exercises": [
    {
      "id": "4.3-a",
      "type": "quiz",
      "prompt": "Um acorde construído por quartas justas a partir de Dó tem quais notas?",
      "options": [
        "Dó–Mi–Sol–Si",
        "Dó–Fá–Si♭–Mi♭",
        "Dó–Ré–Mi–Fá",
        "Dó–Sol–Ré–Lá"
      ],
      "answer": 1,
      "explain": "Quartas justas sobre Dó: Dó, Fá, Si♭, Mi♭. Sem terça, o acorde não é maior nem menor — daí sua ambiguidade modal."
    },
    {
      "id": "4.3-b",
      "type": "fret",
      "prompt": "No voicing quartal (x x 10 10 11 11), clique na nota mais aguda na 1ª corda.",
      "targets": [
        {
          "string": 1,
          "fret": 11
        }
      ],
      "hint": "Mi♭ na 1ª corda.",
      "explain": "A 11ª casa da 1ª corda é Mi♭, a quarta acima de Si♭. O empilhamento de quartas se repete a cada corda com deslocamento mínimo."
    },
    {
      "id": "4.3-c",
      "type": "quiz",
      "prompt": "O que é um cluster?",
      "options": [
        "Um acorde com mais de seis notas",
        "Notas vizinhas separadas por semitom ou tom",
        "Um acorde invertido",
        "Uma escala de tons inteiros"
      ],
      "answer": 1,
      "explain": "Cluster é agrupamento de notas próximas. A dissonância é intencional e funciona como cor, geralmente no registro médio-agudo."
    },
    {
      "id": "4.3-d",
      "type": "quiz",
      "prompt": "Qual é a vantagem de manter uma corda solta em um voicing?",
      "options": [
        "Facilita a pestana",
        "Acrescenta ressonância e brilho",
        "Deixa o acorde mais grave",
        "Permite tocar mais rápido"
      ],
      "answer": 1,
      "explain": "A corda solta vibra livremente e por simpatia com as outras, criando um som aberto que valoriza a harmonia."
    }
  ],
  "exam": [
    {
      "id": "4.3-e1",
      "type": "quiz",
      "prompt": "Empilhando quartas justas a partir de Dó, temos:",
      "options": [
        "Dó, Mi, Sol, Si",
        "Dó, Fá, Si♭, Mi♭",
        "Dó, Ré, Mi, Fá",
        "Dó, Sol, Ré, Lá"
      ],
      "answer": 1,
      "explain": "Quartas justas sobre Dó."
    },
    {
      "id": "4.3-e2",
      "type": "quiz",
      "prompt": "O acorde quartal não tem:",
      "options": [
        "Fundamental",
        "Quinta",
        "Terça",
        "Sétima"
      ],
      "answer": 2,
      "explain": "Sem terça, não é maior nem menor."
    },
    {
      "id": "4.3-e3",
      "type": "quiz",
      "prompt": "Por isso, o acorde quartal é:",
      "options": [
        "Maior",
        "Menor",
        "Nem maior nem menor",
        "Diminuto"
      ],
      "answer": 2,
      "explain": "A ausência da terça cria ambiguidade."
    },
    {
      "id": "4.3-e4",
      "type": "quiz",
      "prompt": "Cluster é:",
      "options": [
        "Notas vizinhas separadas por semitom ou tom",
        "Um acorde com sétima",
        "Uma escala de cinco notas",
        "Uma inversão"
      ],
      "answer": 0,
      "explain": "Agrupamento de notas próximas."
    },
    {
      "id": "4.3-e5",
      "type": "quiz",
      "prompt": "Clusters funcionam melhor no registro:",
      "options": [
        "Grave",
        "Médio-agudo",
        "Abaixo da 6ª corda",
        "Em qualquer um"
      ],
      "answer": 1,
      "explain": "Nos bordões eles embolam."
    },
    {
      "id": "4.3-e6",
      "type": "quiz",
      "prompt": "A harmonia quartal é comum em:",
      "options": [
        "Jazz modal e MPB",
        "Rock dos anos 50",
        "Música barroca",
        "Valsa"
      ],
      "answer": 0,
      "explain": "McCoy Tyner, Gismonti, trilhas."
    },
    {
      "id": "4.3-e7",
      "type": "quiz",
      "prompt": "A quarta justa tem quantos semitons?",
      "options": [
        "4",
        "5",
        "6",
        "7"
      ],
      "answer": 1,
      "explain": "Cinco semitons."
    },
    {
      "id": "4.3-e8",
      "type": "quiz",
      "prompt": "Cordas soltas em um voicing acrescentam:",
      "options": [
        "Ressonância",
        "Volume apenas",
        "Sétima",
        "Terça"
      ],
      "answer": 0,
      "explain": "Elas vibram livremente e por simpatia."
    },
    {
      "id": "4.3-e9",
      "type": "quiz",
      "prompt": "Usar corda solta como pedal significa:",
      "options": [
        "Manter a mesma nota soando enquanto a harmonia muda",
        "Tocar só notas soltas",
        "Afrouxar a corda",
        "Tocar mais forte"
      ],
      "answer": 0,
      "explain": "Pedal é nota fixa sob harmonia móvel."
    },
    {
      "id": "4.3-e10",
      "type": "quiz",
      "prompt": "Empilhando quartas a partir de Ré, temos:",
      "options": [
        "Ré, Sol, Dó, Fá",
        "Ré, Fá, Lá, Dó",
        "Ré, Mi, Fá♯, Sol",
        "Ré, Lá, Ré, Lá"
      ],
      "answer": 0,
      "explain": "Ré → Sol → Dó → Fá."
    }
  ]
};
