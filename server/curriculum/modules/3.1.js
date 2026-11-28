// Módulo 3.1 — Tétrades e extensões no braço
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "3.1",
  "part": 3,
  "title": "Tétrades e extensões no braço",
  "tagline": "Sétimas, nonas e décimas terceiras adaptadas à mão que você tem.",
  "minutes": 45,
  "image": "/images/m-3.1.jpg",
  "imageAlt": "Quatro notas empilhadas brilhando sobre o braço do violão",
  "goals": [
    "Formar 7M, 7, m7, m7M, m7♭5 e dim7",
    "Acrescentar 9, 11 e 13 sem embolar o registro",
    "Escolher omissões que preservem a cor do acorde"
  ],
  "sections": [
    {
      "h": "Quatro notas, quatro famílias",
      "p": [
        "Tétrade é um acorde de quatro notas: tríade mais sétima. A sétima maior fica um semitom abaixo da oitava; a menor, um tom abaixo. A diferença de um semitom entre 7M e 7 é o que separa repouso de tensão.",
        "As seis tétrades básicas são: maior com sétima maior (7M), dominante (7), menor com sétima (m7), menor com sétima maior (m7M), meio-diminuto (m7♭5) e diminuto (dim7)."
      ],
      "visual": {
        "type": "chords",
        "caption": "C7M, C7, Am7 e Dm7 na região aberta.",
        "chords": [
          {
            "name": "C7M",
            "frets": [
              "x",
              3,
              2,
              0,
              0,
              0
            ],
            "baseFret": 1
          },
          {
            "name": "C7",
            "frets": [
              "x",
              3,
              2,
              3,
              1,
              0
            ],
            "baseFret": 1
          },
          {
            "name": "Am7",
            "frets": [
              "x",
              0,
              2,
              0,
              1,
              0
            ],
            "baseFret": 1
          },
          {
            "name": "Dm7",
            "frets": [
              "x",
              "x",
              0,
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
      "h": "Extensões: 9, 11, 13",
      "p": [
        "Nona, décima primeira e décima terceira são a segunda, a quarta e a sexta uma oitava acima. Acrescentá-las engorda o acorde — mas no violão as vozes graves rapidamente embolam, então quase sempre se omite alguma nota.",
        "A regra prática: em acordes com nona, corte a fundamental do baixo ou a quinta; em acordes com 11, evite a terça (que briga com a quarta); em acordes com 13, omita a 11."
      ]
    },
    {
      "h": "Ergonomia antes de teoria",
      "p": [
        "O braço do violão impõe limites: quatro dedos, seis cordas e alcances de cinco casas. Voicings reais costumam ter quatro ou cinco cordas, com uma nota dobrada ou omitida.",
        "Antes de tentar tocar todas as notas de um acorde de 13ª, pergunte: quais três notas identificam esse acorde para o ouvido? Normalmente terça, sétima e a extensão característica."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 5,
        "fret": 3,
        "label": "1"
      },
      {
        "string": 4,
        "fret": 2,
        "label": "3"
      },
      {
        "string": 3,
        "fret": 0,
        "label": "5"
      },
      {
        "string": 2,
        "fret": 0,
        "label": "7M"
      }
    ],
    "practice": [
      "Toque C7M e C7 alternando só o dedo da sétima, ouvindo a diferença.",
      "Monte Am7 e Dm7 e confira corda por corda quais notas soam.",
      "Acrescente a nona em um acorde que você já conhece e observe o que pode ser omitido."
    ]
  },
  "exercises": [
    {
      "id": "3.1-a",
      "type": "quiz",
      "prompt": "Qual é a diferença entre 7M e 7?",
      "options": [
        "A fundamental",
        "A sétima: maior (um semitom abaixo da oitava) contra menor (um tom abaixo)",
        "A quinta",
        "A quantidade de notas"
      ],
      "answer": 1,
      "explain": "A sétima maior fica a 11 semitons da fundamental; a menor, a 10. Em Dó: Si (7M) contra Si♭ (7)."
    },
    {
      "id": "3.1-b",
      "type": "quiz",
      "prompt": "Em um acorde com décima primeira (11), qual nota costuma ser omitida?",
      "options": [
        "A fundamental",
        "A terça",
        "A sétima",
        "A nona"
      ],
      "answer": 1,
      "explain": "A terça e a 11ª ficam a um semitom de distância (Mi e Fá em Dó) e criam atrito. Por isso a 11ª costuma aparecer em acordes suspensos, sem terça."
    },
    {
      "id": "3.1-c",
      "type": "input",
      "prompt": "Qual acorde é formado por Dó, Mi♭, Sol♭ e Si♭♭ (Lá)?",
      "placeholder": "Ex.: C7M",
      "answer": "diminuto",
      "accept": [
        "Cdim7",
        "dim7",
        "dó diminuto",
        "dim"
      ],
      "explain": "Dó–Mi♭–Sol♭–Lá é Cdim7: tríade diminuta mais sétima diminuta. Ele é simétrico — empilhamento de terças menores — e por isso se repete a cada três casas."
    },
    {
      "id": "3.1-d",
      "type": "fret",
      "prompt": "Clique na sétima menor de Lá (o Sol) na 4ª corda.",
      "targets": [
        {
          "string": 4,
          "fret": 5
        }
      ],
      "hint": "Sétima menor = 10 semitons acima da fundamental.",
      "explain": "Sol na 5ª casa da 4ª corda. A sétima menor define o acorde dominante (A7) e aparece em quase todo blues em Lá."
    }
  ],
  "exam": [
    {
      "id": "3.1-e1",
      "type": "quiz",
      "prompt": "Uma tétrade é formada por:",
      "options": [
        "Tríade + sétima",
        "Tríade + nona",
        "Duas terças",
        "Quatro quintas"
      ],
      "answer": 0,
      "explain": "Quatro notas: fundamental, terça, quinta e sétima."
    },
    {
      "id": "3.1-e2",
      "type": "quiz",
      "prompt": "A sétima maior fica a quantos semitons da fundamental?",
      "options": [
        "10",
        "11",
        "12",
        "9"
      ],
      "answer": 1,
      "explain": "Um semitom abaixo da oitava."
    },
    {
      "id": "3.1-e3",
      "type": "quiz",
      "prompt": "A sétima menor fica a quantos semitons da fundamental?",
      "options": [
        "10",
        "11",
        "12",
        "9"
      ],
      "answer": 0,
      "explain": "Um tom abaixo da oitava."
    },
    {
      "id": "3.1-e4",
      "type": "quiz",
      "prompt": "m7 significa:",
      "options": [
        "Menor com sétima maior",
        "Menor com sétima menor",
        "Maior com sétima menor",
        "Meio-diminuto"
      ],
      "answer": 1,
      "explain": "Terça menor + sétima menor."
    },
    {
      "id": "3.1-e5",
      "type": "quiz",
      "prompt": "m7M significa:",
      "options": [
        "Menor com sétima maior",
        "Menor com sétima menor",
        "Maior com sétima maior",
        "Diminuto"
      ],
      "answer": 0,
      "explain": "Terça menor + sétima maior."
    },
    {
      "id": "3.1-e6",
      "type": "quiz",
      "prompt": "m7♭5 significa:",
      "options": [
        "Dominante alterado",
        "Meio-diminuto",
        "Diminuto",
        "Aumentado"
      ],
      "answer": 1,
      "explain": "Terça menor, quinta diminuta e sétima menor."
    },
    {
      "id": "3.1-e7",
      "type": "quiz",
      "prompt": "dim7 é formado por:",
      "options": [
        "Terças maiores",
        "Terças menores empilhadas",
        "Quartas justas",
        "Quintas"
      ],
      "answer": 1,
      "explain": "Tríade diminuta + sétima diminuta."
    },
    {
      "id": "3.1-e8",
      "type": "quiz",
      "prompt": "Em um acorde com décima primeira (11), costuma-se omitir:",
      "options": [
        "A fundamental",
        "A terça",
        "A sétima",
        "A nona"
      ],
      "answer": 1,
      "explain": "Terça e 11ª ficam a um semitom de distância."
    },
    {
      "id": "3.1-e9",
      "type": "quiz",
      "prompt": "Em um acorde com décima terceira (13), costuma-se omitir:",
      "options": [
        "A 11ª",
        "A fundamental",
        "A quinta",
        "A terça"
      ],
      "answer": 0,
      "explain": "A 11ª briga com a terça."
    },
    {
      "id": "3.1-e10",
      "type": "quiz",
      "prompt": "A nona é a:",
      "options": [
        "Segunda uma oitava acima",
        "Quarta uma oitava acima",
        "Sexta uma oitava abaixo",
        "Sétima menor"
      ],
      "answer": 0,
      "explain": "Segunda acrescida de uma oitava."
    }
  ]
};
