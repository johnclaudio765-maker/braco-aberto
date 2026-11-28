// Módulo 4.5 — Contraponto e independência de vozes
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "4.5",
  "part": 4,
  "title": "Contraponto e independência de vozes",
  "tagline": "Walking bass, baixo pedal e melodia que não se atrapalham.",
  "minutes": 55,
  "image": "/images/m-4.5.jpg",
  "imageAlt": "Três linhas independentes: baixo, harmonia e melodia no violão",
  "goals": [
    "Separar polegar, dedos do meio e melodia em três planos",
    "Construir uma linha de walking bass de quatro tempos",
    "Manter o baixo pedal enquanto a harmonia se move"
  ],
  "sections": [
    {
      "h": "Três planos independentes",
      "p": [
        "No fingerstyle, o polegar cuida do baixo, i, m e a preenchem a harmonia, e a melodia vive nas cordas agudas. A independência não vem de força, mas de repetição lenta: cada plano precisa estar automatizado antes de se juntar aos outros.",
        "Estude cada voz separada, depois em pares (baixo + melodia, baixo + harmonia) e só então as três juntas. É o mesmo método do contraponto escrito a quatro vozes."
      ],
      "visual": {
        "type": "tab",
        "caption": "Baixo caminhando em semínimas enquanto a melodia repousa no Mi agudo.",
        "rows": [
          {
            "label": "e",
            "text": "---0-------0-------0-------0---"
          },
          {
            "label": "B",
            "text": "-------------------------------"
          },
          {
            "label": "G",
            "text": "-------0-------0-------0-------"
          },
          {
            "label": "D",
            "text": "-------------------------------"
          },
          {
            "label": "A",
            "text": "-3-------2-------0-------2-----"
          },
          {
            "label": "E",
            "text": "-------------------------------"
          }
        ]
      }
    },
    {
      "h": "Walking bass",
      "p": [
        "A linha de walking bass tem uma nota por tempo e precisa conectar a fundamental do acorde atual à do próximo. Os caminhos clássicos: aproximação cromática, escala, quinta e nota de passagem.",
        "Em um compasso de C7 indo para F7: Dó, Mi, Sol, Si♭ — arpejo — ou Dó, Ré, Mi♭, Mi para chegar cromaticamente ao Fá."
      ]
    },
    {
      "h": "Baixo pedal",
      "p": [
        "No baixo pedal, a mesma nota grave se repete enquanto a harmonia muda por cima. Cria sensação de suspensão e é muito usado em introduções e pontes.",
        "Um pedal em Mi (6ª corda solta) sob acordes de Am, F, C e G funciona porque Mi pertence a todos eles. Escolher o pedal pela compatibilidade harmônica é metade do trabalho."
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
        "fret": 2,
        "label": "B"
      },
      {
        "string": 3,
        "fret": 0,
        "label": "G"
      },
      {
        "string": 1,
        "fret": 0,
        "label": "E"
      }
    ],
    "practice": [
      "Toque só o walking bass em semínimas por dois minutos.",
      "Junte o baixo com uma nota de melodia na 1ª corda.",
      "Faça um baixo pedal em Mi sob Am, F, C e G."
    ]
  },
  "exercises": [
    {
      "id": "4.5-a",
      "type": "quiz",
      "prompt": "Qual é a função do polegar em um arranjo fingerstyle?",
      "options": [
        "Tocar a melodia",
        "Conduzir o baixo",
        "Abafar as primas",
        "Fazer vibrato"
      ],
      "answer": 1,
      "explain": "O polegar sustenta o baixo — pedal, walking ou fundamental alternada. Os outros dedos se ocupam da harmonia e da melodia."
    },
    {
      "id": "4.5-b",
      "type": "quiz",
      "prompt": "Um walking bass em C7 que vai para F7 pode usar quais notas?",
      "options": [
        "Dó, Mi, Sol, Si♭",
        "Dó, Dó, Dó, Dó",
        "Sol, Sol, Sol, Sol",
        "Fá, Lá, Dó, Mi"
      ],
      "answer": 0,
      "explain": "Dó–Mi–Sol–Si♭ é o arpejo de C7 em quatro tempos, com o Si♭ aproximando o Lá ou o Fá seguinte por semitom ou tom."
    },
    {
      "id": "4.5-c",
      "type": "fret",
      "prompt": "Clique na nota que serve de baixo pedal para Am, F, C e G: o Mi na 6ª corda.",
      "targets": [
        {
          "string": 6,
          "fret": 0
        },
        {
          "string": 6,
          "fret": 12
        }
      ],
      "hint": "A 6ª corda solta já é Mi.",
      "explain": "Mi grave (corda solta ou casa 12) pertence a Am, F, C e G — por isso funciona como pedal sob esses quatro acordes."
    },
    {
      "id": "4.5-d",
      "type": "input",
      "prompt": "Como se chama o recurso em que a mesma nota grave se repete enquanto a harmonia muda por cima?",
      "placeholder": "Ex.: walking bass",
      "answer": "baixo pedal",
      "accept": [
        "pedal",
        "bordão pedal",
        "nota pedal"
      ],
      "explain": "Baixo pedal (ou nota pedal). Cria suspensão e é comum em introduções, pontes e finais."
    }
  ],
  "exam": [
    {
      "id": "4.5-e1",
      "type": "quiz",
      "prompt": "No fingerstyle, o polegar conduz:",
      "options": [
        "A melodia",
        "O baixo",
        "A harmonia",
        "O ritmo"
      ],
      "answer": 1,
      "explain": "O polegar faz o papel de baixista."
    },
    {
      "id": "4.5-e2",
      "type": "quiz",
      "prompt": "Um walking bass tem:",
      "options": [
        "Uma nota por tempo",
        "Duas notas por compasso",
        "Só fundamentais",
        "Acordes inteiros"
      ],
      "answer": 0,
      "explain": "Uma nota por tempo, conectando acordes."
    },
    {
      "id": "4.5-e3",
      "type": "quiz",
      "prompt": "Baixo pedal é:",
      "options": [
        "Uma nota grave repetida enquanto a harmonia muda",
        "Um baixo que caminha",
        "Um acorde invertido",
        "Um harmônico"
      ],
      "answer": 0,
      "explain": "Nota fixa sob harmonia móvel."
    },
    {
      "id": "4.5-e4",
      "type": "quiz",
      "prompt": "Para ganhar independência, o método é:",
      "options": [
        "Tocar tudo junto desde o início",
        "Estudar cada voz separada e depois em pares",
        "Tocar rápido",
        "Usar palheta"
      ],
      "answer": 1,
      "explain": "Camadas construídas devagar."
    },
    {
      "id": "4.5-e5",
      "type": "quiz",
      "prompt": "Um walking bass em C7 pode ser:",
      "options": [
        "Dó, Mi, Sol, Si♭",
        "Dó, Dó, Dó, Dó",
        "Sol, Sol, Sol, Sol",
        "Fá, Lá, Dó, Mi"
      ],
      "answer": 0,
      "explain": "Arpejo do acorde em quatro tempos."
    },
    {
      "id": "4.5-e6",
      "type": "quiz",
      "prompt": "Um pedal em Mi é consonante sobre:",
      "options": [
        "Am, C e Em",
        "Somente Am",
        "Somente acordes menores",
        "Apenas acordes diminutos"
      ],
      "answer": 0,
      "explain": "Mi é a quinta de Lá menor, a terça de Dó maior e a tônica de Mi menor."
    },
    {
      "id": "4.5-e7",
      "type": "quiz",
      "prompt": "A independência das vozes vem de:",
      "options": [
        "Repetição lenta e consciente",
        "Força nos dedos",
        "Cordas novas",
        "Capotraste"
      ],
      "answer": 0,
      "explain": "Automatizar cada plano antes de juntar."
    },
    {
      "id": "4.5-e8",
      "type": "quiz",
      "prompt": "Os três planos do fingerstyle são:",
      "options": [
        "Baixo, harmonia e melodia",
        "Ritmo, timbre e volume",
        "Acorde, escala e arpejo",
        "Pulso, contratempo e síncope"
      ],
      "answer": 0,
      "explain": "Três camadas independentes."
    },
    {
      "id": "4.5-e9",
      "type": "quiz",
      "prompt": "Aproximação cromática serve para:",
      "options": [
        "Ligar dois acordes com movimento de semitom",
        "Aumentar o volume",
        "Abafar as cordas",
        "Afinar"
      ],
      "answer": 0,
      "explain": "Conduz a linha até a nota seguinte."
    },
    {
      "id": "4.5-e10",
      "type": "quiz",
      "prompt": "Ao juntar as vozes, o mais importante é:",
      "options": [
        "Manter o pulso constante",
        "Tocar forte",
        "Usar pestana",
        "Evitar cordas soltas"
      ],
      "answer": 0,
      "explain": "O tempo sustenta a independência."
    }
  ]
};
