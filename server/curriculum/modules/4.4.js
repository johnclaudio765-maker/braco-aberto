// Módulo 4.4 — Substituição trítono e rearmonização
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "4.4",
  "part": 4,
  "title": "Substituição trítono e rearmonização",
  "tagline": "O dominante que troca de lugar mantendo o trítono e a melodia.",
  "minutes": 45,
  "image": "/images/m-4.4.jpg",
  "imageAlt": "Dominante que desce meio tom para a tônica, com baixo cromático",
  "goals": [
    "Encontrar o SubV7 de qualquer dominante",
    "Reconhecer o trítono compartilhado entre os dois acordes",
    "Rearmonizar sem alterar a nota da melodia"
  ],
  "sections": [
    {
      "h": "O trítono que se compartilha",
      "p": [
        "Todo dominante contém um trítono entre a terça e a sétima. Em G7, são Si e Fá. O acorde de D♭7 tem exatamente as mesmas duas notas (Fá e Dó♭ = Si), invertidas. Por isso os dois podem substituir um ao outro.",
        "A distância entre G e D♭ é de um trítono — seis semitons, ou seis casas. Daí o nome: substituição trítono."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "O trítono Si–Fá: 6ª corda casa 7 e 4ª corda casa 3 — as mesmas notas de D♭7.",
        "marks": [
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
            "string": 4,
            "fret": 3,
            "label": "F"
          },
          {
            "string": 5,
            "fret": 4,
            "label": "D♭"
          }
        ]
      }
    },
    {
      "h": "Baixo cromático",
      "p": [
        "A grande vantagem do SubV7 é o movimento de baixo. Na cadência Dm7–G7–C7M, trocar G7 por D♭7 produz Ré–Ré♭–Dó: o baixo desce por semitons até a tônica.",
        "Esse cromatismo é a assinatura do jazz e da bossa. O acorde perde a função de dominante \"óbvia\" e ganha uma cor mais sofisticada."
      ]
    },
    {
      "h": "Rearmonizar sem perder a melodia",
      "p": [
        "Rearmonização é trocar a harmonia mantendo a melodia intacta. Antes de trocar, verifique se a nota melódica pertence ao novo acorde: se a melodia é Fá sobre G7, ela também está em D♭7 (como terça).",
        "Outros recursos: trocar o ii por um SubV7 (A♭m7 no lugar de Dm7), usar dominantes secundários ou diminutos de passagem. Sempre conferindo a melodia."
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
        "fret": 4,
        "label": "D♭"
      },
      {
        "string": 4,
        "fret": 3,
        "label": "F"
      },
      {
        "string": 5,
        "fret": 3,
        "label": "C"
      }
    ],
    "practice": [
      "Toque Dm7–G7–C7M e depois Dm7–D♭7–C7M, ouvindo o baixo.",
      "Localize o trítono de três dominantes diferentes.",
      "Rearmonize uma música simples mantendo a melodia."
    ]
  },
  "exercises": [
    {
      "id": "4.4-a",
      "type": "quiz",
      "prompt": "Qual é o SubV7 de G7?",
      "options": [
        "D7",
        "D♭7",
        "B7",
        "F7"
      ],
      "answer": 1,
      "explain": "Um trítono (seis semitons) acima ou abaixo de Sol chega a D♭. D♭7 compartilha o trítono Fá–Si com G7."
    },
    {
      "id": "4.4-b",
      "type": "fret",
      "prompt": "Clique no baixo do SubV7 de G7 — a nota D♭ — na 5ª corda.",
      "targets": [
        {
          "string": 5,
          "fret": 4
        }
      ],
      "hint": "Um trítono acima de Sol.",
      "explain": "D♭ na 4ª casa da 5ª corda. Na cadência para C, o baixo caminha Ré → Ré♭ → Dó, um semitom por vez."
    },
    {
      "id": "4.4-c",
      "type": "quiz",
      "prompt": "Quais notas formam o trítono de G7?",
      "options": [
        "Sol e Ré",
        "Si e Fá",
        "Sol e Si",
        "Ré e Fá"
      ],
      "answer": 1,
      "explain": "Terça (Si) e sétima (Fá). O intervalo de trítono entre elas é o que cria a tensão do dominante — e o que sobrevive na substituição."
    },
    {
      "id": "4.4-d",
      "type": "input",
      "prompt": "Na cadência Dm7 – G7 – C7M, qual acorde substitui o G7 pelo SubV7?",
      "placeholder": "Ex.: A7",
      "answer": "D♭7",
      "accept": [
        "Db7",
        "Dbmaj7",
        "ré bemol 7",
        "D♭"
      ],
      "explain": "D♭7. O baixo passa a descer cromaticamente (Ré → Ré♭ → Dó) e a melodia permanece a mesma."
    }
  ],
  "exam": [
    {
      "id": "4.4-e1",
      "type": "quiz",
      "prompt": "O SubV7 de G7 é:",
      "options": [
        "D7",
        "D♭7",
        "B7",
        "F7"
      ],
      "answer": 1,
      "explain": "Um trítono acima de Sol."
    },
    {
      "id": "4.4-e2",
      "type": "quiz",
      "prompt": "O trítono de G7 é formado por:",
      "options": [
        "Sol e Ré",
        "Si e Fá",
        "Sol e Si",
        "Ré e Fá"
      ],
      "answer": 1,
      "explain": "Terça e sétima."
    },
    {
      "id": "4.4-e3",
      "type": "quiz",
      "prompt": "O SubV7 fica a quantos semitons do dominante original?",
      "options": [
        "2",
        "4",
        "6",
        "7"
      ],
      "answer": 2,
      "explain": "Um trítono = seis semitons."
    },
    {
      "id": "4.4-e4",
      "type": "quiz",
      "prompt": "A principal vantagem do SubV7 é:",
      "options": [
        "Mais volume",
        "Baixo cromático",
        "Menos notas",
        "Acorde maior"
      ],
      "answer": 1,
      "explain": "O baixo desce por semitons."
    },
    {
      "id": "4.4-e5",
      "type": "quiz",
      "prompt": "Em Dm7–G7–C7M, o SubV7 substitui G7 por:",
      "options": [
        "A7",
        "D♭7",
        "F7",
        "B♭7"
      ],
      "answer": 1,
      "explain": "D♭7 desce meio tom para Dó."
    },
    {
      "id": "4.4-e6",
      "type": "quiz",
      "prompt": "O SubV7 de C7 é:",
      "options": [
        "F♯7",
        "G♭7",
        "G7",
        "B7"
      ],
      "answer": 1,
      "explain": "Um trítono acima de Dó."
    },
    {
      "id": "4.4-e7",
      "type": "quiz",
      "prompt": "G7 e D♭7 compartilham:",
      "options": [
        "A fundamental",
        "O trítono (terça e sétima)",
        "A quinta",
        "A nona"
      ],
      "answer": 1,
      "explain": "Si/Fá aparecem nos dois."
    },
    {
      "id": "4.4-e8",
      "type": "quiz",
      "prompt": "Sobre D♭7, a nota Fá é:",
      "options": [
        "Fundamental",
        "Terça",
        "Quinta",
        "Sétima"
      ],
      "answer": 1,
      "explain": "Fá é a terça de Dó♭ (Ré♭)."
    },
    {
      "id": "4.4-e9",
      "type": "quiz",
      "prompt": "Rearmonizar mantendo a melodia significa:",
      "options": [
        "Trocar acordes sem mudar a nota principal",
        "Trocar a melodia",
        "Mudar o ritmo",
        "Mudar a afinação"
      ],
      "answer": 0,
      "explain": "A melodia é preservada."
    },
    {
      "id": "4.4-e10",
      "type": "quiz",
      "prompt": "O baixo de D♭7 resolve em Dó por:",
      "options": [
        "Um tom",
        "Um semitom",
        "Uma quinta",
        "Uma oitava"
      ],
      "answer": 1,
      "explain": "Movimento cromático de meio tom."
    }
  ]
};
