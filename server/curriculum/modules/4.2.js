// Módulo 4.2 — Chord melody (melodia harmonizada)
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "4.2",
  "part": 4,
  "title": "Chord melody (melodia harmonizada)",
  "tagline": "Melodia na ponta, harmonia no meio e baixo embaixo — ao mesmo tempo.",
  "minutes": 50,
  "image": "/images/m-4.2.jpg",
  "imageAlt": "Melodia na corda aguda harmonizada por um acorde logo abaixo",
  "goals": [
    "Priorizar a melodia quando ela conflita com a harmonia",
    "Harmonizar cada nota melódica com um voicing de 3 ou 4 cordas",
    "Construir uma frase com baixo em movimento"
  ],
  "sections": [
    {
      "h": "Três planos, uma mão",
      "p": [
        "Chord melody é a arte de tocar melodia, harmonia e baixo simultaneamente. A melodia fica nas cordas agudas (1ª e 2ª), o preenchimento harmônico nas cordas do meio, e o baixo — quando existe — na 5ª ou 6ª corda.",
        "A hierarquia é rígida: se for preciso omitir algo, omita a harmonia. A melodia é o que o ouvinte reconhece."
      ],
      "visual": {
        "type": "fretboard",
        "caption": "Melodia em Dó (1ª corda, casa 8) harmonizada com um Drop 2 de Fmaj7 abaixo.",
        "marks": [
          {
            "string": 1,
            "fret": 8,
            "label": "C"
          },
          {
            "string": 2,
            "fret": 8,
            "label": "G"
          },
          {
            "string": 3,
            "fret": 9,
            "label": "E"
          },
          {
            "string": 4,
            "fret": 10,
            "label": "A"
          }
        ]
      }
    },
    {
      "h": "Harmonizar a nota da melodia",
      "p": [
        "O processo começa pela nota melódica: escolha a corda mais aguda em que ela caiba e, abaixo dela, monte um acorde que contenha essa nota como uma de suas vozes. Um Dó sobre Fmaj7 pode ser a quinta; sobre Am7, a terça.",
        "Muitas vezes o acorde ganha uma nota que não estava na cifra. Isso é rearmonização — e é bem-vindo, desde que a melodia se mantenha intacta."
      ]
    },
    {
      "h": "Movimento de baixo",
      "p": [
        "Um baixo que caminha por graus conjuntos faz o arranjo soar como dois instrumentos. Use as inversões do módulo 2.6: C/E, G/B, Am, F/A. O baixo cria a sensação de linha melódica independente.",
        "Comece com um refrão conhecido, uma nota por tempo, e só depois acrescente o baixo. Tentar os três planos de uma vez é o caminho mais rápido para travar."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 1,
        "fret": 8,
        "label": "C"
      },
      {
        "string": 2,
        "fret": 8,
        "label": "G"
      },
      {
        "string": 3,
        "fret": 9,
        "label": "E"
      },
      {
        "string": 4,
        "fret": 10,
        "label": "A"
      }
    ],
    "practice": [
      "Toque a melodia de um refrão só com a 1ª corda.",
      "Harmonize cada nota com um acorde de três cordas abaixo dela.",
      "Acrescente um baixo caminhando por graus conjuntos."
    ]
  },
  "exercises": [
    {
      "id": "4.2-a",
      "type": "quiz",
      "prompt": "Em chord melody, o que se faz quando a harmonia e a melodia não cabem juntas na mão?",
      "options": [
        "Omitir a melodia",
        "Omitir a harmonia",
        "Tocar em outra tonalidade",
        "Tocar mais rápido"
      ],
      "answer": 1,
      "explain": "A melodia manda. Omitir uma nota do acorde (a quinta, a fundamental) mantém o arranjo reconhecível; cortar a melodia destrói o tema."
    },
    {
      "id": "4.2-b",
      "type": "fret",
      "prompt": "A melodia repousa em Mi na 1ª corda. Clique na casa que produz esse Mi.",
      "targets": [
        {
          "string": 1,
          "fret": 12
        }
      ],
      "hint": "A 1ª corda solta já é Mi; procure a oitava.",
      "explain": "Mi na 12ª casa da 1ª corda. Com a melodia ali, os dedos restantes ficam livres para montar o acorde nas cordas 2, 3 e 4."
    },
    {
      "id": "4.2-c",
      "type": "quiz",
      "prompt": "Qual é a forma mais direta de criar um baixo em movimento no chord melody?",
      "options": [
        "Tocar a fundamental em todas as notas",
        "Usar inversões que conectem os acordes por graus conjuntos",
        "Dobrar a melodia uma oitava abaixo",
        "Tocar acordes de cinco e seis cordas"
      ],
      "answer": 1,
      "explain": "Inversões (C/E, G/B, F/A) produzem uma linha de baixo que caminha por graus conjuntos, dando independência às vozes."
    },
    {
      "id": "4.2-d",
      "type": "quiz",
      "prompt": "Qual é a ordem de estudo recomendada para montar um arranjo solo?",
      "options": [
        "Baixo, harmonia e melodia ao mesmo tempo",
        "Melodia sozinha, depois harmonia, depois baixo, juntando aos poucos",
        "Só harmonia, porque a melodia é opcional",
        "Começar pelo improviso"
      ],
      "answer": 1,
      "explain": "Construir por camadas permite ouvir cada plano. Juntar tudo de uma vez esconde erros de condução de vozes."
    }
  ],
  "exam": [
    {
      "id": "4.2-e1",
      "type": "quiz",
      "prompt": "Em chord melody, a prioridade é:",
      "options": [
        "A harmonia",
        "A melodia",
        "O baixo",
        "O ritmo"
      ],
      "answer": 1,
      "explain": "A melodia é o que identifica o tema."
    },
    {
      "id": "4.2-e2",
      "type": "quiz",
      "prompt": "A melodia fica normalmente nas cordas:",
      "options": [
        "Graves",
        "Agudas (1ª e 2ª)",
        "4ª e 5ª",
        "Todas"
      ],
      "answer": 1,
      "explain": "As primas carregam a melodia."
    },
    {
      "id": "4.2-e3",
      "type": "quiz",
      "prompt": "O baixo, quando existe, fica nas cordas:",
      "options": [
        "1ª e 2ª",
        "5ª e 6ª",
        "3ª e 4ª",
        "Nenhuma"
      ],
      "answer": 1,
      "explain": "Bordões fazem o baixo."
    },
    {
      "id": "4.2-e4",
      "type": "quiz",
      "prompt": "Se harmonia e melodia não cabem juntas na mão:",
      "options": [
        "Omita a melodia",
        "Omita a harmonia",
        "Mude a tonalidade",
        "Toque mais rápido"
      ],
      "answer": 1,
      "explain": "A melodia nunca é sacrificada."
    },
    {
      "id": "4.2-e5",
      "type": "quiz",
      "prompt": "A ordem de estudo recomendada é:",
      "options": [
        "Tudo junto desde o início",
        "Melodia, harmonia, baixo — juntando aos poucos",
        "Só harmonia",
        "Só baixo"
      ],
      "answer": 1,
      "explain": "Camadas permitem ouvir cada plano."
    },
    {
      "id": "4.2-e6",
      "type": "quiz",
      "prompt": "Para criar um baixo em movimento, use:",
      "options": [
        "Inversões que conectem os acordes",
        "Sempre a fundamental",
        "Somente cordas soltas",
        "Acordes de cinco notas"
      ],
      "answer": 0,
      "explain": "C/E, G/B, F/A criam condução."
    },
    {
      "id": "4.2-e7",
      "type": "quiz",
      "prompt": "O Drop 2 é muito usado em chord melody porque:",
      "options": [
        "Deixa a melodia na 1ª corda e o acorde abaixo",
        "Tem o baixo mais grave",
        "Usa só três notas",
        "Dispensa a mão direita"
      ],
      "answer": 0,
      "explain": "A melodia fica no topo do voicing."
    },
    {
      "id": "4.2-e8",
      "type": "quiz",
      "prompt": "Sobre F7M, a nota Dó é:",
      "options": [
        "Fundamental",
        "Terça",
        "Quinta",
        "Sétima"
      ],
      "answer": 2,
      "explain": "Dó é a quinta de Fá."
    },
    {
      "id": "4.2-e9",
      "type": "quiz",
      "prompt": "Rearmonizar é trocar a harmonia mantendo:",
      "options": [
        "O ritmo",
        "A melodia",
        "O baixo",
        "A tonalidade"
      ],
      "answer": 1,
      "explain": "A melodia permanece intacta."
    },
    {
      "id": "4.2-e10",
      "type": "quiz",
      "prompt": "Os três planos do chord melody são:",
      "options": [
        "Melodia, harmonia e baixo",
        "Melodia, ritmo e timbre",
        "Baixo, percussão e melodia",
        "Acorde, escala e arpejo"
      ],
      "answer": 0,
      "explain": "Três camadas simultâneas."
    }
  ]
};
