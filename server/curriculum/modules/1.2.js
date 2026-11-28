// Módulo 1.2 — Escala cromática nas cordas
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "1.2",
  "part": 1,
  "title": "Escala cromática nas cordas",
  "tagline": "Cada casa é um semitom: localizar todas as doze notas em qualquer corda.",
  "minutes": 30,
  "image": "/images/m-1.2.jpg",
  "imageAlt": "Casas do braço do violão iluminadas em sequência cromática",
  "goals": [
    "Percorrer a escala cromática em uma corda até a 12ª casa",
    "Distinguir notas naturais de acidentes (sustenidos e bemóis)",
    "Localizar as mesmas notas em cordas diferentes"
  ],
  "sections": [
    {
      "h": "Uma casa, um semitom",
      "p": [
        "A escala cromática é a sequência de todos os sons disponíveis: doze semitons que se repetem na oitava. No braço, ela é literalmente geométrica — cada casa avançada é um semitom, cada duas casas é um tom.",
        "Na 6ª corda, a sequência a partir da corda solta é: Mi, Fá, Fá♯, Sol, Sol♯, Lá, Lá♯, Si, Dó, Dó♯, Ré, Ré♯, Mi. A casa 12 fecha o ciclo."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Escala cromática na 6ª corda, da corda solta à 12ª casa.",
        "marks": [
          {
            "string": 6,
            "fret": 0,
            "label": "E"
          },
          {
            "string": 6,
            "fret": 1,
            "label": "F"
          },
          {
            "string": 6,
            "fret": 2,
            "label": "F♯"
          },
          {
            "string": 6,
            "fret": 3,
            "label": "G"
          },
          {
            "string": 6,
            "fret": 4,
            "label": "G♯"
          },
          {
            "string": 6,
            "fret": 5,
            "label": "A"
          },
          {
            "string": 6,
            "fret": 6,
            "label": "A♯"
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
            "fret": 9,
            "label": "C♯"
          },
          {
            "string": 6,
            "fret": 10,
            "label": "D"
          },
          {
            "string": 6,
            "fret": 11,
            "label": "D♯"
          },
          {
            "string": 6,
            "fret": 12,
            "label": "E"
          }
        ]
      }
    },
    {
      "h": "Naturais e acidentes",
      "p": [
        "As sete notas naturais são Dó, Ré, Mi, Fá, Sol, Lá, Si. Entre a maioria delas existe uma casa intermediária, que recebe o nome de sustenido (♯, meio tom acima) ou bemol (♭, meio tom abaixo). Fá♯ e Sol♭ são a mesma casa, vistas por dois ângulos.",
        "Duas exceções organizam o teclado e o braço: entre Mi e Fá e entre Si e Dó não existe casa intermediária. São os dois pontos em que uma corda \"anda meio tom\" para chegar à nota natural seguinte."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Fá e Dó: notas naturais que ficam a um semitom da vizinha.",
        "marks": [
          {
            "string": 5,
            "fret": 3,
            "label": "C"
          },
          {
            "string": 6,
            "fret": 1,
            "label": "F"
          },
          {
            "string": 4,
            "fret": 3,
            "label": "F"
          }
        ]
      }
    },
    {
      "h": "A oitava e o desenho que viaja",
      "p": [
        "Localizada uma nota em uma corda, você pode encontrar a mesma nota em outra corda sem contar casa por casa. Na 6ª para a 5ª corda a diferença é de cinco casas; na 5ª para a 4ª, também cinco; da 4ª para a 3ª são cinco; da 3ª para a 2ª são quatro; da 2ª para a 1ª são cinco.",
        "Essa compensação de quatro casas existe justamente por causa da corda Si, e é a chave de todo o sistema CAGED."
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
        "string": 6,
        "fret": 1,
        "label": "F"
      },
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
        "fret": 8,
        "label": "C"
      },
      {
        "string": 6,
        "fret": 12,
        "label": "E"
      }
    ],
    "practice": [
      "Suba a 6ª corda casa por casa dizendo o nome da nota, até a 12ª.",
      "Faça o mesmo na 5ª corda e compare onde aparecem as mesmas notas.",
      "Toque duas notas que estejam a um tom e depois duas a um semitom, ouvindo a diferença."
    ]
  },
  "exercises": [
    {
      "id": "1.2-a",
      "type": "fret",
      "prompt": "Clique na nota Sol (G) na 6ª corda.",
      "targets": [
        {
          "string": 6,
          "fret": 3
        }
      ],
      "hint": "Partindo do Mi grave: Fá, Fá♯, Sol.",
      "explain": "Sol fica na 3ª casa da 6ª corda: três semitons acima de Mi. É uma das notas mais úteis do braço, porque serve de referência para quase todo acorde."
    },
    {
      "id": "1.2-b",
      "type": "quiz",
      "prompt": "Duas casas avançadas no braço equivalem a:",
      "options": [
        "Um semitom",
        "Um tom",
        "Uma oitava",
        "Uma quinta justa"
      ],
      "answer": 1,
      "explain": "Casa = semitom, então duas casas = dois semitons = um tom. A oitava só aparece depois de doze casas."
    },
    {
      "id": "1.2-c",
      "type": "fret",
      "prompt": "Clique na nota Dó (C) na 5ª corda.",
      "targets": [
        {
          "string": 5,
          "fret": 3
        }
      ],
      "hint": "A 5ª corda solta é Lá. Suba Lá♯ e Si antes de chegar ao Dó.",
      "explain": "Na 5ª corda: Lá (solta), Lá♯ (1), Si (2), Dó (3). O Dó da 5ª corda é a base do acorde de Dó maior com pestana."
    },
    {
      "id": "1.2-d",
      "type": "quiz",
      "prompt": "Qual par de notas naturais não tem casa intermediária entre si?",
      "options": [
        "Dó e Ré",
        "Ré e Mi",
        "Mi e Fá",
        "Sol e Lá"
      ],
      "answer": 2,
      "explain": "Mi–Fá e Si–Dó são semitons naturais. Todos os outros pares de notas naturais estão a um tom (duas casas) de distância."
    }
  ],
  "exam": [
    {
      "id": "1.2-e1",
      "type": "quiz",
      "prompt": "Uma casa avançada no braço equivale a:",
      "options": [
        "Um tom",
        "Um semitom",
        "Uma oitava",
        "Uma quarta"
      ],
      "answer": 1,
      "explain": "Casa = semitom."
    },
    {
      "id": "1.2-e2",
      "type": "quiz",
      "prompt": "Duas casas equivalem a:",
      "options": [
        "Um semitom",
        "Um tom",
        "Uma quarta",
        "Uma sexta"
      ],
      "answer": 1,
      "explain": "Dois semitons formam um tom."
    },
    {
      "id": "1.2-e3",
      "type": "quiz",
      "prompt": "Qual par de notas naturais está a um semitom?",
      "options": [
        "Dó e Ré",
        "Ré e Mi",
        "Mi e Fá",
        "Sol e Lá"
      ],
      "answer": 2,
      "explain": "Mi–Fá e Si–Dó são os semitons naturais."
    },
    {
      "id": "1.2-e4",
      "type": "quiz",
      "prompt": "Fá♯ e Sol♭ são:",
      "options": [
        "Notas diferentes",
        "A mesma altura",
        "Um tom de distância",
        "Sempre desafinadas"
      ],
      "answer": 1,
      "explain": "São dois nomes para a mesma casa."
    },
    {
      "id": "1.2-e5",
      "type": "quiz",
      "prompt": "Sol na 6ª corda fica em qual casa?",
      "options": [
        "1ª",
        "2ª",
        "3ª",
        "5ª"
      ],
      "answer": 2,
      "explain": "Mi → Fá → Fá♯ → Sol: casa 3."
    },
    {
      "id": "1.2-e6",
      "type": "quiz",
      "prompt": "Dó na 5ª corda fica em qual casa?",
      "options": [
        "2ª",
        "3ª",
        "5ª",
        "7ª"
      ],
      "answer": 1,
      "explain": "Lá → Lá♯ → Si → Dó: casa 3."
    },
    {
      "id": "1.2-e7",
      "type": "quiz",
      "prompt": "Qual nota soa na 6ª corda, casa 5?",
      "options": [
        "Sol",
        "Lá",
        "Si",
        "Dó"
      ],
      "answer": 1,
      "explain": "Casa 5 da 6ª corda = Lá."
    },
    {
      "id": "1.2-e8",
      "type": "quiz",
      "prompt": "A oitava de uma corda solta aparece na casa:",
      "options": [
        "5ª",
        "7ª",
        "9ª",
        "12ª"
      ],
      "answer": 3,
      "explain": "Metade da corda = 12 casas."
    },
    {
      "id": "1.2-e9",
      "type": "quiz",
      "prompt": "A escala cromática tem quantas notas distintas antes de repetir?",
      "options": [
        "7",
        "10",
        "12",
        "13"
      ],
      "answer": 2,
      "explain": "Doze semitons."
    },
    {
      "id": "1.2-e10",
      "type": "quiz",
      "prompt": "Qual nota soa na 1ª corda, casa 8?",
      "options": [
        "Dó",
        "Ré",
        "Mi",
        "Sol"
      ],
      "answer": 0,
      "explain": "Mi + 8 semitons = Dó."
    }
  ]
};
