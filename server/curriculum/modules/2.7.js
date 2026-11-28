// Módulo 2.7 — Levadas brasileiras e pop no violão
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "2.7",
  "part": 2,
  "title": "Levadas brasileiras e pop no violão",
  "tagline": "Síncope, contratempo e o polegar independente em seis ritmos fundamentais.",
  "minutes": 45,
  "image": "/images/m-2.7.jpg",
  "imageAlt": "Violão e percussão brasileira lado a lado, com ondas rítmicas",
  "goals": [
    "Diferenciar síncope de contratempo",
    "Aplicar o padrão de bossa nova com polegar constante",
    "Reconhecer baião, xote, guarânia e a levada pop/rock"
  ],
  "sections": [
    {
      "h": "Síncope e contratempo",
      "p": [
        "No contratempo, o ataque cai no intervalo entre dois tempos e o tempo forte fica vazio: \"um (e) dois\". Na síncope, a nota nasce no tempo fraco e se prolonga sobre o forte — é a antecipação que dá ao samba e ao baião seu balanço característico.",
        "A diferença parece sutil, mas muda tudo: no contratempo o pulso continua audível; na síncope o pulso é deslocado."
      ],
      "visual": {
        "type": "tab",
        "caption": "Bossa nova: polegar em negrito nos tempos, acordes nos contratempos.",
        "rows": [
          {
            "label": "contagem",
            "text": "1   e   2   e   3   e   4   e"
          },
          {
            "label": "polegar",
            "text": "p   -   p   -   p   -   p   -"
          },
          {
            "label": "acorde",
            "text": "-   A   -   A   -   A   -   A"
          }
        ]
      }
    },
    {
      "h": "Bossa nova e samba",
      "p": [
        "A bossa mantém o polegar marcando o pulso nos bordões enquanto os dedos tocam o acorde nos contratempos — dois planos rítmicos independentes. O samba usa a mesma independência com acentuação mais percussiva e abafamentos.",
        "Estude primeiro só o polegar, depois só o acorde, e só então junte. Juntar antes de cada um estar firme é a receita para o ritmo cambalear."
      ]
    },
    {
      "h": "Baião, xote e guarânia",
      "p": [
        "O baião tem padrão de baixo característico: fundamental no tempo 1, quinta no tempo 2, com acordes sincopados por cima. O xote é um 2/4 com baixo alternado e acordes no contratempo. A guarânia é ternária, com baixo em 1 e acordes nos tempos 2 e 3.",
        "Já a levada pop/rock se apoia em batidas constantes com pestana e abafamento — a mesma mão pendular do módulo 1.6, agora com mais acentuação."
      ],
      "list": [
        "Bossa nova: 4/4, polegar no pulso, acorde no contratempo",
        "Baião: baixo fundamental–quinta, acorde sincopado",
        "Xote: 2/4, baixo alternado, resposta no contratempo",
        "Guarânia: 3/4, baixo no 1, acordes nos tempos 2 e 3"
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
        "string": 2,
        "fret": 1,
        "label": "C"
      }
    ],
    "practice": [
      "Estude só o polegar da bossa por dois minutos antes de juntar o acorde.",
      "Toque a levada de baião em um acorde só, marcando fundamental e quinta.",
      "Grave o pulso com o pé e toque a síncope por cima."
    ]
  },
  "exercises": [
    {
      "id": "2.7-a",
      "type": "quiz",
      "prompt": "O que caracteriza a síncope?",
      "options": [
        "Ataque no tempo forte com pausa no fraco",
        "Nota que nasce no tempo fraco e se prolonga sobre o forte",
        "Duas notas tocadas juntas",
        "Andamento acelerado"
      ],
      "answer": 1,
      "explain": "Na síncope, o som atravessa a divisão do compasso e desloca o acento natural. É o que dá o balanço do samba e do baião."
    },
    {
      "id": "2.7-b",
      "type": "quiz",
      "prompt": "Na levada de bossa nova, o que o polegar faz?",
      "options": [
        "Toca o acorde inteiro",
        "Marca o pulso nos bordões enquanto os dedos tocam o acorde",
        "Fica apoiado no tampo",
        "Abafa as primas"
      ],
      "answer": 1,
      "explain": "O polegar funciona como um baixista: marca o pulso (ou o padrão de baixo) nos bordões, enquanto i, m e a tocam o acorde nos contratempos."
    },
    {
      "id": "2.7-c",
      "type": "input",
      "prompt": "Qual levada brasileira em 3/4 tem baixo no tempo 1 e acordes nos tempos 2 e 3?",
      "placeholder": "Ex.: baião",
      "answer": "guarânia",
      "accept": [
        "guarania",
        "guarânia"
      ],
      "explain": "Guarânia. O desenho ternário com baixo no 1 e acordes nos tempos 2 e 3 é sua assinatura."
    },
    {
      "id": "2.7-d",
      "type": "quiz",
      "prompt": "Qual é o padrão de baixo típico do baião?",
      "options": [
        "Fundamental no tempo 1 e quinta no tempo 2",
        "Somente fundamental em todos os tempos",
        "Terça e sétima alternadas",
        "Baixo pedal na 6ª corda solta"
      ],
      "answer": 0,
      "explain": "O baião alterna fundamental e quinta nos bordões, com acordes sincopados por cima. É um padrão de dois tempos que se repete."
    }
  ],
  "exam": [
    {
      "id": "2.7-e1",
      "type": "quiz",
      "prompt": "Na síncope, a nota:",
      "options": [
        "Cai no tempo forte",
        "Nasce no tempo fraco e se prolonga sobre o forte",
        "Cai sempre no contratempo",
        "Não existe em 4/4"
      ],
      "answer": 1,
      "explain": "A síncope desloca o acento natural."
    },
    {
      "id": "2.7-e2",
      "type": "quiz",
      "prompt": "Contratempo é o ataque:",
      "options": [
        "No tempo 1",
        "Entre dois tempos",
        "No fim do compasso",
        "Fora do andamento"
      ],
      "answer": 1,
      "explain": "O tempo forte fica vazio."
    },
    {
      "id": "2.7-e3",
      "type": "quiz",
      "prompt": "Na bossa nova, o polegar:",
      "options": [
        "Toca o acorde inteiro",
        "Marca o pulso nos bordões",
        "Fica parado",
        "Abafa as primas"
      ],
      "answer": 1,
      "explain": "Ele funciona como um baixista."
    },
    {
      "id": "2.7-e4",
      "type": "quiz",
      "prompt": "O padrão de baixo do baião é:",
      "options": [
        "Fundamental e quinta",
        "Terça e sétima",
        "Somente fundamental",
        "Baixo pedal"
      ],
      "answer": 0,
      "explain": "Fundamental no 1, quinta no 2."
    },
    {
      "id": "2.7-e5",
      "type": "quiz",
      "prompt": "A guarânia é uma levada em:",
      "options": [
        "2/4",
        "3/4",
        "4/4",
        "6/8"
      ],
      "answer": 1,
      "explain": "Ternária, baixo no tempo 1."
    },
    {
      "id": "2.7-e6",
      "type": "quiz",
      "prompt": "O xote é uma levada em:",
      "options": [
        "2/4",
        "3/4",
        "4/4",
        "6/8"
      ],
      "answer": 0,
      "explain": "Binária, com baixo alternado."
    },
    {
      "id": "2.7-e7",
      "type": "quiz",
      "prompt": "Para juntar polegar e acorde com independência:",
      "options": [
        "Estude os dois juntos desde o início",
        "Estude cada plano separado e depois junte",
        "Toque mais rápido",
        "Use palheta"
      ],
      "answer": 1,
      "explain": "Independência se constrói por camadas."
    },
    {
      "id": "2.7-e8",
      "type": "quiz",
      "prompt": "O samba se diferencia da bossa por:",
      "options": [
        "Andamento mais lento",
        "Acentuação percussiva e abafamentos",
        "Não ter síncope",
        "Usar só acordes menores"
      ],
      "answer": 1,
      "explain": "Mais percussão e abafamento."
    },
    {
      "id": "2.7-e9",
      "type": "quiz",
      "prompt": "A levada pop/rock se apoia em:",
      "options": [
        "Batidas constantes com pestana e abafamento",
        "Somente arpejos",
        "Bossa nova",
        "Guarânia"
      ],
      "answer": 0,
      "explain": "Mão pendular constante com acentuação."
    },
    {
      "id": "2.7-e10",
      "type": "quiz",
      "prompt": "Quantos tempos tem um compasso 2/4?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 1,
      "explain": "Dois tempos."
    }
  ]
};
