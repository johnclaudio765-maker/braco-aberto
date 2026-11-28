// Módulo 2.3 — Escalas maiores e menores
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "2.3",
  "part": 2,
  "title": "Escalas maiores e menores",
  "tagline": "Desenhos fixos, desenhos móveis e a ligação entre as regiões do braço.",
  "minutes": 45,
  "image": "/images/m-2.3.jpg",
  "imageAlt": "Desenho de escala percorrendo todo o braço do violão",
  "goals": [
    "Construir a escala maior pela fórmula tom–tom–semitom–tom–tom–tom–semitom",
    "Diferenciar menor natural, harmônica e melódica",
    "Conectar dois desenhos de escala na mesma região"
  ],
  "sections": [
    {
      "h": "A escala maior como fórmula",
      "p": [
        "Toda escala maior segue a mesma sequência de distâncias: tom, tom, semitom, tom, tom, tom, semitom. Partindo de Dó, isso produz as sete notas naturais; partindo de qualquer outra nota, produz a mesma estrutura transposta.",
        "No braço, o desenho resultante é sempre o mesmo — só muda a casa onde começa. Por isso basta aprender um desenho por corda e deslocá-lo."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Dó maior nas duas cordas graves, até a oitava.",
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
            "string": 5,
            "fret": 7,
            "label": "E"
          },
          {
            "string": 5,
            "fret": 8,
            "label": "F"
          },
          {
            "string": 5,
            "fret": 10,
            "label": "G"
          }
        ]
      }
    },
    {
      "h": "As três menores",
      "p": [
        "A menor natural baixa a terça, a sexta e a sétima da maior: em Lá, isso dá Lá Si Dó Ré Mi Fá Sol. É a escala relativa de Dó maior — mesmas notas, centro tonal diferente.",
        "A menor harmônica sobe apenas a sétima (Sol♯ em Lá), criando o intervalo de segunda aumentada entre a sexta e a sétima — som de música barroca e de metal. A menor melódica sobe a sexta e a sétima na subida e usa a natural na descida."
      ],
      "visual": {
        "type": "chords",
        "caption": "Terça, sexta e sétima são o que muda entre as escalas menores.",
        "chords": [
          {
            "name": "Am",
            "frets": [
              "x",
              0,
              2,
              2,
              1,
              0
            ],
            "baseFret": 1
          }
        ]
      }
    },
    {
      "h": "Conectar regiões",
      "p": [
        "Escalas não são caixas isoladas: cada desenho termina onde o próximo começa. Suba uma posição usando a nota comum entre os dois desenhos como ponte — em geral a tônica ou a quinta — e o braço deixa de ter buracos.",
        "Toque a escala ascendente em uma posição, desça na posição seguinte e volte. O objetivo não é velocidade, mas saber onde estão as mesmas notas em regiões diferentes."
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
        "string": 5,
        "fret": 3,
        "label": "C"
      }
    ],
    "practice": [
      "Toque a escala maior de Sol na 6ª corda até a oitava, dizendo os graus.",
      "Compare a menor natural e a menor harmônica de Lá, notando o Sol♯.",
      "Conecte dois desenhos de escala usando a tônica como ponte."
    ]
  },
  "exercises": [
    {
      "id": "2.3-a",
      "type": "quiz",
      "prompt": "Qual é a fórmula de intervalos da escala maior?",
      "options": [
        "Tom, tom, semitom, tom, tom, tom, semitom",
        "Tom, semitom, tom, tom, semitom, tom, tom",
        "Semitom, tom, tom, tom, semitom, tom, tom",
        "Tom, tom, tom, semitom, tom, tom, semitom"
      ],
      "answer": 0,
      "explain": "Tom, tom, semitom, tom, tom, tom, semitom. O semitom cai entre o 3º e o 4º grau e entre o 7º e a oitava."
    },
    {
      "id": "2.3-b",
      "type": "input",
      "prompt": "Qual é a relativa menor de Dó maior?",
      "placeholder": "Ex.: Ré menor",
      "answer": "Lá menor",
      "accept": [
        "Am",
        "la menor",
        "a menor"
      ],
      "explain": "Lá menor é a relativa de Dó maior: mesmas notas, começando no 6º grau. Sua armadura é vazia, como a de Dó."
    },
    {
      "id": "2.3-c",
      "type": "quiz",
      "prompt": "O que a escala menor harmônica altera em relação à menor natural?",
      "options": [
        "Baixa a terça",
        "Sobe a sétima meio tom",
        "Baixa a quinta",
        "Sobe a quarta"
      ],
      "answer": 1,
      "explain": "A menor harmônica eleva o 7º grau, criando uma segunda aumentada entre o 6º e o 7º grau e permitindo um acorde dominante no V grau."
    },
    {
      "id": "2.3-d",
      "type": "fret",
      "prompt": "Clique na terça maior de Lá maior — a nota Dó♯ — na 3ª corda.",
      "targets": [
        {
          "string": 3,
          "fret": 6
        }
      ],
      "hint": "Terça maior = 4 semitons acima de Lá.",
      "explain": "Lá + 4 semitons = Dó♯. Na 3ª corda, que é Sol solto, Dó♯ fica na casa 6. A terça é a nota que define se o acorde é maior ou menor."
    }
  ],
  "exam": [
    {
      "id": "2.3-e1",
      "type": "quiz",
      "prompt": "A fórmula da escala maior é:",
      "options": [
        "Tom, tom, semitom, tom, tom, tom, semitom",
        "Tom, semitom, tom, tom, semitom, tom, tom",
        "Semitom, tom, tom, tom, semitom, tom, tom",
        "Tom, tom, tom, semitom, tom, tom, semitom"
      ],
      "answer": 0,
      "explain": "T–T–S–T–T–T–S."
    },
    {
      "id": "2.3-e2",
      "type": "quiz",
      "prompt": "A relativa menor de Dó maior é:",
      "options": [
        "Ré menor",
        "Mi menor",
        "Lá menor",
        "Sol menor"
      ],
      "answer": 2,
      "explain": "Lá menor começa no 6º grau."
    },
    {
      "id": "2.3-e3",
      "type": "quiz",
      "prompt": "A escala menor harmônica altera:",
      "options": [
        "A terça",
        "A quinta",
        "A sétima (sobe meio tom)",
        "A quarta"
      ],
      "answer": 2,
      "explain": "Sobe o 7º grau."
    },
    {
      "id": "2.3-e4",
      "type": "quiz",
      "prompt": "A escala menor melódica, na subida:",
      "options": [
        "Baixa a sexta",
        "Sobe a sexta e a sétima",
        "Baixa a segunda",
        "Sobe a quarta"
      ],
      "answer": 1,
      "explain": "Na descida volta à menor natural."
    },
    {
      "id": "2.3-e5",
      "type": "quiz",
      "prompt": "Os semitons da escala maior ficam entre:",
      "options": [
        "1º e 2º graus",
        "3º e 4º, 7º e 8º graus",
        "2º e 3º graus",
        "5º e 6º graus"
      ],
      "answer": 1,
      "explain": "Os dois semitons da fórmula."
    },
    {
      "id": "2.3-e6",
      "type": "quiz",
      "prompt": "A relativa menor está a quantas casas abaixo da maior?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 1,
      "explain": "Três casas."
    },
    {
      "id": "2.3-e7",
      "type": "quiz",
      "prompt": "Quais notas formam Lá menor natural?",
      "options": [
        "Lá Si Dó Ré Mi Fá Sol",
        "Lá Si Dó♯ Ré Mi Fá♯ Sol♯",
        "Lá Dó Ré Mi Sol",
        "Lá Si Dó Ré Mi Fá Sol♯"
      ],
      "answer": 0,
      "explain": "Sem acidentes, mesmas notas de Dó maior."
    },
    {
      "id": "2.3-e8",
      "type": "quiz",
      "prompt": "A terça maior de Lá é:",
      "options": [
        "Dó",
        "Dó♯",
        "Ré",
        "Mi"
      ],
      "answer": 1,
      "explain": "Lá + 4 semitons = Dó♯."
    },
    {
      "id": "2.3-e9",
      "type": "quiz",
      "prompt": "Conectar desenhos de escala no braço serve para:",
      "options": [
        "Tocar mais rápido",
        "Cobrir todo o braço sem buracos",
        "Mudar a tonalidade",
        "Evitar pestana"
      ],
      "answer": 1,
      "explain": "Escalas não são caixas isoladas."
    },
    {
      "id": "2.3-e10",
      "type": "quiz",
      "prompt": "Dó maior usa quantas notas naturais?",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "answer": 2,
      "explain": "Sete notas naturais, sem acidentes."
    }
  ]
};
