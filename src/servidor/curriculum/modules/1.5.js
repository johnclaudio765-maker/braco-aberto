// Módulo 1.5 — Acordes abertos e pestana inicial
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "1.5",
  "part": 1,
  "title": "Acordes abertos e pestana inicial",
  "tagline": "Os cinco desenhos naturais, seus menores e a mecânica da pestana.",
  "minutes": 35,
  "image": "/images/m-1.5.jpg",
  "imageAlt": "Mão formando um acorde de pestana no braço do violão",
  "goals": [
    "Montar C, A, G, E, D e as versões menores na região aberta",
    "Distribuir os dedos sem abafar cordas vizinhas",
    "Aplicar a pestana com pressão vinda do braço, não do polegar"
  ],
  "sections": [
    {
      "h": "Os cinco desenhos naturais",
      "p": [
        "A maioria dos acordes que você toca vem de cinco formas básicas: Dó, Lá, Sol, Mi e Ré. Elas usam cordas soltas à esquerda e, por isso, só funcionam nessa posição — mas são a matéria-prima de todo o braço, como o módulo 2.1 mostra.",
        "Trocar entre eles sem parar o som exige antecipar a forma seguinte: mantenha os dedos baixos e próximos das cordas, movendo o mínimo possível."
      ],
      "visual": {
        "type": "chords",
        "caption": "As cinco formas abertas maiores.",
        "chords": [
          {
            "name": "C",
            "frets": "x32010"
          },
          {
            "name": "A",
            "frets": "x02220"
          },
          {
            "name": "G",
            "frets": "320003"
          },
          {
            "name": "E",
            "frets": "022100"
          },
          {
            "name": "D",
            "frets": "xx0232"
          }
        ]
      }
    },
    {
      "h": "Os menores",
      "p": [
        "Cada forma maior tem um par menor, obtido baixando a terça um semitom. Nos desenhos abertos, isso aparece como um dedo a menos ou um dedo deslocado: Mi maior vira Mi menor tirando o dedo 1; Lá maior vira Lá menor mudando o dedo 2 para a 3ª corda."
      ],
      "visual": {
        "type": "chords",
        "caption": "Lá menor, Mi menor e Ré menor.",
        "chords": [
          {
            "name": "Am",
            "frets": "x02210"
          },
          {
            "name": "Em",
            "frets": "022000"
          },
          {
            "name": "Dm",
            "frets": "xx0231"
          }
        ]
      }
    },
    {
      "h": "A pestana",
      "p": [
        "A pestana é um dedo (quase sempre o 1) deitado sobre várias cordas no mesmo traste. A pressão vem de puxar o braço levemente para trás com o antebraço esquerdo, mantendo o polegar como eixo — apertar com o polegar só produz dor e som abafado.",
        "Coloque o dedo ligeiramente de lado, com a parte óssea encostando nas cordas, e gire o dedo até encontrar o ponto em que as seis soam. Se as cordas do meio falharem, o problema quase sempre é a curva do dedo, não a força."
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
      "Toque C, A, G, E, D em sequência, sem deixar o som parar entre eles.",
      "Faça a pestana na 1ª casa e toque corda por corda para achar a que falha.",
      "Compare Mi maior com Mi menor: observe o dedo que sai."
    ]
  },
  "exercises": [
    {
      "id": "1.5-a",
      "type": "quiz",
      "prompt": "Qual acorde o diagrama abaixo representa?",
      "options": [
        "Dó maior",
        "Lá menor",
        "Mi maior",
        "Ré menor"
      ],
      "answer": 1,
      "visual": {
        "type": "chords",
        "chords": [
          {
            "name": "?",
            "frets": "x02210",
            "fingers": "x02310"
          }
        ]
      },
      "explain": "Cordas: 6ª muda, 5ª solta (Lá), 4ª casa 2 (Mi), 3ª casa 2 (Lá), 2ª casa 1 (Dó), 1ª solta (Mi). Lá–Mi–Lá–Dó–Mi: é Lá menor, sem a terça maior (Dó♯)."
    },
    {
      "id": "1.5-b",
      "type": "quiz",
      "prompt": "No acorde de Fá maior com pestana na 1ª casa (forma de Mi), quantas cordas soam?",
      "options": [
        "Três",
        "Quatro",
        "Cinco",
        "Seis"
      ],
      "answer": 3,
      "explain": "A forma de Mi com pestana usa as seis cordas: o 1º dedo faz a pestana e os dedos 2, 3 e 4 desenham o acorde. Se a 6ª corda falhar, a fundamental grave desaparece."
    },
    {
      "id": "1.5-c",
      "type": "input",
      "prompt": "Qual acorde é formado pelas notas Dó, Mi e Sol?",
      "placeholder": "Ex.: Ré menor",
      "answer": "Dó maior",
      "accept": [
        "C",
        "do maior",
        "c maior",
        "dó"
      ],
      "explain": "Dó–Mi–Sol é a tríade maior de Dó: fundamental, terça maior e quinta justa. A cifra é C."
    },
    {
      "id": "1.5-d",
      "type": "fret",
      "prompt": "A forma de Mi maior com pestana toca Sol maior quando a pestana vai para a 3ª casa. Clique nessa casa na 6ª corda.",
      "targets": [
        {
          "string": 6,
          "fret": 3
        }
      ],
      "hint": "Mi + 3 semitons = Sol.",
      "explain": "A forma de Mi é móvel: pestana na casa 3 produz Sol maior, na casa 5 produz Lá maior, na casa 8 produz Dó maior. É o embrião do sistema CAGED."
    }
  ],
  "exam": [
    {
      "id": "1.5-e1",
      "type": "quiz",
      "prompt": "Quantas cordas soam no Dó maior aberto (x32010)?",
      "options": [
        "4",
        "5",
        "6",
        "3"
      ],
      "answer": 1,
      "explain": "A 6ª fica muda; as outras cinco soam."
    },
    {
      "id": "1.5-e2",
      "type": "quiz",
      "prompt": "Qual é a cifra de Lá menor?",
      "options": [
        "A",
        "Am",
        "Am7",
        "A7"
      ],
      "answer": 1,
      "explain": "A + m = Lá menor."
    },
    {
      "id": "1.5-e3",
      "type": "quiz",
      "prompt": "Quais notas formam a tríade de Dó maior?",
      "options": [
        "Dó, Ré, Mi",
        "Dó, Mi, Sol",
        "Dó, Fá, Sol",
        "Dó, Mi♭, Sol"
      ],
      "answer": 1,
      "explain": "Fundamental, terça maior e quinta justa."
    },
    {
      "id": "1.5-e4",
      "type": "quiz",
      "prompt": "O Fá maior com pestana usa a forma de qual acorde?",
      "options": [
        "Dó",
        "Lá",
        "Sol",
        "Mi"
      ],
      "answer": 3,
      "explain": "Forma de Mi com pestana na 1ª casa."
    },
    {
      "id": "1.5-e5",
      "type": "quiz",
      "prompt": "O Si maior com pestana usa a forma de:",
      "options": [
        "Mi",
        "Lá",
        "Dó",
        "Ré"
      ],
      "answer": 1,
      "explain": "Forma de Lá na 2ª casa."
    },
    {
      "id": "1.5-e6",
      "type": "quiz",
      "prompt": "No Ré menor (xx0231), quais cordas ficam mudas?",
      "options": [
        "1ª e 2ª",
        "5ª e 6ª",
        "3ª e 4ª",
        "Nenhuma"
      ],
      "answer": 1,
      "explain": "Os dois primeiros x são a 6ª e a 5ª."
    },
    {
      "id": "1.5-e7",
      "type": "quiz",
      "prompt": "Quantas cordas soam no Mi menor (022000)?",
      "options": [
        "4",
        "5",
        "6",
        "3"
      ],
      "answer": 2,
      "explain": "Todas as seis soam."
    },
    {
      "id": "1.5-e8",
      "type": "quiz",
      "prompt": "No Sol maior (320003), as notas da 6ª e da 1ª corda são:",
      "options": [
        "Diferentes",
        "As duas Sol",
        "As duas Si",
        "As duas Ré"
      ],
      "answer": 1,
      "explain": "Ambas são Sol."
    },
    {
      "id": "1.5-e9",
      "type": "quiz",
      "prompt": "Na pestana, a pressão deve vir:",
      "options": [
        "Do polegar apertando",
        "Do braço e antebraço, com o polegar como eixo",
        "Do pulso dobrado",
        "Dos dentes"
      ],
      "answer": 1,
      "explain": "Apertar com o polegar só cansa a mão."
    },
    {
      "id": "1.5-e10",
      "type": "quiz",
      "prompt": "O diagrama x32010 corresponde a:",
      "options": [
        "Lá maior",
        "Dó maior",
        "Sol maior",
        "Ré maior"
      ],
      "answer": 1,
      "explain": "Dó maior na posição aberta."
    }
  ]
};
