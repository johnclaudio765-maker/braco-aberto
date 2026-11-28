// Módulo 3.3 — Acordes sem tônica (shell voicings)
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "3.3",
  "part": 3,
  "title": "Acordes sem tônica (shell voicings)",
  "tagline": "Tônica, terça e sétima: o essencial para acompanhar com leveza.",
  "minutes": 35,
  "image": "/images/m-3.3.jpg",
  "imageAlt": "Três notas espaçadas representando um acorde enxuto",
  "goals": [
    "Montar shells com fundamental, terça e sétima",
    "Usar apenas terça e sétima quando o baixo cobre a fundamental",
    "Tocar progressões de jazz e MPB com pouco movimento"
  ],
  "sections": [
    {
      "h": "As três notas que definem",
      "p": [
        "Shell voicing é o acorde reduzido ao esqueleto: fundamental, terça e sétima. A quinta é dispensável porque não define qualidade; a terça diz se é maior ou menor, a sétima diz se é dominante, maior ou diminuto.",
        "Com essas três notas você toca qualquer padrão de jazz sem encher o registro médio — e sobra espaço para o piano, o sax ou a voz."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "C7 em shell: Dó (6ª corda, casa 8), Si♭ (4ª, casa 8), Mi (3ª, casa 9).",
        "marks": [
          {
            "string": 6,
            "fret": 8,
            "label": "1"
          },
          {
            "string": 4,
            "fret": 8,
            "label": "7"
          },
          {
            "string": 3,
            "fret": 9,
            "label": "3"
          }
        ]
      }
    },
    {
      "h": "Apenas terça e sétima",
      "p": [
        "Em uma banda com baixista, a fundamental é redundante. Sobram duas notas — terça e sétima — que já identificam o acorde: Mi e Si♭ dizem \"C7\" com clareza, sem precisar do Dó.",
        "Essas duas notas são o coração do comping de guitarra no jazz. Elas também mostram o tritone que gera a tensão do dominante."
      ]
    },
    {
      "h": "Movimento mínimo",
      "p": [
        "Shells brilham quando as vozes se movem pouco: em ii–V–I, a terça e a sétima de um acorde se transformam na sétima e na terça do próximo, com deslocamento de um semitom.",
        "Em Ré menor (Fá e Dó) → Sol7 (Fá e Si) → Dó7M (Mi e Si): apenas uma nota se move por vez. É condução de vozes na prática."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 6,
        "fret": 8,
        "label": "1"
      },
      {
        "string": 4,
        "fret": 8,
        "label": "7"
      },
      {
        "string": 3,
        "fret": 9,
        "label": "3"
      }
    ],
    "practice": [
      "Toque Dm7–G7–C7M usando só terça e sétima.",
      "Observe qual nota se move entre cada par de acordes.",
      "Acompanhe uma música com shells e deixe o baixo imaginário completar a fundamental."
    ]
  },
  "exercises": [
    {
      "id": "3.3-a",
      "type": "quiz",
      "prompt": "Quais notas formam um shell voicing básico?",
      "options": [
        "Fundamental, quinta e oitava",
        "Fundamental, terça e sétima",
        "Terça, quinta e sétima",
        "Fundamental, terça e quinta"
      ],
      "answer": 1,
      "explain": "Fundamental, terça e sétima. A quinta fica de fora porque não altera a qualidade do acorde."
    },
    {
      "id": "3.3-b",
      "type": "quiz",
      "prompt": "Com baixista na banda, quais duas notas bastam para identificar um acorde?",
      "options": [
        "Fundamental e quinta",
        "Terça e sétima",
        "Quinta e nona",
        "Fundamental e oitava"
      ],
      "answer": 1,
      "explain": "Terça e sétima definem qualidade e função. Sem a fundamental, o acorde fica leve e não invade o espaço do baixo."
    },
    {
      "id": "3.3-c",
      "type": "fret",
      "prompt": "No shell de C7 mostrado acima, clique na terça (Mi) na 3ª corda.",
      "targets": [
        {
          "string": 3,
          "fret": 9
        }
      ],
      "hint": "Dó + 4 semitons = Mi.",
      "explain": "Mi na 9ª casa da 3ª corda. Com a sétima (Si♭) na 4ª corda, casa 8, você tem o par terça/sétima que define o dominante."
    },
    {
      "id": "3.3-d",
      "type": "quiz",
      "prompt": "Na cadência Dm7–G7–C7M, qual é a vantagem dos shells?",
      "options": [
        "Permitem tocar mais notas",
        "Mantêm as vozes próximas, com pouco deslocamento",
        "Deixam o acorde mais agudo",
        "Eliminam a necessidade de ritmo"
      ],
      "answer": 1,
      "explain": "As vozes caminham por semitom (Fá e Dó → Fá e Si → Mi e Si), o que dá fluidez e som profissional ao acompanhamento."
    }
  ],
  "exam": [
    {
      "id": "3.3-e1",
      "type": "quiz",
      "prompt": "Um shell voicing básico usa:",
      "options": [
        "Fundamental, quinta e oitava",
        "Fundamental, terça e sétima",
        "Terça, quinta e sétima",
        "Fundamental, terça e nona"
      ],
      "answer": 1,
      "explain": "O esqueleto do acorde."
    },
    {
      "id": "3.3-e2",
      "type": "quiz",
      "prompt": "A quinta é dispensável porque:",
      "options": [
        "É difícil de tocar",
        "Não define a qualidade do acorde",
        "É sempre desafinada",
        "Dobra a fundamental"
      ],
      "answer": 1,
      "explain": "Terça e sétima já identificam o acorde."
    },
    {
      "id": "3.3-e3",
      "type": "quiz",
      "prompt": "Com baixista na banda, bastam:",
      "options": [
        "Fundamental e quinta",
        "Terça e sétima",
        "Nona e décima primeira",
        "Fundamental e oitava"
      ],
      "answer": 1,
      "explain": "O baixo cobre a fundamental."
    },
    {
      "id": "3.3-e4",
      "type": "quiz",
      "prompt": "No ii–V–I, os shells se movem principalmente por:",
      "options": [
        "Saltos de quinta",
        "Semitons",
        "Oitavas",
        "Terças maiores"
      ],
      "answer": 1,
      "explain": "As vozes caminham um semitom por vez."
    },
    {
      "id": "3.3-e5",
      "type": "quiz",
      "prompt": "O shell de C7 usa:",
      "options": [
        "Dó, Mi, Si♭",
        "Dó, Sol, Si",
        "Dó, Mi, Sol",
        "Dó, Ré, Mi"
      ],
      "answer": 0,
      "explain": "Fundamental, terça e sétima menor."
    },
    {
      "id": "3.3-e6",
      "type": "quiz",
      "prompt": "Qual nota define se o acorde é maior ou menor?",
      "options": [
        "Fundamental",
        "Terça",
        "Quinta",
        "Sétima"
      ],
      "answer": 1,
      "explain": "A terça carrega essa informação."
    },
    {
      "id": "3.3-e7",
      "type": "quiz",
      "prompt": "Qual nota define um acorde dominante?",
      "options": [
        "Terça maior",
        "Quinta justa",
        "Sétima menor",
        "Nona"
      ],
      "answer": 2,
      "explain": "Terça maior + sétima menor."
    },
    {
      "id": "3.3-e8",
      "type": "quiz",
      "prompt": "O uso de shells deixa espaço para:",
      "options": [
        "Mais notas no violão",
        "Outros instrumentos e a voz",
        "Um capotraste",
        "Uma segunda guitarra apenas"
      ],
      "answer": 1,
      "explain": "Menos informação harmônica, mais leveza."
    },
    {
      "id": "3.3-e9",
      "type": "quiz",
      "prompt": "Em Dm7–G7–C7M, o par terça/sétima caminha como:",
      "options": [
        "Fá e Dó → Fá e Si → Mi e Si",
        "Fá e Dó → Sol e Ré → Dó e Sol",
        "Ré e Lá → Sol e Ré → Dó e Sol",
        "Mi e Si → Fá e Dó → Sol e Ré"
      ],
      "answer": 0,
      "explain": "Apenas uma nota se move por vez."
    },
    {
      "id": "3.3-e10",
      "type": "quiz",
      "prompt": "Shell voicing também é chamado de:",
      "options": [
        "Acorde sem tônica",
        "Acorde quartal",
        "Cluster",
        "Drop 4"
      ],
      "answer": 0,
      "explain": "O acompanhamento pode dispensar a fundamental."
    }
  ]
};
