// Módulo 1.6 — Rítmica de mão direita
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "1.6",
  "part": 1,
  "title": "Rítmica de mão direita",
  "tagline": "Pulso pendular, acentuação e as primeiras levadas em 4/4 e 3/4.",
  "minutes": 30,
  "image": "/images/m-1.6.jpg",
  "imageAlt": "Mão direita em movimento pendular sobre as cordas do violão",
  "goals": [
    "Manter o pulso pendular constante, mesmo sem tocar",
    "Diferenciar compasso 4/4 de 3/4 e acentuar o tempo forte",
    "Abafar cordas e construir arpejos simples com p–i–m–a"
  ],
  "sections": [
    {
      "h": "O pulso pendular",
      "p": [
        "A mão direita não para: ela desce e sobe continuamente, como um pêndulo, marcando a subdivisão mesmo quando você não toca a corda. Esse movimento constante é o que permite tocar síncopes e contratempos sem se perder.",
        "Para praticar, conte em voz alta \"1 e 2 e 3 e 4 e\" e movimente a mão em cada sílaba, tocando apenas nos números. Quando o movimento estiver automático, comece a tocar também nos \"e\"."
      ]
    },
    {
      "h": "Compassos 4/4 e 3/4",
      "p": [
        "O número de cima da fração diz quantos tempos há no compasso; o de baixo, qual figura vale um tempo. Em 4/4 são quatro tempos (o mais comum no pop e no rock); em 3/4 são três, base da valsa e do xote.",
        "Cada compasso tem um tempo forte: o 1 em ambos os casos. Em 4/4, o 3 é meio-forte; em 3/4, o 1 é o único acento natural."
      ],
      "visual": {
        "type": "tab",
        "caption": "Batida básica em 4/4: ↓ ↓↑ ↑↓, contando 1 e 2 e 3 e 4 e.",
        "rows": [
          {
            "label": "tempo",
            "text": "1   e   2   e   3   e   4   e"
          },
          {
            "label": "batida",
            "text": "↓   -   ↓   ↑   ↑   ↓   -   -"
          }
        ]
      }
    },
    {
      "h": "Abafamento e arpejos",
      "p": [
        "Abafar é tão importante quanto tocar: encostar a lateral da mão nas cordas entre as batidas cria a pausa percussiva que dá groove. Dedilhados, por outro lado, distribuem as notas do acorde no tempo — o arpejo p–i–m–a sobre Dó maior é o primeiro exercício de independência."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 6,
        "fret": 0,
        "label": "p"
      },
      {
        "string": 4,
        "fret": 2,
        "label": "i"
      },
      {
        "string": 3,
        "fret": 0,
        "label": "m"
      },
      {
        "string": 2,
        "fret": 1,
        "label": "a"
      }
    ],
    "practice": [
      "Marque o pulso pendular sem tocar por dois minutos, contando em voz alta.",
      "Toque a batida ↓ ↓↑ ↑↓ em um único acorde, com metrônomo em 70 bpm.",
      "Faça o arpejo p–i–m–a em Dó maior bem devagar, sem parar o movimento da mão."
    ]
  },
  "exercises": [
    {
      "id": "1.6-a",
      "type": "quiz",
      "prompt": "Em um compasso 4/4, o que cada número da fração indica?",
      "options": [
        "Quatro acordes, quatro batidas",
        "Quatro tempos por compasso, semínima valendo um tempo",
        "Quatro compassos por frase",
        "Quatro cordas devem soar"
      ],
      "answer": 1,
      "explain": "O numerador (4) é a quantidade de tempos; o denominador (4) indica que a semínima vale um tempo. Logo, quatro semínimas por compasso."
    },
    {
      "id": "1.6-b",
      "type": "quiz",
      "prompt": "Para que serve o movimento pendular da mão direita?",
      "options": [
        "Aumentar o volume do ataque",
        "Manter a subdivisão constante e facilitar síncopes",
        "Abafar as cordas graves",
        "Corrigir a afinação"
      ],
      "answer": 1,
      "explain": "Com a mão em movimento contínuo, você sempre sabe onde está a subdivisão — mesmo nas notas que não toca. É o que permite entrar em contratempos sem perder o tempo."
    },
    {
      "id": "1.6-c",
      "type": "input",
      "prompt": "Quantos tempos tem um compasso 3/4?",
      "placeholder": "Ex.: 5",
      "answer": "3",
      "accept": [
        "tres",
        "três tempos",
        "3 tempos"
      ],
      "explain": "Três tempos. Por isso a valsa conta \"um, dois, três\" com o acento sempre no um."
    },
    {
      "id": "1.6-d",
      "type": "quiz",
      "prompt": "O dedilhado indicado por p–i–m–a usa, nesta ordem:",
      "options": [
        "Polegar, indicador, médio, anular",
        "Polegar, médio, indicador, anular",
        "Indicador, médio, anular, polegar",
        "Polegar, anular, médio, indicador"
      ],
      "answer": 0,
      "explain": "p = polegar, i = indicador, m = médio, a = anular. Em um arpejo de Dó maior, é comum o polegar tocar a 5ª corda enquanto i, m e a sobem pelas primas."
    }
  ],
  "exam": [
    {
      "id": "1.6-e1",
      "type": "quiz",
      "prompt": "Um compasso 4/4 tem quantos tempos?",
      "options": [
        "2",
        "3",
        "4",
        "6"
      ],
      "answer": 2,
      "explain": "Quatro tempos, semínima valendo um."
    },
    {
      "id": "1.6-e2",
      "type": "quiz",
      "prompt": "Um compasso 3/4 tem quantos tempos?",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 1,
      "explain": "Três tempos, base da valsa e do xote."
    },
    {
      "id": "1.6-e3",
      "type": "quiz",
      "prompt": "Em 4/4, o denominador 4 indica que:",
      "options": [
        "Há quatro acordes",
        "A semínima vale um tempo",
        "A mínima vale um tempo",
        "São quatro compassos"
      ],
      "answer": 1,
      "explain": "O denominador define a figura que vale um tempo."
    },
    {
      "id": "1.6-e4",
      "type": "quiz",
      "prompt": "O movimento pendular da mão direita serve para:",
      "options": [
        "Aumentar o volume",
        "Manter a subdivisão constante",
        "Abafar os bordões",
        "Afinar"
      ],
      "answer": 1,
      "explain": "A mão nunca para: ela marca a subdivisão."
    },
    {
      "id": "1.6-e5",
      "type": "quiz",
      "prompt": "O acento natural do compasso 4/4 cai no tempo:",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 0,
      "explain": "O tempo 1 é o forte."
    },
    {
      "id": "1.6-e6",
      "type": "quiz",
      "prompt": "A seta ↓ indica:",
      "options": [
        "Palhetada para cima",
        "Palhetada para baixo",
        "Abafamento",
        "Pausa"
      ],
      "answer": 1,
      "explain": "↓ = para baixo."
    },
    {
      "id": "1.6-e7",
      "type": "quiz",
      "prompt": "O \"x\" sobre a seta pede:",
      "options": [
        "Ataque forte",
        "Abafamento percussivo",
        "Tocar só o baixo",
        "Palhetada alternada"
      ],
      "answer": 1,
      "explain": "Encosta as cordas e ataca sem nota definida."
    },
    {
      "id": "1.6-e8",
      "type": "quiz",
      "prompt": "A ordem p–i–m–a corresponde a:",
      "options": [
        "Polegar, indicador, médio, anular",
        "Polegar, médio, indicador, anular",
        "Indicador, médio, anular, polegar",
        "Polegar, anular, médio, indicador"
      ],
      "answer": 0,
      "explain": "A sequência espanhola padrão."
    },
    {
      "id": "1.6-e9",
      "type": "quiz",
      "prompt": "Contratempo é o ataque:",
      "options": [
        "No tempo forte",
        "Entre dois tempos",
        "Depois do compasso",
        "Fora do andamento"
      ],
      "answer": 1,
      "explain": "O som cai no intervalo entre os tempos."
    },
    {
      "id": "1.6-e10",
      "type": "quiz",
      "prompt": "Arpejo é:",
      "options": [
        "Um acorde com sétima",
        "As notas do acorde tocadas em sequência",
        "Uma batida com abafamento",
        "Um intervalo de quinta"
      ],
      "answer": 1,
      "explain": "As notas soam uma após a outra."
    }
  ]
};
