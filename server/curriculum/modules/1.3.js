// Módulo 1.3 — Leitura de tablatura, diagramas e cifras
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "1.3",
  "part": 1,
  "title": "Leitura de tablatura, diagramas e cifras",
  "tagline": "Traduzir rapidamente as três escritas que aparecem em qualquer cifra de violão.",
  "minutes": 30,
  "image": "/images/m-1.3.jpg",
  "imageAlt": "Partituras, tablaturas e diagramas de acorde sobre uma mesa de madeira",
  "goals": [
    "Ler uma tablatura de quatro compassos sem contar linha por linha",
    "Interpretar diagramas de acordes, incluindo cordas mudas e pestana",
    "Reconhecer símbolos de cifra (7M, m7, sus4) e de batida"
  ],
  "sections": [
    {
      "h": "Tablatura: seis linhas, seis cordas",
      "p": [
        "Na tablatura, cada linha é uma corda — a linha de cima é a 1ª corda (Mi agudo) e a de baixo é a 6ª (Mi grave). Os números indicam a casa a ser pressionada; o 0 é a corda solta e o x é a corda abafada.",
        "A tablatura mostra onde tocar, mas não diz a duração de cada nota: para o ritmo você precisa da partitura ou da indicação de batida. É por isso que ela costuma vir acompanhada das cifras."
      ],
      "visual": {
        "type": "tab",
        "caption": "Um riff na 6ª e na 5ª corda — leia da esquerda para a direita.",
        "rows": [
          {
            "label": "e",
            "text": "-------------------------"
          },
          {
            "label": "B",
            "text": "-------------------------"
          },
          {
            "label": "G",
            "text": "-------------------------"
          },
          {
            "label": "D",
            "text": "-------------------------"
          },
          {
            "label": "A",
            "text": "-------------0---3---0---"
          },
          {
            "label": "E",
            "text": "-3---5---3---------------"
          }
        ]
      }
    },
    {
      "h": "Diagramas de acorde",
      "p": [
        "O diagrama é a visão vertical do braço: a linha da esquerda é a 6ª corda e as linhas verticais representam os trastes. Os pontos mostram onde os dedos descem, e os números dentro deles indicam o dedo da mão esquerda.",
        "Acima do diagrama: um \"x\" significa corda que não deve soar, um \"o\" significa corda solta. Uma barra horizontal atravessando todas as cordas indica pestana."
      ],
      "visual": {
        "type": "chords",
        "caption": "Dó maior e Lá menor — repare no x da 6ª corda do Dó.",
        "chords": [
          {
            "name": "C",
            "frets": "x32010",
            "fingers": "x32010"
          },
          {
            "name": "Am",
            "frets": "x02210",
            "fingers": "x02310"
          }
        ]
      }
    },
    {
      "h": "Cifras, símbolos e batidas",
      "p": [
        "A cifra é um resumo harmônico escrito acima da letra. A letra é a fundamental, o restante é a qualidade do acorde: \"7M\" é sétima maior, \"7\" é sétima dominante, \"m\" é menor, \"sus4\" troca a terça pela quarta, \"add9\" acrescenta a nona sem a sétima.",
        "Nas batidas, as setas ↓ e ↑ indicam palhetada para baixo e para cima; o \"x\" sobre a seta pede que as cordas sejam abafadas com a mão direita, produzindo um som percussivo sem altura definida."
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
        "string": 4,
        "fret": 2,
        "label": "E"
      },
      {
        "string": 3,
        "fret": 0,
        "label": "G"
      },
      {
        "string": 2,
        "fret": 1,
        "label": "C"
      },
      {
        "string": 1,
        "fret": 0,
        "label": "E"
      }
    ],
    "practice": [
      "Leia em voz alta a tablatura de um riff antes de tocá-lo.",
      "Desenhe de memória o diagrama de Dó maior, marcando x, 0 e os dedos.",
      "Escreva a cifra de uma música que você gosta e identifique os símbolos que não conhece."
    ]
  },
  "exercises": [
    {
      "id": "1.3-a",
      "type": "quiz",
      "prompt": "Na tablatura acima, o primeiro número é um 3 na linha de baixo (corda E). O que se toca?",
      "options": [
        "Corda 6 solta",
        "Casa 3 da 6ª corda",
        "Casa 3 da 1ª corda",
        "Corda 3 solta"
      ],
      "answer": 1,
      "explain": "A linha de baixo é a 6ª corda (Mi grave). Número 3 nessa linha significa pressionar a 3ª casa — a nota Sol.",
      "visual": {
        "type": "tab",
        "rows": [
          {
            "label": "e",
            "text": "-------------------------"
          },
          {
            "label": "B",
            "text": "-------------------------"
          },
          {
            "label": "G",
            "text": "-------------------------"
          },
          {
            "label": "D",
            "text": "-------------------------"
          },
          {
            "label": "A",
            "text": "-------------0---3---0---"
          },
          {
            "label": "E",
            "text": "-3---5---3---------------"
          }
        ]
      }
    },
    {
      "id": "1.3-b",
      "type": "quiz",
      "prompt": "No diagrama de Dó maior (x32010), qual corda não deve ser tocada?",
      "options": [
        "6ª corda",
        "5ª corda",
        "3ª corda",
        "1ª corda"
      ],
      "answer": 0,
      "explain": "O \"x\" na posição da 6ª corda pede que ela fique muda. No Dó maior, a nota grave é o Dó da 5ª corda (casa 3), não o Mi da 6ª.",
      "visual": {
        "type": "chords",
        "chords": [
          {
            "name": "C",
            "frets": "x32010",
            "fingers": "x32010"
          }
        ]
      }
    },
    {
      "id": "1.3-c",
      "type": "input",
      "prompt": "O que significa o símbolo \"7M\" em uma cifra?",
      "placeholder": "Ex.: sétima diminuta",
      "answer": "sétima maior",
      "accept": [
        "7 maior",
        "setima maior",
        "sétima maior com terça maior"
      ],
      "explain": "7M (ou maj7) é o acorde com sétima maior — a sétima fica a um semitom abaixo da oitava. Sem o \"M\", o 7 sozinho é sétima dominante, um semitom mais grave."
    },
    {
      "id": "1.3-d",
      "type": "quiz",
      "prompt": "Numa batida escrita com setas e um \"x\" sobre a seta, o \"x\" indica:",
      "options": [
        "Tocar mais forte",
        "Abafar as cordas com a mão direita",
        "Tocar apenas o baixo",
        "Subir a afinação"
      ],
      "answer": 1,
      "explain": "O x é abafamento percussivo: a mão direita encosta nas cordas e o ataque produz um \"tch\" sem nota definida. É a base das levadas de samba e funk."
    }
  ],
  "exam": [
    {
      "id": "1.3-e1",
      "type": "quiz",
      "prompt": "Na tablatura, a linha de cima representa:",
      "options": [
        "A 6ª corda",
        "A 1ª corda",
        "O tempo",
        "A casa 1"
      ],
      "answer": 1,
      "explain": "Linha superior = 1ª corda."
    },
    {
      "id": "1.3-e2",
      "type": "quiz",
      "prompt": "Um número na tablatura indica:",
      "options": [
        "A corda",
        "A casa a pressionar",
        "O dedo",
        "O tempo"
      ],
      "answer": 1,
      "explain": "O número é a casa."
    },
    {
      "id": "1.3-e3",
      "type": "quiz",
      "prompt": "O número 0 na tablatura significa:",
      "options": [
        "Corda abafada",
        "Corda solta",
        "Casa 10",
        "Silêncio"
      ],
      "answer": 1,
      "explain": "Zero é corda solta."
    },
    {
      "id": "1.3-e4",
      "type": "quiz",
      "prompt": "No diagrama de acorde, o x acima de uma corda significa:",
      "options": [
        "Corda solta",
        "Corda que não deve soar",
        "Corda dobrada",
        "Pestana"
      ],
      "answer": 1,
      "explain": "x = corda muda."
    },
    {
      "id": "1.3-e5",
      "type": "quiz",
      "prompt": "O símbolo \"o\" acima de uma corda indica:",
      "options": [
        "Corda solta",
        "Corda muda",
        "Corda nova",
        "Dedo 4"
      ],
      "answer": 0,
      "explain": "o = corda solta tocada."
    },
    {
      "id": "1.3-e6",
      "type": "quiz",
      "prompt": "O que significa 7M em uma cifra?",
      "options": [
        "Sétima dominante",
        "Sétima maior",
        "Sétima menor",
        "Sétima diminuta"
      ],
      "answer": 1,
      "explain": "7M = sétima maior."
    },
    {
      "id": "1.3-e7",
      "type": "quiz",
      "prompt": "O que significa o \"7\" sozinho?",
      "options": [
        "Sétima maior",
        "Sétima dominante",
        "Sétima diminuta",
        "Acorde suspenso"
      ],
      "answer": 1,
      "explain": "7 = sétima menor com terça maior (dominante)."
    },
    {
      "id": "1.3-e8",
      "type": "quiz",
      "prompt": "A letra \"m\" depois da cifra indica:",
      "options": [
        "Moderado",
        "Menor",
        "Meio-diminuto",
        "Médio"
      ],
      "answer": 1,
      "explain": "m = menor, terça menor."
    },
    {
      "id": "1.3-e9",
      "type": "quiz",
      "prompt": "O que sus4 faz com o acorde?",
      "options": [
        "Elimina a quinta",
        "Troca a terça pela quarta",
        "Dobra a fundamental",
        "Acrescenta a sétima"
      ],
      "answer": 1,
      "explain": "sus4 substitui a terça pela quarta justa."
    },
    {
      "id": "1.3-e10",
      "type": "quiz",
      "prompt": "O \"x\" sobre uma seta de batida pede:",
      "options": [
        "Ataque mais forte",
        "Abafamento percussivo",
        "Batida para cima",
        "Silêncio total"
      ],
      "answer": 1,
      "explain": "Abafa as cordas e produz som percussivo."
    }
  ]
};
