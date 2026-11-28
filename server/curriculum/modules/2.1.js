// Módulo 2.1 — Sistema CAGED (mapeamento geométrico)
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "2.1",
  "part": 2,
  "title": "Sistema CAGED (mapeamento geométrico)",
  "tagline": "As cinco formas abertas viram cinco posições móveis que cobrem o braço inteiro.",
  "minutes": 40,
  "image": "/images/m-2.1.jpg",
  "imageAlt": "Cinco desenhos de acorde iluminados em posições diferentes do braço",
  "goals": [
    "Reconhecer as cinco formas (C, A, G, E, D) em qualquer região do braço",
    "Localizar a fundamental de cada forma nas cordas 5 e 6",
    "Escolher a forma mais próxima do acorde anterior para economizar movimento"
  ],
  "sections": [
    {
      "h": "Cinco formas, um só acorde",
      "p": [
        "O sistema CAGED parte de uma constatação simples: os cinco acordes abertos que você já conhece são desenhos móveis. Ao transformá-los em pestana e deslizá-los pelo braço, cada um produz o mesmo acorde em uma região diferente.",
        "Para Dó maior, por exemplo: a forma de Dó começa na região aberta, a de Lá aparece com pestana na 3ª casa, a de Sol na 3ª casa em outra combinação de cordas, a de Mi na 8ª casa e a de Ré na 10ª. As cinco se encaixam como peças de um quebra-cabeça e a sequência se repete a cada doze casas."
      ],
      "visual": {
        "type": "chords",
        "caption": "Dó maior nas cinco formas: C, A, G, E e D.",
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
            "name": "A",
            "frets": [
              "x",
              3,
              5,
              5,
              5,
              3
            ],
            "baseFret": 3
          },
          {
            "name": "G",
            "frets": [
              8,
              7,
              5,
              5,
              5,
              8
            ],
            "baseFret": 5
          },
          {
            "name": "E",
            "frets": [
              8,
              10,
              10,
              9,
              8,
              8
            ],
            "baseFret": 8
          },
          {
            "name": "D",
            "frets": [
              "x",
              "x",
              10,
              12,
              13,
              12
            ],
            "baseFret": 10
          }
        ]
      }
    },
    {
      "h": "Onde está a fundamental",
      "p": [
        "Cada forma tem um lugar previsível para a tônica: a forma de Mi e a de Sol levam a fundamental na 6ª corda; as formas de Dó, Lá e Ré levam na 5ª corda (a de Ré, também na 4ª). Achar a nota que dá nome ao acorde é o primeiro passo para mover a forma.",
        "Quer tocar Si maior? Encontre Si na 5ª corda (casa 2) e use a forma de Lá com pestana ali. Quer Fá maior? Fá na 6ª corda, casa 1, forma de Mi."
      ]
    },
    {
      "h": "Escolher a forma pela vizinhança",
      "p": [
        "O CAGED não serve para decorar cinco vezes o mesmo acorde, e sim para escolher a voz mais próxima. Em uma progressão Dó–Fá–Sol, usar a forma de Dó na região aberta, a de Mi na 8ª casa para o Fá e a de Lá na 5ª casa para o Sol mantém a mão na mesma área do braço."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 5,
        "fret": 3,
        "label": "C"
      },
      {
        "string": 5,
        "fret": 5,
        "label": "D"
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
      }
    ],
    "practice": [
      "Toque Dó maior nas cinco formas, uma depois da outra, dizendo em que casa está a fundamental.",
      "Escolha uma música e troque os acordes usando a forma mais próxima da mão.",
      "Suba uma progressão de dois acordes pelo braço usando sempre a mesma forma."
    ]
  },
  "exercises": [
    {
      "id": "2.1-a",
      "type": "quiz",
      "prompt": "Para tocar Fá maior com a forma de Mi, em qual casa vai a pestana?",
      "options": [
        "1ª casa",
        "3ª casa",
        "5ª casa",
        "8ª casa"
      ],
      "answer": 0,
      "explain": "A forma de Mi tem a fundamental na 6ª corda; Fá está na casa 1 da 6ª corda. Pestana na 1ª casa = Fá maior."
    },
    {
      "id": "2.1-b",
      "type": "quiz",
      "prompt": "As formas de Dó, Lá e Ré têm a fundamental principalmente em qual corda?",
      "options": [
        "6ª corda",
        "5ª corda",
        "3ª corda",
        "1ª corda"
      ],
      "answer": 1,
      "explain": "C, A e D carregam a tônica na 5ª corda (a forma de Ré também na 4ª). E e G usam a 6ª corda. Isso define onde procurar a nota antes de mover a forma."
    },
    {
      "id": "2.1-c",
      "type": "fret",
      "prompt": "Você quer tocar Lá maior com a forma de Dó. Clique na 5ª corda, na casa que dá a fundamental Lá.",
      "targets": [
        {
          "string": 5,
          "fret": 12
        }
      ],
      "hint": "A 5ª corda solta já é Lá; a mesma nota reaparece uma oitava acima.",
      "explain": "Lá aparece na 5ª corda solta e na casa 12. A forma de Dó com pestana na 12ª casa produz Lá maior — e, uma oitava abaixo, na corda solta, o acorde de Lá aberto."
    },
    {
      "id": "2.1-d",
      "type": "quiz",
      "prompt": "Qual é a principal vantagem prática do CAGED?",
      "options": [
        "Permitir acordes com mais cordas",
        "Escolher a voz de acorde mais próxima, economizando deslocamento",
        "Eliminar a necessidade de pestana",
        "Trocar a afinação do violão"
      ],
      "answer": 1,
      "explain": "Com cinco posições para o mesmo acorde, você conduz a harmonia pela região em que sua mão já está — o que muda a sonoridade e a fluidez da progressão."
    }
  ],
  "exam": [
    {
      "id": "2.1-e1",
      "type": "quiz",
      "prompt": "As letras CAGED representam:",
      "options": [
        "Cinco escalas",
        "Cinco formas de acorde aberto",
        "Cinco intervalos",
        "Cinco afinações"
      ],
      "answer": 1,
      "explain": "C, A, G, E, D: as formas abertas viram desenhos móveis."
    },
    {
      "id": "2.1-e2",
      "type": "quiz",
      "prompt": "A forma de Mi tem a fundamental na:",
      "options": [
        "6ª corda",
        "5ª corda",
        "4ª corda",
        "1ª corda"
      ],
      "answer": 0,
      "explain": "As formas de Mi e Sol usam a 6ª corda."
    },
    {
      "id": "2.1-e3",
      "type": "quiz",
      "prompt": "Nas formas de Dó e Lá, a fundamental fica na:",
      "options": [
        "6ª corda",
        "5ª corda",
        "3ª corda",
        "2ª corda"
      ],
      "answer": 1,
      "explain": "Dó e Lá têm a tônica na 5ª corda; na forma de Ré ela fica na 4ª corda."
    },
    {
      "id": "2.1-e4",
      "type": "quiz",
      "prompt": "Fá maior com forma de Mi exige pestana na:",
      "options": [
        "1ª casa",
        "2ª casa",
        "3ª casa",
        "5ª casa"
      ],
      "answer": 0,
      "explain": "Fá está na casa 1 da 6ª corda."
    },
    {
      "id": "2.1-e5",
      "type": "quiz",
      "prompt": "Si maior com forma de Lá exige pestana na:",
      "options": [
        "1ª casa",
        "2ª casa",
        "3ª casa",
        "5ª casa"
      ],
      "answer": 1,
      "explain": "Si está na casa 2 da 5ª corda."
    },
    {
      "id": "2.1-e6",
      "type": "quiz",
      "prompt": "Sol maior com forma de Mi fica na:",
      "options": [
        "1ª casa",
        "2ª casa",
        "3ª casa",
        "5ª casa"
      ],
      "answer": 2,
      "explain": "Sol está na casa 3 da 6ª corda."
    },
    {
      "id": "2.1-e7",
      "type": "quiz",
      "prompt": "Dó maior com forma de Lá fica na:",
      "options": [
        "2ª casa",
        "3ª casa",
        "5ª casa",
        "8ª casa"
      ],
      "answer": 1,
      "explain": "Dó está na casa 3 da 5ª corda."
    },
    {
      "id": "2.1-e8",
      "type": "quiz",
      "prompt": "A principal vantagem do CAGED é:",
      "options": [
        "Tocar mais notas",
        "Escolher a voz mais próxima e economizar deslocamento",
        "Eliminar pestanas",
        "Mudar a afinação"
      ],
      "answer": 1,
      "explain": "Você conduz a harmonia pela região onde a mão já está."
    },
    {
      "id": "2.1-e9",
      "type": "quiz",
      "prompt": "Ao deslizar uma forma pelo braço, o que muda?",
      "options": [
        "O tipo de acorde",
        "A tônica e a região do braço",
        "A quantidade de cordas",
        "O ritmo"
      ],
      "answer": 1,
      "explain": "A qualidade do acorde permanece; a fundamental muda."
    },
    {
      "id": "2.1-e10",
      "type": "quiz",
      "prompt": "A forma de Dó com pestana na 5ª casa produz qual acorde?",
      "options": [
        "Dó maior",
        "Ré maior",
        "Mi maior",
        "Sol maior"
      ],
      "answer": 1,
      "explain": "A fundamental na 5ª corda, casa 5, é Ré."
    }
  ]
};
