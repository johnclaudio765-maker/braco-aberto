// Módulo 2.4 — Escalas pentatônicas e blues
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "2.4",
  "part": 2,
  "title": "Escalas pentatônicas e blues",
  "tagline": "Cinco desenhos, a blue note e as articulações que dão voz à escala.",
  "minutes": 40,
  "image": "/images/m-2.4.jpg",
  "imageAlt": "Cinco caixas de escala pentatônica brilhando no braço",
  "goals": [
    "Tocar as cinco posições da pentatônica menor e maior",
    "Relacionar as posições com os desenhos CAGED",
    "Aplicar blue note, ligados, slides e vibrato"
  ],
  "sections": [
    {
      "h": "Cinco notas, cinco desenhos",
      "p": [
        "A pentatônica menor usa os graus 1, 3♭, 4, 5 e 7♭ da escala menor; a maior usa 1, 2, 3, 5 e 6. São cinco posições que se encaixam ao longo do braço, cada uma ligada a uma forma do CAGED: a posição da forma de Mi é a \"caixa 1\" da pentatônica menor.",
        "A pentatônica maior é a mesma escala da menor relativa, começando três casas abaixo. Aprender uma é aprender a outra."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Caixa 1 da pentatônica de Lá menor (5ª casa).",
        "marks": [
          {
            "string": 6,
            "fret": 5,
            "label": "A"
          },
          {
            "string": 6,
            "fret": 8,
            "label": "C"
          },
          {
            "string": 5,
            "fret": 5,
            "label": "D"
          },
          {
            "string": 5,
            "fret": 7,
            "label": "E"
          },
          {
            "string": 4,
            "fret": 5,
            "label": "G"
          },
          {
            "string": 4,
            "fret": 7,
            "label": "A"
          },
          {
            "string": 3,
            "fret": 5,
            "label": "C"
          },
          {
            "string": 3,
            "fret": 7,
            "label": "D"
          },
          {
            "string": 2,
            "fret": 5,
            "label": "E"
          },
          {
            "string": 2,
            "fret": 8,
            "label": "G"
          },
          {
            "string": 1,
            "fret": 5,
            "label": "A"
          },
          {
            "string": 1,
            "fret": 8,
            "label": "C"
          }
        ]
      }
    },
    {
      "h": "A blue note",
      "p": [
        "A escala de blues é a pentatônica menor com a quinta diminuta acrescentada — a blue note. Em Lá, é o Mi♭ (ou Ré♯), que fica entre a quarta e a quinta e cria aquela tensão que pede resolução.",
        "A blue note é usada de passagem, quase nunca como nota de repouso. Tocar Ré♯ e resolver em Mi é o gesto mais característico do blues."
      ]
    },
    {
      "h": "Articulações expressivas",
      "p": [
        "Ligado (hammer-on) é subir de nota sem palhetar: você martela o dedo na casa seguinte. Pull-off é o contrário, puxando o dedo para revelar a nota anterior. Slides deslizam entre casas, e o vibrato oscila a nota no lugar.",
        "A articulação é o que separa uma escala tocada de uma frase tocada. Sem ligados e vibrato, a pentatônica soa como exercício; com eles, soa como música."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 6,
        "fret": 5,
        "label": "A"
      },
      {
        "string": 6,
        "fret": 8,
        "label": "C"
      },
      {
        "string": 5,
        "fret": 7,
        "label": "E"
      },
      {
        "string": 4,
        "fret": 7,
        "label": "A"
      },
      {
        "string": 1,
        "fret": 5,
        "label": "A"
      }
    ],
    "practice": [
      "Toque a caixa 1 da pentatônica de Lá menor para cima e para baixo.",
      "Acrescente a blue note (Ré♯) e resolva em Mi.",
      "Pratique hammer-on, pull-off e vibrato em uma única corda."
    ]
  },
  "exercises": [
    {
      "id": "2.4-a",
      "type": "quiz",
      "prompt": "Quais graus formam a pentatônica menor?",
      "options": [
        "1, 2, 3, 5, 6",
        "1, 3♭, 4, 5, 7♭",
        "1, 3, 4, 5, 7",
        "1, 2, 4, 5, 7"
      ],
      "answer": 1,
      "explain": "A pentatônica menor é 1, 3♭, 4, 5, 7♭. A maior (1, 2, 3, 5, 6) é a mesma escala vista a partir da relativa maior."
    },
    {
      "id": "2.4-b",
      "type": "fret",
      "prompt": "Clique na blue note de Lá menor (Ré♯) na 5ª corda.",
      "targets": [
        {
          "string": 5,
          "fret": 6
        }
      ],
      "hint": "A quinta diminuta fica entre a quarta (Ré) e a quinta (Mi).",
      "explain": "Ré♯ (Mi♭) está na 6ª casa da 5ª corda, entre Ré e Mi. É a nota que transforma a pentatônica em escala de blues."
    },
    {
      "id": "2.4-c",
      "type": "quiz",
      "prompt": "O que é um hammer-on?",
      "options": [
        "Palhetar duas cordas ao mesmo tempo",
        "Subir de nota martelando o dedo da mão esquerda, sem nova palhetada",
        "Abafar a corda com a palma",
        "Deslizar o dedo entre duas casas"
      ],
      "answer": 1,
      "explain": "Hammer-on é o ligado ascendente: o dedo percute a corda e produz a nota sem palhetada. O descendente correspondente é o pull-off."
    },
    {
      "id": "2.4-d",
      "type": "quiz",
      "prompt": "A pentatônica maior é a mesma escala que a menor relativa, começando:",
      "options": [
        "Duas casas acima",
        "Três casas acima",
        "Três casas abaixo",
        "Uma oitava acima"
      ],
      "answer": 2,
      "explain": "A relativa maior está três casas abaixo da menor (ou, equivalentemente, a menor está três casas acima da maior). Lá menor ↔ Dó maior."
    }
  ],
  "exam": [
    {
      "id": "2.4-e1",
      "type": "quiz",
      "prompt": "Os graus da pentatônica menor são:",
      "options": [
        "1, 2, 3, 5, 6",
        "1, 3♭, 4, 5, 7♭",
        "1, 3, 4, 5, 7",
        "1, 2, 4, 5, 7"
      ],
      "answer": 1,
      "explain": "Cinco notas: 1, 3♭, 4, 5, 7♭."
    },
    {
      "id": "2.4-e2",
      "type": "quiz",
      "prompt": "Os graus da pentatônica maior são:",
      "options": [
        "1, 2, 3, 5, 6",
        "1, 3♭, 4, 5, 7♭",
        "1, 3, 5, 6, 7",
        "1, 2, 3, 4, 5"
      ],
      "answer": 0,
      "explain": "1, 2, 3, 5, 6."
    },
    {
      "id": "2.4-e3",
      "type": "quiz",
      "prompt": "A blue note da pentatônica menor fica entre:",
      "options": [
        "A fundamental e a segunda",
        "A terça e a quarta",
        "A quarta e a quinta",
        "A quinta e a sexta"
      ],
      "answer": 2,
      "explain": "É a ♭5 (mesma altura da #4), entre a quarta e a quinta."
    },
    {
      "id": "2.4-e4",
      "type": "quiz",
      "prompt": "A pentatônica maior relativa está quantas casas abaixo da menor?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 1,
      "explain": "Três casas abaixo."
    },
    {
      "id": "2.4-e5",
      "type": "quiz",
      "prompt": "Hammer-on é:",
      "options": [
        "Palhetar duas cordas",
        "Subir de nota martelando o dedo, sem nova palhetada",
        "Abafar a corda",
        "Deslizar entre casas"
      ],
      "answer": 1,
      "explain": "Ligado ascendente."
    },
    {
      "id": "2.4-e6",
      "type": "quiz",
      "prompt": "Pull-off é:",
      "options": [
        "Descer de nota puxando o dedo",
        "Tocar duas cordas juntas",
        "Um acorde de três notas",
        "Um harmônico"
      ],
      "answer": 0,
      "explain": "Ligado descendente."
    },
    {
      "id": "2.4-e7",
      "type": "quiz",
      "prompt": "A caixa 1 da pentatônica de Lá menor começa na casa:",
      "options": [
        "3",
        "5",
        "7",
        "8"
      ],
      "answer": 1,
      "explain": "Lá na 6ª corda, casa 5."
    },
    {
      "id": "2.4-e8",
      "type": "quiz",
      "prompt": "A blue note de Lá menor é:",
      "options": [
        "Dó",
        "Dó♯",
        "Ré♯",
        "Fá"
      ],
      "answer": 2,
      "explain": "Mi♭/Ré♯, entre a quarta e a quinta."
    },
    {
      "id": "2.4-e9",
      "type": "quiz",
      "prompt": "Vibrato é:",
      "options": [
        "Oscilar a nota no lugar",
        "Trocar de acorde",
        "Tocar mais forte",
        "Subir a afinação"
      ],
      "answer": 0,
      "explain": "Movimento que dá vida à nota."
    },
    {
      "id": "2.4-e10",
      "type": "quiz",
      "prompt": "A tônica da pentatônica maior de Dó na 6ª corda está na casa:",
      "options": [
        "3",
        "5",
        "8",
        "10"
      ],
      "answer": 2,
      "explain": "Dó na 6ª corda, casa 8."
    }
  ]
};
