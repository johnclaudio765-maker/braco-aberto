// Módulo 1.1 — Anatomia do braço e afinação
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "1.1",
  "part": 1,
  "title": "Anatomia do braço e afinação",
  "tagline": "As seis cordas, a numeração das casas e o que o capotraste faz com tudo isso.",
  "minutes": 25,
  "image": "/images/m-1.1.jpg",
  "imageAlt": "Mãos afinando um violão acústico pela cabeça do instrumento",
  "goals": [
    "Nomear as seis cordas soltas na ordem em que se contam",
    "Diferenciar a região dos bordões da região das primas",
    "Explicar como o capotraste desloca todas as notas do braço"
  ],
  "sections": [
    {
      "h": "Seis cordas, dois mundos",
      "p": [
        "O violão tem seis cordas afinadas, do grave para o agudo, em Mi, Lá, Ré, Sol, Si e Mi — escritas E, A, D, G, B, E. A contagem oficial, porém, começa na mais aguda: a 1ª corda é o Mi agudo e a 6ª é o Mi grave. É por isso que a ordem falada \"E–B–G–D–A–E\" parece invertida em relação ao som.",
        "As três cordas mais grossas (6ª, 5ª e 4ª) formam os bordões: são a base grave do acompanhamento. As três mais finas (3ª, 2ª e 1ª) são as primas, onde vivem as melodias e os acordes pequenos."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Cordas soltas: a 6ª é o Mi grave, a 1ª é o Mi agudo.",
        "marks": [
          {
            "string": 1,
            "fret": 0,
            "label": "E"
          },
          {
            "string": 2,
            "fret": 0,
            "label": "B"
          },
          {
            "string": 3,
            "fret": 0,
            "label": "G"
          },
          {
            "string": 4,
            "fret": 0,
            "label": "D"
          },
          {
            "string": 5,
            "fret": 0,
            "label": "A"
          },
          {
            "string": 6,
            "fret": 0,
            "label": "E"
          }
        ]
      }
    },
    {
      "h": "Casas: o mapa que começa na pestana",
      "p": [
        "A pestana é a peça clara no início do braço, onde as cordas passam antes de encontrar o primeiro traste. A casa 1 é o espaço entre a pestana e o primeiro traste; a casa 2 fica entre o primeiro e o segundo traste, e assim por diante até o corpo do instrumento.",
        "O espaço de uma casa para a seguinte é sempre um semitom. Andar doze casas a partir de uma corda solta devolve a mesma nota, uma oitava acima — por isso a casa 12 costuma ter dois marcadores."
      ]
    },
    {
      "h": "Capotraste: o braço inteiro sobe de tom",
      "p": [
        "O capotraste é um prendedor que aperta todas as cordas contra um traste, funcionando como uma pestana móvel. Prender o capotraste na 2ª casa sobe tudo um tom: as formas de Mi maior passam a soar Fá sustenido maior, as de Lá maior passam a soar Si maior.",
        "A grande vantagem é manter os acordes abertos que você já conhece. A desvantagem é perder as notas graves abaixo dele — e, por isso, vale conferir se a música não depende de bordões soltos."
      ],
      "list": [
        "Capotraste na 1ª casa: tudo sobe um semitom",
        "Capotraste na 2ª casa: tudo sobe um tom",
        "Capotraste na 5ª casa: tudo sobe uma quarta justa"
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
        "fret": 0,
        "label": "A"
      },
      {
        "string": 4,
        "fret": 0,
        "label": "D"
      },
      {
        "string": 3,
        "fret": 0,
        "label": "G"
      },
      {
        "string": 2,
        "fret": 0,
        "label": "B"
      },
      {
        "string": 1,
        "fret": 0,
        "label": "E"
      }
    ],
    "practice": [
      "Toque uma corda solta de cada vez, dizendo o nome dela em voz alta antes do som.",
      "Conte as casas com o dedo indicador da mão direita da pestana até a 12ª casa e volte.",
      "Prenda o capotraste na 2ª casa e refaça as formas de Mi, Lá e Ré, conferindo o tom novo."
    ]
  },
  "exercises": [
    {
      "id": "1.1-a",
      "type": "quiz",
      "prompt": "Na afinação padrão, qual é a ordem das cordas da 6ª para a 1ª?",
      "options": [
        "E – A – D – G – B – E",
        "E – B – G – D – A – E",
        "A – D – G – B – E – A",
        "E – A – D – G – D – E"
      ],
      "answer": 0,
      "explain": "Da mais grave para a mais aguda: Mi, Lá, Ré, Sol, Si, Mi (E, A, D, G, B, E). Escrever \"E–B–G–D–A–E\" é correto apenas se você estiver contando da 1ª corda para a 6ª."
    },
    {
      "id": "1.1-b",
      "type": "input",
      "prompt": "Qual é a nota da 2ª corda solta? (nome da nota)",
      "placeholder": "Ex.: Lá",
      "answer": "Si",
      "accept": [
        "B",
        "si natural"
      ],
      "explain": "A 2ª corda é o Si (B). Ela é a única corda cuja afinação quebra o padrão de quartas do braço — e isso muda tudo no módulo 2.2."
    },
    {
      "id": "1.1-c",
      "type": "quiz",
      "prompt": "Você prende o capotraste na 2ª casa e faz a forma de Mi maior. Qual acorde passa a soar?",
      "options": [
        "Fá maior",
        "Fá sustenido maior",
        "Sol maior",
        "Ré maior"
      ],
      "answer": 1,
      "explain": "Duas casas acima de Mi está Fá sustenido. O capotraste na 2ª casa transpõe todas as formas um tom acima."
    },
    {
      "id": "1.1-d",
      "type": "fret",
      "prompt": "Clique na casa 12 da 1ª corda — a oitava da corda solta.",
      "targets": [
        {
          "string": 1,
          "fret": 12
        }
      ],
      "hint": "A casa 7 também repete a nota, uma oitava não: ali temos uma oitava acima da corda solta apenas na casa 12.",
      "explain": "A casa 12 é a metade exata do comprimento vibrante da corda: a nota volta a ser Mi, uma oitava acima. As casas 5 e 7 produzem outros intervalos (quarta e quinta), não a oitava."
    }
  ],
  "exam": [
    {
      "id": "1.1-e1",
      "type": "quiz",
      "prompt": "Na contagem oficial, qual é a 1ª corda do violão?",
      "options": [
        "Mi agudo",
        "Mi grave",
        "Lá",
        "Si"
      ],
      "answer": 0,
      "explain": "A contagem começa pela corda mais aguda: a 1ª é o Mi agudo."
    },
    {
      "id": "1.1-e2",
      "type": "quiz",
      "prompt": "Qual é a nota da 6ª corda solta?",
      "options": [
        "Lá",
        "Ré",
        "Mi",
        "Sol"
      ],
      "answer": 2,
      "explain": "A 6ª corda é o Mi grave (E2)."
    },
    {
      "id": "1.1-e3",
      "type": "quiz",
      "prompt": "As cordas chamadas de bordões são:",
      "options": [
        "1ª, 2ª e 3ª",
        "6ª, 5ª e 4ª",
        "3ª, 2ª e 1ª",
        "Apenas a 6ª"
      ],
      "answer": 1,
      "explain": "Bordões são as três mais graves; primas, as três mais agudas."
    },
    {
      "id": "1.1-e4",
      "type": "quiz",
      "prompt": "As primas são as cordas:",
      "options": [
        "6ª, 5ª e 4ª",
        "5ª, 4ª e 3ª",
        "3ª, 2ª e 1ª",
        "Apenas a 1ª"
      ],
      "answer": 2,
      "explain": "Primas: 3ª (Sol), 2ª (Si) e 1ª (Mi agudo)."
    },
    {
      "id": "1.1-e5",
      "type": "quiz",
      "prompt": "A casa 1 é o espaço que fica:",
      "options": [
        "Antes da pestana, fora do braço",
        "Logo depois da pestana, antes do 1º traste",
        "Entre o 2º e o 3º traste",
        "Depois da 12ª casa"
      ],
      "answer": 1,
      "explain": "A numeração começa na pestana: a casa 1 é o primeiro espaço do braço, entre a pestana e o 1º traste."
    },
    {
      "id": "1.1-e6",
      "type": "quiz",
      "prompt": "Uma oitava no braço corresponde a quantas casas?",
      "options": [
        "7",
        "10",
        "12",
        "14"
      ],
      "answer": 2,
      "explain": "Doze semitons = uma oitava."
    },
    {
      "id": "1.1-e7",
      "type": "quiz",
      "prompt": "Capotraste na 2ª casa e forma de Lá maior produzem qual acorde?",
      "options": [
        "Dó maior",
        "Si maior",
        "Ré maior",
        "Sol maior"
      ],
      "answer": 1,
      "explain": "Lá + 1 tom = Si. O capotraste na 2ª casa sobe tudo um tom."
    },
    {
      "id": "1.1-e8",
      "type": "quiz",
      "prompt": "Capotraste na 3ª casa e forma de Mi maior produzem qual acorde?",
      "options": [
        "Fá maior",
        "Sol maior",
        "Lá maior",
        "Si maior"
      ],
      "answer": 1,
      "explain": "Mi + 3 semitons = Sol."
    },
    {
      "id": "1.1-e9",
      "type": "quiz",
      "prompt": "Qual é a nota da 2ª corda solta?",
      "options": [
        "Si",
        "Sol",
        "Ré",
        "Mi"
      ],
      "answer": 0,
      "explain": "A 2ª corda é o Si (B)."
    },
    {
      "id": "1.1-e10",
      "type": "quiz",
      "prompt": "Qual é a nota da 5ª corda solta?",
      "options": [
        "Mi",
        "Lá",
        "Ré",
        "Si"
      ],
      "answer": 1,
      "explain": "A 5ª corda é o Lá (A2)."
    }
  ]
};
