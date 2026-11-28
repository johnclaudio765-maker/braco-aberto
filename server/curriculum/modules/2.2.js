// Módulo 2.2 — Intervalos no braço do violão
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "2.2",
  "part": 2,
  "title": "Intervalos no braço do violão",
  "tagline": "Distâncias visuais entre notas — e por que a corda Si muda o desenho.",
  "minutes": 35,
  "image": "/images/m-2.2.jpg",
  "imageAlt": "Dois pontos luminosos ligados por uma linha sobre o braço do violão",
  "goals": [
    "Reconhecer terças, quintas e oitavas pelo desenho no braço",
    "Compensar a corda Si em qualquer forma que atravesse a 2ª corda",
    "Saltar cordas para achar a mesma nota em outra região"
  ],
  "sections": [
    {
      "h": "Intervalos são distâncias contáveis",
      "p": [
        "Intervalo é a distância entre duas notas, medida em semitons: 2 semitons é segunda maior, 3 é terça menor, 4 é terça maior, 7 é quinta justa, 12 é oitava. No braço, isso vira desenho: a terça maior está quatro casas acima na corda seguinte, a quinta justa está na corda vizinha, duas casas acima."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "A partir de Sol na 6ª corda: terça (Si), quinta (Ré) e oitava (Sol).",
        "marks": [
          {
            "string": 6,
            "fret": 3,
            "label": "G"
          },
          {
            "string": 5,
            "fret": 2,
            "label": "B"
          },
          {
            "string": 5,
            "fret": 5,
            "label": "D"
          },
          {
            "string": 4,
            "fret": 5,
            "label": "G"
          },
          {
            "string": 3,
            "fret": 4,
            "label": "B"
          }
        ]
      }
    },
    {
      "h": "A corda Si e a compensação de uma casa",
      "p": [
        "Da 6ª para a 5ª, da 5ª para a 4ª e da 4ª para a 3ª, a diferença é de cinco casas — uma quarta justa. Da 3ª para a 2ª, porém, a diferença é de quatro casas, porque a 2ª corda é afinada em Si e não em Sol.",
        "Consequência prática: qualquer desenho que cruze a corda Si precisa ser deslocado uma casa para cima. É o motivo pelo qual a escala maior parece \"torta\" naquele ponto do braço."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Oitavas: 6ª→4ª (+2), 5ª→3ª (+2), 4ª→2ª (+3), 3ª→1ª (+3).",
        "marks": [
          {
            "string": 6,
            "fret": 3,
            "label": "G"
          },
          {
            "string": 4,
            "fret": 5,
            "label": "G"
          },
          {
            "string": 5,
            "fret": 3,
            "label": "C"
          },
          {
            "string": 3,
            "fret": 5,
            "label": "C"
          },
          {
            "string": 4,
            "fret": 5,
            "label": "G"
          },
          {
            "string": 2,
            "fret": 8,
            "label": "G"
          }
        ]
      }
    },
    {
      "h": "Saltando cordas",
      "p": [
        "Pular uma corda economiza deslocamento: a oitava de uma nota na 6ª corda está na 4ª, duas casas acima; a de uma nota na 5ª está na 3ª, duas casas acima. Da 4ª para a 2ª são três casas, e da 3ª para a 1ª também três.",
        "Esses atalhos são a base para montar voicings e para achar rapidamente uma nota repetida em outra região do braço, sem contar casa por casa."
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
        "string": 5,
        "fret": 5,
        "label": "D"
      },
      {
        "string": 4,
        "fret": 5,
        "label": "G"
      },
      {
        "string": 3,
        "fret": 4,
        "label": "B"
      }
    ],
    "practice": [
      "Ache a oitava de cinco notas diferentes usando o atalho de cordas.",
      "Toque uma terça maior e uma terça menor e compare o intervalo.",
      "Suba uma escala pela 3ª corda e refaça o mesmo desenho na 2ª, corrigindo uma casa."
    ]
  },
  "exercises": [
    {
      "id": "2.2-a",
      "type": "fret",
      "prompt": "Partindo de Lá na 5ª corda solta, clique na sua oitava na 3ª corda.",
      "targets": [
        {
          "string": 3,
          "fret": 2
        }
      ],
      "hint": "5ª → 3ª: duas casas acima.",
      "explain": "A oitava de uma nota da 5ª corda fica na 3ª corda, duas casas acima. Lá (5ª solta) → Lá na 3ª corda, casa 2."
    },
    {
      "id": "2.2-b",
      "type": "quiz",
      "prompt": "Por que a 2ª corda quebra o padrão de quartas do braço?",
      "options": [
        "Porque é a mais fina",
        "Porque é afinada em Si, um semitom abaixo de uma quarta justa",
        "Porque usa corda de nylon",
        "Porque soa uma oitava abaixo"
      ],
      "answer": 1,
      "explain": "Sol→Si é uma terça maior (4 semitons), e não uma quarta (5). Por isso os desenhos que cruzam a 2ª corda sobem uma casa."
    },
    {
      "id": "2.2-c",
      "type": "quiz",
      "prompt": "Uma terça maior acima de uma nota fica a quantos semitons?",
      "options": [
        "Dois",
        "Três",
        "Quatro",
        "Sete"
      ],
      "answer": 2,
      "explain": "Terça maior = 4 semitons (quatro casas na mesma corda). Terça menor = 3 semitons. A diferença de um semitom é o que separa maior de menor."
    },
    {
      "id": "2.2-d",
      "type": "fret",
      "prompt": "Clique na quinta justa de Mi (6ª corda solta), tocada na 5ª corda.",
      "targets": [
        {
          "string": 5,
          "fret": 2
        }
      ],
      "hint": "Quinta justa = sete semitons.",
      "explain": "Mi + 7 semitons = Si, que fica na 2ª casa da 5ª corda. A quinta justa aparece sempre duas casas acima da corda vizinha, mantendo a mesma numeração de casa."
    }
  ],
  "exam": [
    {
      "id": "2.2-e1",
      "type": "quiz",
      "prompt": "Uma terça maior corresponde a quantos semitons?",
      "options": [
        "2",
        "3",
        "4",
        "7"
      ],
      "answer": 2,
      "explain": "Terça maior = 4 semitons."
    },
    {
      "id": "2.2-e2",
      "type": "quiz",
      "prompt": "Uma terça menor corresponde a quantos semitons?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 1,
      "explain": "Terça menor = 3 semitons."
    },
    {
      "id": "2.2-e3",
      "type": "quiz",
      "prompt": "Uma quinta justa corresponde a quantos semitons?",
      "options": [
        "5",
        "6",
        "7",
        "12"
      ],
      "answer": 2,
      "explain": "Quinta justa = 7 semitons."
    },
    {
      "id": "2.2-e4",
      "type": "quiz",
      "prompt": "Uma oitava corresponde a quantos semitons?",
      "options": [
        "7",
        "10",
        "12",
        "14"
      ],
      "answer": 2,
      "explain": "Doze semitons."
    },
    {
      "id": "2.2-e5",
      "type": "quiz",
      "prompt": "A oitava de uma nota da 6ª corda fica na 4ª corda, quantas casas acima?",
      "options": [
        "1",
        "2",
        "3",
        "5"
      ],
      "answer": 1,
      "explain": "6ª → 4ª: duas casas acima."
    },
    {
      "id": "2.2-e6",
      "type": "quiz",
      "prompt": "A oitava de uma nota da 5ª corda fica na 3ª corda, quantas casas acima?",
      "options": [
        "1",
        "2",
        "3",
        "5"
      ],
      "answer": 1,
      "explain": "5ª → 3ª: duas casas acima."
    },
    {
      "id": "2.2-e7",
      "type": "quiz",
      "prompt": "A oitava de uma nota da 4ª corda fica na 2ª corda, quantas casas acima?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 1,
      "explain": "4ª → 2ª: três casas acima."
    },
    {
      "id": "2.2-e8",
      "type": "quiz",
      "prompt": "Por que a 2ª corda quebra o padrão de quartas?",
      "options": [
        "É a mais fina",
        "Está afinada em Si, uma terça maior acima de Sol",
        "Soa uma oitava abaixo",
        "É de nylon"
      ],
      "answer": 1,
      "explain": "Sol→Si = 4 semitons, não 5."
    },
    {
      "id": "2.2-e9",
      "type": "quiz",
      "prompt": "Um desenho que cruza a 2ª corda precisa ser:",
      "options": [
        "Deslocado uma casa acima",
        "Deslocado uma casa abaixo",
        "Tocado uma oitava abaixo",
        "Tocado duas vezes"
      ],
      "answer": 0,
      "explain": "A compensação de uma casa corrige a corda Si."
    },
    {
      "id": "2.2-e10",
      "type": "quiz",
      "prompt": "A quinta justa de Lá (5ª corda solta) fica na casa:",
      "options": [
        "2",
        "5",
        "7",
        "12"
      ],
      "answer": 2,
      "explain": "Lá + 7 semitons = Mi, na casa 7 da 5ª corda."
    }
  ]
};
