// Módulo 3.5 — Empréstimo modal e acordes híbridos
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "3.5",
  "part": 3,
  "title": "Empréstimo modal e acordes híbridos",
  "tagline": "IVm, ♭VII7, F/G: cores de fora do tom com cordas soltas.",
  "minutes": 40,
  "image": "/images/m-3.5.jpg",
  "imageAlt": "Acordes com baixo deslocado e cordas soltas ressoando",
  "goals": [
    "Identificar acordes emprestados do modo paralelo",
    "Montar híbridos com baixo deslocado",
    "Explorar ressonância de cordas soltas em voicings"
  ],
  "sections": [
    {
      "h": "Empréstimo modal",
      "p": [
        "Empréstimo modal é usar acordes do modo paralelo — geralmente do menor — dentro de uma música maior. Em Dó maior, o Fm (IVm) vem do campo de Dó menor e cria um efeito de melancolia imediata.",
        "Os mais usados são IVm, ♭VII7, ♭VI7M e o ii meio-diminuto. Eles não pedem preparação: aparecem e o ouvido aceita, porque compartilham notas com a tonalidade."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Fm (IVm de Dó) e B♭7 (♭VII7 de Dó) na região do braço.",
        "marks": [
          {
            "string": 6,
            "fret": 1,
            "label": "F"
          },
          {
            "string": 5,
            "fret": 8,
            "label": "F"
          },
          {
            "string": 4,
            "fret": 8,
            "label": "B♭"
          }
        ]
      }
    },
    {
      "h": "Acordes híbridos",
      "p": [
        "Um híbrido combina a tríade de um acorde com outro baixo: F/G é Fá maior sobre Sol, o que produz um som de G11 sem terça. C/D é Dó maior sobre Ré — um D9(no3) com sabor suspenso.",
        "A vantagem no violão é usar cordas soltas como pedal: o Sol e o Si soltos sob um acorde de Fá criam ressonância que nenhum acorde fechado oferece."
      ],
      "visual": {
        "type": "chords",
        "caption": "F/G com o baixo em Sol e cordas agudas soltas.",
        "chords": [
          {
            "name": "F/G",
            "frets": [
              3,
              "x",
              3,
              2,
              1,
              1
            ],
            "baseFret": 1
          }
        ]
      }
    },
    {
      "h": "Cordas soltas como recurso",
      "p": [
        "Cordas soltas vibram por simpatia e enriquecem o acorde. Um voicing que deixa a 1ª e a 2ª soltas (Mi e Si) sempre terá mais brilho do que a mesma harmonia toda pressionada.",
        "Procure voicings que preservem Mi agudo ou Si solto no topo: é o atalho mais rápido para um som \"violonístico\"."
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
        "string": 4,
        "fret": 3,
        "label": "F"
      },
      {
        "string": 3,
        "fret": 2,
        "label": "A"
      },
      {
        "string": 1,
        "fret": 0,
        "label": "E"
      }
    ],
    "practice": [
      "Toque Dó maior e depois Fm, ouvindo o efeito do IVm.",
      "Faça F/G e depois G, comparando a tensão.",
      "Mantenha o Mi agudo solto enquanto muda os acordes."
    ]
  },
  "exercises": [
    {
      "id": "3.5-a",
      "type": "quiz",
      "prompt": "Em Dó maior, o acorde Fm é um empréstimo de qual modo?",
      "options": [
        "Dó menor",
        "Dó lídio",
        "Sol mixolídio",
        "Lá menor"
      ],
      "answer": 0,
      "explain": "Fm é o iv do campo de Dó menor. Emprestado para o maior, cria o efeito de \"luz que apaga\" típico da MPB e do pop."
    },
    {
      "id": "3.5-b",
      "type": "quiz",
      "prompt": "O que significa F/G?",
      "options": [
        "Fá menor com sétima",
        "Tríade de Fá maior com Sol no baixo",
        "Fá e Sol tocados alternadamente",
        "Fá com nona"
      ],
      "answer": 1,
      "explain": "F/G é a tríade de Fá sobre a nota Sol. O resultado soa como um G11 sem terça — suspenso e aberto."
    },
    {
      "id": "3.5-c",
      "type": "fret",
      "prompt": "Clique no baixo de F/G — a nota Sol — na 6ª corda.",
      "targets": [
        {
          "string": 6,
          "fret": 3
        }
      ],
      "hint": "Sol está três casas acima do Mi grave.",
      "explain": "Sol na 3ª casa da 6ª corda. Com a tríade de Fá acima, você tem o híbrido F/G e um baixo que se move por graus conjuntos."
    },
    {
      "id": "3.5-d",
      "type": "quiz",
      "prompt": "Por que cordas soltas são valiosas em voicings híbridos?",
      "options": [
        "Facilitam a pestana",
        "Ressoam por simpatia e acrescentam brilho",
        "Deixam o acorde mais grave",
        "Permitem afinar mais rápido"
      ],
      "answer": 1,
      "explain": "Cordas soltas vibram com mais liberdade e ressonância simpática, criando um som mais aberto e \"violonístico\"."
    }
  ],
  "exam": [
    {
      "id": "3.5-e1",
      "type": "quiz",
      "prompt": "Em Dó maior, o IVm é:",
      "options": [
        "Fá menor",
        "Sol menor",
        "Ré menor",
        "Lá menor"
      ],
      "answer": 0,
      "explain": "Fm vem do campo de Dó menor."
    },
    {
      "id": "3.5-e2",
      "type": "quiz",
      "prompt": "O ♭VII7 de Dó maior é:",
      "options": [
        "Si♭7",
        "Si7",
        "Lá♭7",
        "Fá7"
      ],
      "answer": 0,
      "explain": "O sétimo grau rebaixado, com sétima."
    },
    {
      "id": "3.5-e3",
      "type": "quiz",
      "prompt": "O ♭VI7M de Dó maior é:",
      "options": [
        "Lá♭7M",
        "Lá7M",
        "Sol♭7M",
        "Mi♭7M"
      ],
      "answer": 0,
      "explain": "Sexto grau rebaixado com sétima maior."
    },
    {
      "id": "3.5-e4",
      "type": "quiz",
      "prompt": "O empréstimo modal costuma vir do:",
      "options": [
        "Modo paralelo (geralmente menor)",
        "Campo de outra tonalidade distante",
        "Modo lídio",
        "Cromatismo da melodia"
      ],
      "answer": 0,
      "explain": "Mesma tônica, modo diferente."
    },
    {
      "id": "3.5-e5",
      "type": "quiz",
      "prompt": "F/G significa:",
      "options": [
        "Fá maior com Sol no baixo",
        "Sol maior com Fá no baixo",
        "Fá e Sol alternados",
        "Fá com nona"
      ],
      "answer": 0,
      "explain": "Tríade de Fá sobre o baixo Sol."
    },
    {
      "id": "3.5-e6",
      "type": "quiz",
      "prompt": "C/D significa:",
      "options": [
        "Dó maior com Ré no baixo",
        "Ré maior com Dó no baixo",
        "Dó menor",
        "Dó com sétima"
      ],
      "answer": 0,
      "explain": "Tríade de Dó sobre o baixo Ré."
    },
    {
      "id": "3.5-e7",
      "type": "quiz",
      "prompt": "Cordas soltas em um voicing acrescentam:",
      "options": [
        "Volume",
        "Ressonância e brilho",
        "Afinação",
        "Velocidade"
      ],
      "answer": 1,
      "explain": "Elas vibram com mais liberdade e por simpatia."
    },
    {
      "id": "3.5-e8",
      "type": "quiz",
      "prompt": "F/G soa como um:",
      "options": [
        "G11 sem terça",
        "G7",
        "F7M",
        "Dm7"
      ],
      "answer": 0,
      "explain": "A terça de Sol não está presente."
    },
    {
      "id": "3.5-e9",
      "type": "quiz",
      "prompt": "O empréstimo modal cria principalmente:",
      "options": [
        "Suspensão",
        "Cor e melancolia",
        "Velocidade",
        "Repetição"
      ],
      "answer": 1,
      "explain": "É uma mudança de cor harmônica."
    },
    {
      "id": "3.5-e10",
      "type": "quiz",
      "prompt": "Dó menor tem como notas alteradas:",
      "options": [
        "Mi♭, Lá♭ e Si♭",
        "Fá♯, Dó♯ e Sol♯",
        "Ré♭ e Sol♭",
        "Somente Si♭"
      ],
      "answer": 0,
      "explain": "São os três bemóis do campo menor."
    }
  ]
};
