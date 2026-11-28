// Módulo 4.1 — Modos gregos e escalas alteradas no braço
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "4.1",
  "part": 4,
  "title": "Modos gregos e escalas alteradas no braço",
  "tagline": "Sete cores sobre a mesma escala, mais as simétricas que abrem o som.",
  "minutes": 50,
  "image": "/images/m-4.1.jpg",
  "imageAlt": "Sete cores diferentes distribuídas sobre as casas do braço",
  "goals": [
    "Tocar os sete modos a partir dos graus da escala maior",
    "Reconhecer a nota característica de cada modo",
    "Aplicar tons inteiros, diminuta e alterada sobre tétrades"
  ],
  "sections": [
    {
      "h": "Sete modos, uma escala",
      "p": [
        "Os modos gregos são a mesma escala maior começando em graus diferentes. Em Dó: Jônio (Dó), Dórico (Ré), Frígio (Mi), Lídio (Fá), Mixolídio (Sol), Eólio (Lá) e Lócrio (Si). O que muda não são as notas, mas o centro tonal — e com ele a cor de cada intervalo.",
        "Cada modo tem uma nota característica: o Dórico tem a sexta maior sobre a terça menor; o Lídio tem a quarta aumentada; o Mixolídio tem a sétima menor. São essas notas que você deve mirar ao improvisar."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Sol mixolídio na 6ª corda: o Fá natural (♭7) é a nota característica.",
        "marks": [
          {
            "string": 6,
            "fret": 3,
            "label": "G"
          },
          {
            "string": 6,
            "fret": 5,
            "label": "A"
          },
          {
            "string": 6,
            "fret": 7,
            "label": "B"
          },
          {
            "string": 6,
            "fret": 8,
            "label": "C"
          },
          {
            "string": 6,
            "fret": 10,
            "label": "D"
          },
          {
            "string": 6,
            "fret": 12,
            "label": "E"
          },
          {
            "string": 5,
            "fret": 1,
            "label": "F♭7"
          }
        ]
      }
    },
    {
      "h": "Escalas simétricas",
      "p": [
        "A escala de tons inteiros divide a oitava em seis tons iguais: Dó, Ré, Mi, Fá♯, Sol♯, Lá♯. Não tem centro fixo — serve para criar suspensão, geralmente sobre acordes dominantes aumentados.",
        "A diminuta (tom–semitom) alterna dois intervalos e gera o som de tensão usado sobre dominantes. A alterada, sétimo modo do menor melódico, contém todas as tensões alteradas (♭9, ♯9, ♭5, ♯5) e é a escolha padrão sobre V7 alt."
      ],
      "list": [
        "Tons inteiros: simétrica, 2 casas por grau",
        "Diminuta: tom–semitom–tom–semitom",
        "Alterada: ♭9, ♯9, ♭5, ♯5 sobre o dominante"
      ]
    },
    {
      "h": "Modos sobre tétrades",
      "p": [
        "A forma mais prática de aplicar modos é associá-los a um acorde: Dm7 pede Dórico; G7 pede Mixolídio ou alterada; Cmaj7 pede Jônio ou Lídio; Fmaj7♯11 pede Lídio.",
        "Toque o arpejo da tétrade e, em volta dele, o modo correspondente. O ouvido aprende a relação entre acorde e escala mais rápido do que decorando posições isoladas."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 6,
        "fret": 3,
        "label": "G"
      },
      {
        "string": 6,
        "fret": 7,
        "label": "B"
      },
      {
        "string": 6,
        "fret": 10,
        "label": "D"
      },
      {
        "string": 5,
        "fret": 1,
        "label": "♭7"
      }
    ],
    "practice": [
      "Toque a escala de Sol mixolídio destacando o Fá natural.",
      "Compare Dórico e Eólio na mesma tônica, ouvindo a sexta.",
      "Improvisse duas frases: uma com a escala alterada, outra com tons inteiros."
    ]
  },
  "exercises": [
    {
      "id": "4.1-a",
      "type": "quiz",
      "prompt": "Qual modo é uma escala menor com sexta maior?",
      "options": [
        "Frígio",
        "Dórico",
        "Eólio",
        "Lócrio"
      ],
      "answer": 1,
      "explain": "O Dórico tem terça menor e sexta maior (1, 2, ♭3, 4, 5, 6, ♭7). É o som de \"So What\" e de boa parte do samba-jazz."
    },
    {
      "id": "4.1-b",
      "type": "input",
      "prompt": "Qual modo começa no IV grau da escala maior?",
      "placeholder": "Ex.: Dórico",
      "answer": "Lídio",
      "accept": [
        "lidio",
        "lídio"
      ],
      "explain": "O Lídio é o quarto modo. Sua quarta aumentada é a nota que produz o som flutuante típico de temas como \"Blue in Green\"."
    },
    {
      "id": "4.1-c",
      "type": "fret",
      "prompt": "Clique na nota característica do Sol mixolídio — o Fá (♭7) — na 5ª corda.",
      "targets": [
        {
          "string": 5,
          "fret": 8
        }
      ],
      "hint": "A 5ª corda solta é Lá; desça até Fá.",
      "explain": "Fá na 8ª casa da 5ª corda. Sobre um acorde de G7, essa nota é a sétima menor — a mesma que define o dominante."
    },
    {
      "id": "4.1-d",
      "type": "quiz",
      "prompt": "A escala alterada é o sétimo modo de qual escala?",
      "options": [
        "Menor harmônica",
        "Menor melódica",
        "Maior",
        "Diminuta"
      ],
      "answer": 1,
      "explain": "A alterada (superlócria) é o 7º modo do menor melódico. Contém ♭9, ♯9, ♭5 e ♯5 — todas as tensões de um V7alt."
    }
  ],
  "exam": [
    {
      "id": "4.1-e1",
      "type": "quiz",
      "prompt": "O modo Dórico é uma escala menor com:",
      "options": [
        "Sexta menor",
        "Sexta maior",
        "Quarta aumentada",
        "Sétima maior"
      ],
      "answer": 1,
      "explain": "Terça menor + sexta maior."
    },
    {
      "id": "4.1-e2",
      "type": "quiz",
      "prompt": "O modo Lídio tem como nota característica:",
      "options": [
        "A quarta aumentada",
        "A sétima menor",
        "A segunda menor",
        "A quinta diminuta"
      ],
      "answer": 0,
      "explain": "Quarta aumentada sobre a tônica."
    },
    {
      "id": "4.1-e3",
      "type": "quiz",
      "prompt": "O Mixolídio é o modo que começa no:",
      "options": [
        "2º grau",
        "4º grau",
        "5º grau",
        "7º grau"
      ],
      "answer": 2,
      "explain": "Quinto modo da escala maior."
    },
    {
      "id": "4.1-e4",
      "type": "quiz",
      "prompt": "O Frígio tem como característica:",
      "options": [
        "A segunda menor",
        "A sexta maior",
        "A sétima maior",
        "A quarta aumentada"
      ],
      "answer": 0,
      "explain": "♭2 dá o som frígio."
    },
    {
      "id": "4.1-e5",
      "type": "quiz",
      "prompt": "O Eólio equivale a:",
      "options": [
        "Escala maior",
        "Menor natural",
        "Menor harmônica",
        "Tons inteiros"
      ],
      "answer": 1,
      "explain": "Sexto modo = menor natural."
    },
    {
      "id": "4.1-e6",
      "type": "quiz",
      "prompt": "O Jônio é o:",
      "options": [
        "Primeiro modo, a própria escala maior",
        "Sétimo modo",
        "Quinto modo",
        "Terceiro modo"
      ],
      "answer": 0,
      "explain": "Modo de Dó na escala de Dó."
    },
    {
      "id": "4.1-e7",
      "type": "quiz",
      "prompt": "O Lócrio tem como característica:",
      "options": [
        "Quinta diminuta",
        "Quarta aumentada",
        "Sétima maior",
        "Sexta menor"
      ],
      "answer": 0,
      "explain": "Sétimo modo, com ♭5."
    },
    {
      "id": "4.1-e8",
      "type": "quiz",
      "prompt": "No Sol mixolídio, a nota característica é:",
      "options": [
        "Fá (♭7)",
        "Fá♯ (7M)",
        "Dó♯",
        "Lá♭"
      ],
      "answer": 0,
      "explain": "A sétima menor define o dominante."
    },
    {
      "id": "4.1-e9",
      "type": "quiz",
      "prompt": "A escala alterada é o sétimo modo de qual escala?",
      "options": [
        "Menor harmônica",
        "Menor melódica",
        "Maior",
        "Diminuta"
      ],
      "answer": 1,
      "explain": "Também chamada superlócria."
    },
    {
      "id": "4.1-e10",
      "type": "quiz",
      "prompt": "A escala de tons inteiros divide a oitava em:",
      "options": [
        "Cinco tons",
        "Seis tons",
        "Sete semitons",
        "Doze tons"
      ],
      "answer": 1,
      "explain": "Seis intervalos de um tom."
    }
  ]
};
