// Módulo 3.2 — Drop 2 e Drop 3 voicings
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "3.2",
  "part": 3,
  "title": "Drop 2 e Drop 3 voicings",
  "tagline": "As aberturas que mantêm o acorde claro em instrumentos de cordas.",
  "minutes": 40,
  "image": "/images/m-3.2.jpg",
  "imageAlt": "Acordes abertos distribuídos em grupos de quatro cordas",
  "goals": [
    "Explicar o que é \"dropar\" uma voz",
    "Montar Drop 2 nas cordas 4-3-2-1 e Drop 3 nas cordas 6-4-3-2",
    "Escolher a abertura pela tessitura desejada"
  ],
  "sections": [
    {
      "h": "O que significa dropar",
      "p": [
        "Um acorde fechado empilha as quatro notas na ordem mais próxima possível: Dó, Mi, Sol, Si. \"Dropar\" uma voz significa descer uma dessas notas uma oitava. No Drop 2, desce a segunda nota a partir do topo (o Sol); no Drop 3, desce a terceira (o Mi).",
        "O resultado é um acorde mais aberto, com as notas distribuídas por um alcance maior — exatamente o que um instrumento de cordas precisa para não soar embolado nos graves."
      ],
      "visual": {
        "type": "chords",
        "caption": "Cmaj7 em Drop 2 (cordas 4-3-2-1) e em Drop 3 (6-4-3-2).",
        "chords": [
          {
            "name": "Drop 2",
            "frets": [
              "x",
              "x",
              10,
              12,
              12,
              12
            ],
            "baseFret": 10
          },
          {
            "name": "Drop 3",
            "frets": [
              8,
              "x",
              5,
              9,
              12,
              "x"
            ],
            "baseFret": 5
          }
        ]
      }
    },
    {
      "h": "Grupos de quatro cordas",
      "p": [
        "O Drop 2 se distribui em quatro grupos: 6-5-4-3, 5-4-3-2, 4-3-2-1 e 3-2-1 (com uma nota dobrada). O Drop 3 usa 6-4-3-2 e 5-3-2-1, pulando sempre uma corda entre o baixo e as três vozes superiores.",
        "Como o desenho é fixo, o mesmo shape transposto gera o acorde em qualquer tom. São quatro shapes por tipo de acorde, um para cada grupo de cordas."
      ]
    },
    {
      "h": "Escolha pela tessitura",
      "p": [
        "Drop 3 tem o baixo mais grave, ideal para acompanhar sozinho ou marcar a fundamental. Drop 2 fica no registro médio, perfeito para quartetos e para não competir com o baixo do contrabaixo.",
        "Em chord melody, o Drop 2 costuma ser a base: a melodia na 1ª corda e o acorde abaixo dela."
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
        "fret": 12,
        "label": "G"
      },
      {
        "string": 2,
        "fret": 12,
        "label": "B"
      },
      {
        "string": 1,
        "fret": 12,
        "label": "E"
      }
    ],
    "practice": [
      "Toque o Drop 2 de Cmaj7 e depois o mesmo acorde fechado, comparando a abertura.",
      "Transponha um Drop 2 por todas as 12 tonalidades na mesma região.",
      "Toque a mesma progressão com Drop 2 e com Drop 3 para ouvir a tessitura."
    ]
  },
  "exercises": [
    {
      "id": "3.2-a",
      "type": "quiz",
      "prompt": "No Drop 2, qual voz é abaixada uma oitava?",
      "options": [
        "A mais grave",
        "A segunda a partir do topo",
        "A terça",
        "A fundamental"
      ],
      "answer": 1,
      "explain": "Drop 2 desce a segunda nota a partir do topo. Drop 3 desce a terceira. Drop 2 & 4 desce duas vozes."
    },
    {
      "id": "3.2-b",
      "type": "quiz",
      "prompt": "Quais cordas formam o Drop 3 na sua versão mais grave?",
      "options": [
        "4-3-2-1",
        "6-5-4-3",
        "6-4-3-2",
        "5-4-3-2"
      ],
      "answer": 2,
      "explain": "6-4-3-2: o baixo na 6ª corda, uma corda pulada (a 5ª) e as três vozes superiores. Essa corda vazia é o que dá clareza ao registro grave."
    },
    {
      "id": "3.2-c",
      "type": "fret",
      "prompt": "No Drop 2 de Cmaj7 (x x 10 12 12 12), clique na nota mais grave do acorde na 4ª corda.",
      "targets": [
        {
          "string": 4,
          "fret": 10
        }
      ],
      "hint": "A nota mais grave desse voicing é o Dó.",
      "explain": "A 10ª casa da 4ª corda é Dó — a fundamental. No Drop 2 de Cmaj7 essa nota fica na 4ª corda, acima da região dos bordões."
    },
    {
      "id": "3.2-d",
      "type": "quiz",
      "prompt": "Por que os voicings abertos evitam embolar o som?",
      "options": [
        "Porque usam menos notas",
        "Porque distribuem as vozes por um alcance maior",
        "Porque omitem a fundamental",
        "Porque são tocados mais forte"
      ],
      "answer": 1,
      "explain": "Com as vozes espalhadas, as frequências graves não se acumulam na mesma faixa e cada nota mantém sua identidade."
    }
  ],
  "exam": [
    {
      "id": "3.2-e1",
      "type": "quiz",
      "prompt": "No Drop 2, desce-se uma oitava:",
      "options": [
        "A voz mais grave",
        "A segunda voz a partir do topo",
        "A terceira voz",
        "A fundamental"
      ],
      "answer": 1,
      "explain": "Drop 2 desce a segunda voz do topo."
    },
    {
      "id": "3.2-e2",
      "type": "quiz",
      "prompt": "No Drop 3, desce-se uma oitava:",
      "options": [
        "A segunda voz",
        "A terceira voz a partir do topo",
        "A mais aguda",
        "A quinta"
      ],
      "answer": 1,
      "explain": "Drop 3 desce a terceira voz."
    },
    {
      "id": "3.2-e3",
      "type": "quiz",
      "prompt": "O Drop 2 na versão aguda usa as cordas:",
      "options": [
        "6-5-4-3",
        "4-3-2-1",
        "6-4-3-2",
        "5-3-2-1"
      ],
      "answer": 1,
      "explain": "As quatro cordas mais agudas: 4ª, 3ª, 2ª e 1ª."
    },
    {
      "id": "3.2-e4",
      "type": "quiz",
      "prompt": "O Drop 3 na versão grave usa as cordas:",
      "options": [
        "6-4-3-2",
        "4-3-2-1",
        "6-5-4-3",
        "5-4-3-2"
      ],
      "answer": 0,
      "explain": "Baixo na 6ª, pulando a 5ª."
    },
    {
      "id": "3.2-e5",
      "type": "quiz",
      "prompt": "A principal razão para abrir os voicings é:",
      "options": [
        "Tocar mais forte",
        "Evitar embolar o registro grave",
        "Usar menos dedos",
        "Aumentar o volume"
      ],
      "answer": 1,
      "explain": "As vozes ficam distribuídas por um alcance maior."
    },
    {
      "id": "3.2-e6",
      "type": "quiz",
      "prompt": "O Drop 2 costuma ficar no registro:",
      "options": [
        "Grave",
        "Médio",
        "Agudo extremo",
        "Abaixo da 6ª corda"
      ],
      "answer": 1,
      "explain": "Registro médio, ideal para não competir com o baixo."
    },
    {
      "id": "3.2-e7",
      "type": "quiz",
      "prompt": "O Drop 3 se destaca por ter:",
      "options": [
        "O baixo mais grave",
        "Mais notas",
        "Somente notas agudas",
        "Um baixo invertido"
      ],
      "answer": 0,
      "explain": "A fundamental fica na 6ª ou 5ª corda."
    },
    {
      "id": "3.2-e8",
      "type": "quiz",
      "prompt": "Um voicing de quatro notas (como o Drop 2) tem quantas inversões?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 2,
      "explain": "Quatro: uma para cada nota no topo do acorde."
    },
    {
      "id": "3.2-e9",
      "type": "quiz",
      "prompt": "Em chord melody, a base costuma ser:",
      "options": [
        "Drop 3",
        "Drop 2 com a melodia na 1ª corda",
        "Cluster",
        "Quartal"
      ],
      "answer": 1,
      "explain": "Melodia no topo e acorde abaixo."
    },
    {
      "id": "3.2-e10",
      "type": "quiz",
      "prompt": "Transpor um shape de drop voicing significa:",
      "options": [
        "Mudar a qualidade do acorde",
        "Tocar o mesmo desenho em outra casa",
        "Trocar as cordas",
        "Mudar a afinação"
      ],
      "answer": 1,
      "explain": "O desenho é fixo; só a região muda."
    }
  ]
};
