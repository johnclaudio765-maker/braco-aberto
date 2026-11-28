// Módulo 4.7 — Harmônicos naturais e artificiais
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "4.7",
  "part": 4,
  "title": "Harmônicos naturais e artificiais",
  "tagline": "Os nós da corda e o sino que sai deles.",
  "minutes": 35,
  "image": "/images/m-4.7.jpg",
  "imageAlt": "Harmônicos brilhando sobre os nós da corda em casas específicas",
  "goals": [
    "Produzir harmônicos naturais nas casas 12, 7, 5, 4 e 3",
    "Explicar a relação entre nó, comprimento e altura",
    "Aplicar harp harmonics em arranjos"
  ],
  "sections": [
    {
      "h": "A física do nó",
      "p": [
        "Uma corda vibra em partes. Se você toca levemente um ponto que corresponde a um nó da vibração, some a frequência fundamental e sobra um harmônico mais agudo — um som de sino, sem a nota original.",
        "Na casa 12 (metade da corda), o harmônico é a oitava. Na casa 7 (um terço), é a oitava mais uma quinta. Na casa 5 (um quarto), duas oitavas. Nas casas 4 e 3, a terça e a quinta acima disso."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Harmônicos naturais: 12 (oitava), 7 (12ª), 5 (duas oitavas), 4 e 3.",
        "marks": [
          {
            "string": 6,
            "fret": 12,
            "label": "8ª"
          },
          {
            "string": 6,
            "fret": 7,
            "label": "12ª"
          },
          {
            "string": 6,
            "fret": 5,
            "label": "15ª"
          },
          {
            "string": 6,
            "fret": 4,
            "label": "17ª"
          },
          {
            "string": 6,
            "fret": 3,
            "label": "19ª"
          }
        ]
      }
    },
    {
      "h": "Como produzir",
      "p": [
        "Encoste o dedo — sem pressionar — sobre o traste, não no meio da casa, e palhete a corda. O dedo cria o nó; a corda continua vibrando nos dois lados. Levante o dedo logo depois do ataque para o harmônico soar.",
        "Na casa 5 e 7 o harmônico sai com facilidade; nas casas 4 e 3 exige mais precisão. A 6ª e a 5ª cordas produzem os harmônicos mais graves e úteis."
      ]
    },
    {
      "h": "Harp harmonics",
      "p": [
        "O harmônico artificial é feito com a mão direita: o indicador encosta na corda doze casas acima da nota pressionada e o anelar ou o polegar palheta logo atrás. O resultado é a nota pressionada uma oitava acima, com timbre de harpa.",
        "Lenny Breau e Chet Atkins usaram a técnica para criar linhas de harmônicos paralelas à melodia. Estude primeiro em uma corda só, depois em duas oitavas paralelas."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 6,
        "fret": 12,
        "label": "8ª"
      },
      {
        "string": 6,
        "fret": 7,
        "label": "12ª"
      },
      {
        "string": 6,
        "fret": 5,
        "label": "15ª"
      },
      {
        "string": 6,
        "fret": 4,
        "label": "17ª"
      }
    ],
    "practice": [
      "Toque o harmônico da 12ª, 7ª e 5ª casa em todas as cordas.",
      "Compare o harmônico da 7ª casa com a nota da 12ª.",
      "Estude um harmônico artificial por corda, doze casas acima."
    ]
  },
  "exercises": [
    {
      "id": "4.7-a",
      "type": "quiz",
      "prompt": "Qual intervalo aparece ao tocar o harmônico natural na casa 12?",
      "options": [
        "Uma quinta",
        "Uma oitava",
        "Duas oitavas",
        "Uma terça"
      ],
      "answer": 1,
      "explain": "A casa 12 divide a corda ao meio: a frequência dobra e o resultado é a oitava acima da corda solta."
    },
    {
      "id": "4.7-b",
      "type": "fret",
      "prompt": "Clique na casa que produz o harmônico duas oitavas acima da corda solta na 6ª corda.",
      "targets": [
        {
          "string": 6,
          "fret": 5
        }
      ],
      "hint": "Divide a corda em quatro partes.",
      "explain": "Casa 5: um quarto do comprimento, quatro vezes a frequência — duas oitavas acima do Mi grave."
    },
    {
      "id": "4.7-c",
      "type": "quiz",
      "prompt": "Na casa 7, qual é o harmônico produzido?",
      "options": [
        "A oitava",
        "A oitava mais uma quinta",
        "Duas oitavas",
        "A terça maior"
      ],
      "answer": 1,
      "explain": "A casa 7 divide a corda em três partes, gerando a 12ª: oitava mais quinta justa."
    },
    {
      "id": "4.7-d",
      "type": "input",
      "prompt": "Como se chama o harmônico produzido pela mão direita, doze casas acima da nota pressionada?",
      "placeholder": "Ex.: harmônico natural",
      "answer": "harmônico artificial",
      "accept": [
        "artificial",
        "harp harmonic",
        "harmonico artificial"
      ],
      "explain": "Harmônico artificial (ou harp harmonic). O nó é criado pela mão direita uma oitava acima da nota, produzindo o som uma oitava acima da nota pressionada."
    }
  ],
  "exam": [
    {
      "id": "4.7-e1",
      "type": "quiz",
      "prompt": "O harmônico natural da casa 12 produz:",
      "options": [
        "A oitava",
        "A quinta",
        "Duas oitavas",
        "A terça"
      ],
      "answer": 0,
      "explain": "A corda é dividida ao meio."
    },
    {
      "id": "4.7-e2",
      "type": "quiz",
      "prompt": "O harmônico da casa 7 produz:",
      "options": [
        "A oitava",
        "A oitava mais uma quinta",
        "Duas oitavas",
        "A terça menor"
      ],
      "answer": 1,
      "explain": "A corda é dividida em três partes."
    },
    {
      "id": "4.7-e3",
      "type": "quiz",
      "prompt": "O harmônico da casa 5 produz:",
      "options": [
        "A oitava",
        "Uma oitava e quinta",
        "Duas oitavas",
        "A quarta"
      ],
      "answer": 2,
      "explain": "Quatro partes iguais."
    },
    {
      "id": "4.7-e4",
      "type": "quiz",
      "prompt": "A casa 4 produz qual harmônico?",
      "options": [
        "Duas oitavas e uma terça (17ª)",
        "Apenas a oitava",
        "Duas oitavas",
        "A quinta"
      ],
      "answer": 0,
      "explain": "Divide a corda em cinco partes."
    },
    {
      "id": "4.7-e5",
      "type": "quiz",
      "prompt": "Para produzir um harmônico natural, o dedo deve:",
      "options": [
        "Pressionar forte",
        "Encostar sem pressionar sobre o traste",
        "Puxar a corda",
        "Usar a palheta"
      ],
      "answer": 1,
      "explain": "O dedo cria o nó."
    },
    {
      "id": "4.7-e6",
      "type": "quiz",
      "prompt": "O harmônico artificial é feito com a mão direita:",
      "options": [
        "Doze casas acima da nota pressionada",
        "Sobre a pestana",
        "Na metade do braço",
        "No corpo do violão"
      ],
      "answer": 0,
      "explain": "Doze casas acima da nota."
    },
    {
      "id": "4.7-e7",
      "type": "quiz",
      "prompt": "Um nó é:",
      "options": [
        "Um ponto de vibração nula",
        "Um ponto de vibração máxima",
        "O fim da corda",
        "A pestana"
      ],
      "answer": 0,
      "explain": "Ali a corda não vibra."
    },
    {
      "id": "4.7-e8",
      "type": "quiz",
      "prompt": "A técnica de harmônicos oitavados é associada a:",
      "options": [
        "Lenny Breau e Chet Atkins",
        "Andrés Segovia e Sor",
        "Bach e Mozart",
        "Django e Grappelli"
      ],
      "answer": 0,
      "explain": "Harp harmonics."
    },
    {
      "id": "4.7-e9",
      "type": "quiz",
      "prompt": "Depois do ataque, o dedo que faz o nó deve:",
      "options": [
        "Continuar pressionando",
        "Ser levantado",
        "Deslizar",
        "Fazer vibrato"
      ],
      "answer": 1,
      "explain": "Levantar deixa o harmônico soar."
    },
    {
      "id": "4.7-e10",
      "type": "quiz",
      "prompt": "A casa 12 divide a corda:",
      "options": [
        "Ao meio",
        "Em três",
        "Em quatro",
        "Em cinco"
      ],
      "answer": 0,
      "explain": "Metade do comprimento vibrante."
    }
  ]
};
