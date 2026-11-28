// Módulo 4.6 — Afinações alternativas (Open Tunings e Drop D)
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "4.6",
  "part": 4,
  "title": "Afinações alternativas (Open Tunings e Drop D)",
  "tagline": "Drop D, DADGAD e Open G: os intervalos mudam, os voicings também.",
  "minutes": 45,
  "image": "/images/m-4.6.jpg",
  "imageAlt": "Violão com capotraste e afinação alternativa destacada nas cravelhas",
  "goals": [
    "Afinar em Drop D, DADGAD e Open G",
    "Recalcular os intervalos entre cordas em cada afinação",
    "Criar voicings que aproveitam as cordas soltas"
  ],
  "sections": [
    {
      "h": "Drop D e o baixo que desce",
      "p": [
        "No Drop D, apenas a 6ª corda desce de Mi para Ré. A distância entre a 6ª e a 5ª deixa de ser uma quarta e vira uma quinta — o que permite tocar power chords com um dedo só e dá um Ré grave imediato.",
        "As formas de acorde mudam: o ré grave não pertence a todos os acordes, então cordas graves precisam ser abafadas com mais frequência."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Drop D: 6ª corda em Ré — os intervalos com a 5ª corda mudam.",
        "marks": [
          {
            "string": 6,
            "fret": 0,
            "label": "D"
          },
          {
            "string": 5,
            "fret": 0,
            "label": "A"
          },
          {
            "string": 4,
            "fret": 0,
            "label": "D"
          },
          {
            "string": 3,
            "fret": 0,
            "label": "G"
          },
          {
            "string": 2,
            "fret": 0,
            "label": "B"
          },
          {
            "string": 1,
            "fret": 0,
            "label": "E"
          }
        ]
      }
    },
    {
      "h": "DADGAD",
      "p": [
        "DADGAD (Ré–Lá–Ré–Sol–Lá–Ré) é quase todo em quartas e quintas, sem terça. Isso a torna ambígua: serve para maiores e menores, com som modal, muito usada na música celta e na world music.",
        "Como há três Ré e duas Lá, qualquer nota nessas cordas ressoa. Os voicings costumam usar apenas duas ou três notas presas."
      ]
    },
    {
      "h": "Open G",
      "p": [
        "Open G (Ré–Sol–Ré–Sol–Si–Ré) forma um Sol maior com as cordas soltas. Basta uma pestana ou um slide para mudar o acorde — é a afinação do blues de slide e de Keith Richards.",
        "Em Open G, os acordes maiores aparecem com um dedo; os menores exigem deslocar a terça (o Si) e, por isso, soam menos naturais — razão pela qual o blues em Open G é quase todo maior ou com sétima."
      ],
      "list": [
        "Padrão: E A D G B E",
        "Drop D: D A D G B E",
        "DADGAD: D A D G A D",
        "Open G: D G D G B D"
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 6,
        "fret": 0,
        "label": "D"
      },
      {
        "string": 5,
        "fret": 0,
        "label": "A"
      },
      {
        "string": 4,
        "fret": 0,
        "label": "D"
      },
      {
        "string": 1,
        "fret": 0,
        "label": "E"
      }
    ],
    "practice": [
      "Afine a 6ª corda em Ré e toque um riff com cordas soltas.",
      "Em Open G, faça um acorde maior com um dedo só.",
      "Toque a mesma melodia em DADGAD e compare as ressonâncias."
    ]
  },
  "exercises": [
    {
      "id": "4.6-a",
      "type": "quiz",
      "prompt": "No Drop D, qual corda é alterada e para qual nota?",
      "options": [
        "1ª corda para Ré",
        "6ª corda para Ré",
        "5ª corda para Sol",
        "3ª corda para Fá"
      ],
      "answer": 1,
      "explain": "A 6ª corda desce de Mi para Ré. As outras cinco permanecem iguais, o que mantém as formas conhecidas quase intactas."
    },
    {
      "id": "4.6-b",
      "type": "input",
      "prompt": "Quais são as seis notas da afinação Open G, da 6ª para a 1ª?",
      "placeholder": "Ex.: E A D G B E",
      "answer": "D G D G B D",
      "accept": [
        "ré sol ré sol si ré",
        "DGDGBD"
      ],
      "explain": "Ré–Sol–Ré–Sol–Si–Ré forma Sol maior com as cordas soltas: a tríade Sol–Si–Ré já está no braço sem pressionar nada."
    },
    {
      "id": "4.6-c",
      "type": "quiz",
      "prompt": "Por que o DADGAD é considerado uma afinação modal?",
      "options": [
        "Porque não tem terça, ficando entre maior e menor",
        "Porque só tem notas graves",
        "Porque usa duas cordas a menos",
        "Porque é afinada um tom abaixo"
      ],
      "answer": 0,
      "explain": "Sem a terça, o acorde de cordas soltas é ambíguo. Você decide se é maior ou menor pela nota que pressiona."
    },
    {
      "id": "4.6-d",
      "type": "fret",
      "prompt": "Em Drop D, clique no Ré da 6ª corda uma oitava acima da corda solta.",
      "targets": [
        {
          "string": 6,
          "fret": 12
        }
      ],
      "hint": "A oitava está sempre na 12ª casa.",
      "explain": "A 12ª casa da 6ª corda em Drop D é Ré, uma oitava acima. A relação de oitava não muda com a afinação — só a nota de partida."
    }
  ],
  "exam": [
    {
      "id": "4.6-e1",
      "type": "quiz",
      "prompt": "No Drop D, a corda alterada é:",
      "options": [
        "1ª, para Ré",
        "6ª, para Ré",
        "5ª, para Sol",
        "3ª, para Fá"
      ],
      "answer": 1,
      "explain": "A 6ª desce de Mi para Ré."
    },
    {
      "id": "4.6-e2",
      "type": "quiz",
      "prompt": "A afinação DADGAD é:",
      "options": [
        "Ré Lá Ré Sol Lá Ré",
        "Ré Lá Ré Sol Si Ré",
        "Ré Sol Ré Sol Si Ré",
        "Mi Lá Ré Sol Si Mi"
      ],
      "answer": 0,
      "explain": "D A D G A D."
    },
    {
      "id": "4.6-e3",
      "type": "quiz",
      "prompt": "A afinação Open G é:",
      "options": [
        "Ré Sol Ré Sol Si Ré",
        "Ré Lá Ré Sol Lá Ré",
        "Sol Sol Ré Sol Si Ré",
        "Ré Sol Ré Sol Dó Ré"
      ],
      "answer": 0,
      "explain": "D G D G B D."
    },
    {
      "id": "4.6-e4",
      "type": "quiz",
      "prompt": "DADGAD é ambígua porque:",
      "options": [
        "Não tem terça",
        "Tem duas oitavas",
        "Só tem cordas graves",
        "Não tem quinta"
      ],
      "answer": 0,
      "explain": "Sem terça, pode servir a maior e menor."
    },
    {
      "id": "4.6-e5",
      "type": "quiz",
      "prompt": "Com as cordas soltas, o Open G forma:",
      "options": [
        "Sol maior",
        "Sol menor",
        "Ré maior",
        "Dó maior"
      ],
      "answer": 0,
      "explain": "Sol–Si–Ré já está no braço."
    },
    {
      "id": "4.6-e6",
      "type": "quiz",
      "prompt": "No Drop D, um power chord pode ser feito com:",
      "options": [
        "Um dedo só",
        "Quatro dedos",
        "Uma pestana completa",
        "Dois capotrastes"
      ],
      "answer": 0,
      "explain": "A 6ª e a 5ª ficam a uma quinta."
    },
    {
      "id": "4.6-e7",
      "type": "quiz",
      "prompt": "A oitava continua na casa 12 em:",
      "options": [
        "Só na afinação padrão",
        "Qualquer afinação",
        "Só no Open G",
        "Só no Drop D"
      ],
      "answer": 1,
      "explain": "A relação de oitava não muda."
    },
    {
      "id": "4.6-e8",
      "type": "quiz",
      "prompt": "A afinação padrão é:",
      "options": [
        "E A D G B E",
        "D A D G B E",
        "E B G D A E (da 1ª para a 6ª)",
        "D G D G B D"
      ],
      "answer": 0,
      "explain": "Mi Lá Ré Sol Si Mi."
    },
    {
      "id": "4.6-e9",
      "type": "quiz",
      "prompt": "Em afinações abertas, é preciso cuidar para:",
      "options": [
        "Não usar pestana",
        "Abafar cordas graves que não pertencem ao acorde",
        "Tocar mais devagar",
        "Retirar o capotraste"
      ],
      "answer": 1,
      "explain": "O bordão pode não pertencer à harmonia."
    },
    {
      "id": "4.6-e10",
      "type": "quiz",
      "prompt": "Em Open G, acordes menores exigem:",
      "options": [
        "Deslocar a terça",
        "Mudar a afinação",
        "Usar capotraste na 5ª casa",
        "Tocar só cordas soltas"
      ],
      "answer": 0,
      "explain": "O Si precisa descer para Si♭."
    }
  ]
};
