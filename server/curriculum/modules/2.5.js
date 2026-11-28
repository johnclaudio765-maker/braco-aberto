// Módulo 2.5 — Campo harmônico aplicado ao braço
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "2.5",
  "part": 2,
  "title": "Campo harmônico aplicado ao braço",
  "tagline": "Os sete graus de qualquer tonalidade, com o desenho debaixo dos dedos.",
  "minutes": 40,
  "image": "/images/m-2.5.jpg",
  "imageAlt": "Sete blocos em círculo representando os graus do campo harmônico",
  "goals": [
    "Formar o campo harmônico maior e menor de qualquer tonalidade",
    "Visualizar I, IV e V na 6ª e 5ª cordas",
    "Usar os graus para prever o próximo acorde"
  ],
  "sections": [
    {
      "h": "Sete acordes de uma escala",
      "p": [
        "Empilhando terças sobre cada grau da escala maior, chega-se a sete acordes: I e IV e V maiores, ii, iii e vi menores, vii meio-diminuto. Em Dó: C, Dm, Em, F, G, Am, Bm7♭5.",
        "No braço, isso vira um mapa de três posições que se repetem: o I, o IV e o V estão sempre a uma quinta de distância — o que, na prática, significa uma corda abaixo ou cinco casas à frente."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Em Sol maior: I na 6ª corda, IV na 5ª e V duas casas à frente do IV.",
        "marks": [
          {
            "string": 6,
            "fret": 3,
            "label": "I"
          },
          {
            "string": 5,
            "fret": 3,
            "label": "IV"
          },
          {
            "string": 5,
            "fret": 5,
            "label": "V"
          },
          {
            "string": 6,
            "fret": 10,
            "label": "IV"
          },
          {
            "string": 5,
            "fret": 10,
            "label": "I"
          }
        ]
      }
    },
    {
      "h": "O campo menor",
      "p": [
        "O campo harmônico menor natural gera i, ii°, III, iv, v, VI e VII. Na prática, porém, o v costuma virar V (dominante) para criar a cadência: em Lá menor, Mi7 no lugar de Mi menor.",
        "O campo menor harmônico é o que explica esse V maior, além do vii° e do III aumentado."
      ]
    },
    {
      "h": "Pensar em graus, não em nomes",
      "p": [
        "Quem pensa em graus consegue transpor sem decorar doze tonalidades. Se a música faz I–vi–IV–V em Dó, ela fará I–vi–IV–V em qualquer tom — e o desenho no braço será o mesmo, deslocado.",
        "Treine tocar a sequência mudando apenas a região do braço, mantendo as formas do CAGED."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 6,
        "fret": 3,
        "label": "I"
      },
      {
        "string": 5,
        "fret": 3,
        "label": "IV"
      },
      {
        "string": 5,
        "fret": 5,
        "label": "V"
      },
      {
        "string": 6,
        "fret": 5,
        "label": "II"
      }
    ],
    "practice": [
      "Toque I–IV–V em três tonalidades diferentes sem mudar de região.",
      "Cante os graus enquanto toca o campo harmônico de Sol.",
      "Troque o v menor por V7 em uma música em menor e ouça a diferença."
    ]
  },
  "exercises": [
    {
      "id": "2.5-a",
      "type": "quiz",
      "prompt": "No campo harmônico maior, quais graus são menores?",
      "options": [
        "I, IV e V",
        "ii, iii e vi",
        "ii, IV e vi",
        "iii, V e vii"
      ],
      "answer": 1,
      "explain": "ii, iii e vi são menores; I, IV e V são maiores e vii é meio-diminuto. É essa mistura que dá ao campo maior sua cor característica."
    },
    {
      "id": "2.5-b",
      "type": "input",
      "prompt": "Qual é o V grau de Ré maior?",
      "placeholder": "Ex.: Sol",
      "answer": "Lá maior",
      "accept": [
        "A",
        "A7",
        "la maior",
        "lá"
      ],
      "explain": "Uma quinta acima de Ré é Lá. O V grau é sempre uma quinta acima da tônica — duas casas à frente na corda seguinte."
    },
    {
      "id": "2.5-c",
      "type": "fret",
      "prompt": "Em Sol maior, clique no IV grau (Dó) na 5ª corda.",
      "targets": [
        {
          "string": 5,
          "fret": 3
        }
      ],
      "hint": "O IV está uma quarta acima do I.",
      "explain": "Dó está na 3ª casa da 5ª corda. Do Sol (6ª corda, casa 3) ao Dó, a mão praticamente não se move: só desce uma corda."
    },
    {
      "id": "2.5-d",
      "type": "quiz",
      "prompt": "Em Lá menor, por que o acorde de Mi costuma aparecer como Mi7?",
      "options": [
        "Porque o campo menor natural não tem V maior",
        "Porque todo acorde menor precisa de sétima",
        "Porque Mi7 é mais fácil de tocar",
        "Porque a escala menor não tem quinta"
      ],
      "answer": 0,
      "explain": "No menor natural o V é menor (Em). Elevar a sétima da escala (Sol♯) transforma Em em E7 e cria a tensão que resolve em Lá — a cadência do menor harmônico."
    }
  ],
  "exam": [
    {
      "id": "2.5-e1",
      "type": "quiz",
      "prompt": "No campo harmônico maior, os graus menores são:",
      "options": [
        "I, IV e V",
        "ii, iii e vi",
        "ii, IV e vi",
        "iii, V e vii"
      ],
      "answer": 1,
      "explain": "ii, iii e vi são menores."
    },
    {
      "id": "2.5-e2",
      "type": "quiz",
      "prompt": "O vii grau do campo maior é:",
      "options": [
        "Maior",
        "Menor",
        "Meio-diminuto",
        "Aumentado"
      ],
      "answer": 2,
      "explain": "vii é meio-diminuto (m7♭5)."
    },
    {
      "id": "2.5-e3",
      "type": "quiz",
      "prompt": "O campo harmônico de Dó maior é:",
      "options": [
        "C Dm Em F G Am Bm7♭5",
        "C D E F G A B",
        "Cm Dm Em Fm Gm Am Bdim",
        "C Dm E F G Am Bm"
      ],
      "answer": 0,
      "explain": "Somente ii, iii e vi são menores."
    },
    {
      "id": "2.5-e4",
      "type": "quiz",
      "prompt": "O V grau de Ré maior é:",
      "options": [
        "Sol maior",
        "Lá maior",
        "Mi maior",
        "Si maior"
      ],
      "answer": 1,
      "explain": "Uma quinta acima de Ré = Lá."
    },
    {
      "id": "2.5-e5",
      "type": "quiz",
      "prompt": "O IV grau de Sol maior é:",
      "options": [
        "Dó maior",
        "Ré maior",
        "Lá maior",
        "Mi maior"
      ],
      "answer": 0,
      "explain": "Uma quarta acima de Sol = Dó."
    },
    {
      "id": "2.5-e6",
      "type": "quiz",
      "prompt": "Em Lá menor, o acorde de Mi costuma aparecer como:",
      "options": [
        "Em",
        "Em7",
        "E7",
        "E7M"
      ],
      "answer": 2,
      "explain": "A sétima elevada (Sol♯) cria o dominante."
    },
    {
      "id": "2.5-e7",
      "type": "quiz",
      "prompt": "O ii grau de Sol maior é:",
      "options": [
        "Lá menor",
        "Si menor",
        "Ré maior",
        "Mi menor"
      ],
      "answer": 0,
      "explain": "Am7 é o ii de Sol."
    },
    {
      "id": "2.5-e8",
      "type": "quiz",
      "prompt": "Pensar em graus em vez de nomes permite:",
      "options": [
        "Tocar mais rápido",
        "Transpor para qualquer tonalidade",
        "Eliminar acordes",
        "Mudar a afinação"
      ],
      "answer": 1,
      "explain": "O desenho se desloca, a função permanece."
    },
    {
      "id": "2.5-e9",
      "type": "quiz",
      "prompt": "I e IV estão separados por:",
      "options": [
        "Uma quarta justa",
        "Uma quinta justa",
        "Um tom",
        "Uma oitava"
      ],
      "answer": 0,
      "explain": "Cinco semitons."
    },
    {
      "id": "2.5-e10",
      "type": "quiz",
      "prompt": "Na cadência ii–V–I em Fá maior, o V é:",
      "options": [
        "Sol7",
        "Dó7",
        "Ré7",
        "Lá7"
      ],
      "answer": 1,
      "explain": "Dó7 resolve em Fá."
    }
  ]
};
