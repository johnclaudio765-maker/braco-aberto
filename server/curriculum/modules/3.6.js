// Módulo 3.6 — Leitura de partitura no violão
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "3.6",
  "part": 3,
  "title": "Leitura de partitura no violão",
  "tagline": "Clave de Sol oitavada, indicações de corda e dedilhado.",
  "minutes": 45,
  "image": "/images/m-3.6.jpg",
  "imageAlt": "Partitura clássica aberta sobre uma estante com um violão ao fundo",
  "goals": [
    "Ler a clave de Sol sabendo que o violão soa uma oitava abaixo",
    "Interpretar cordas circuladas e números de dedo",
    "Estudar uma peça curta do repertório clássico"
  ],
  "sections": [
    {
      "h": "A clave de Sol oitavada",
      "p": [
        "O violão lê em clave de Sol, mas soa uma oitava abaixo do escrito. Um Dó escrito na terceira linha é o Dó da 2ª corda, casa 1 — não o Dó central do piano.",
        "Isso permite usar a mesma clave de violino sem criar uma clave nova; a oitava fica implícita no instrumento."
      ],
      "visual": {
        "type": "tab",
        "caption": "Primeira frase de um estudo em Dó maior: melodia e baixo alternados.",
        "rows": [
          {
            "label": "e",
            "text": "------0-------0-------3---0---"
          },
          {
            "label": "B",
            "text": "---1------1-------------------"
          },
          {
            "label": "G",
            "text": "------------------------------"
          },
          {
            "label": "D",
            "text": "------------------------------"
          },
          {
            "label": "A",
            "text": "------------------------------"
          },
          {
            "label": "E",
            "text": "-3-------3--------------------"
          }
        ]
      }
    },
    {
      "h": "Cordas circuladas e dedilhado",
      "p": [
        "Nas edições clássicas, o número dentro de um círculo indica a corda (① é a 1ª corda). Sem círculo, o número é o dedo da mão esquerda (1 a 4).",
        "A mão direita é indicada por p, i, m, a — as mesmas letras do módulo 1.4. Ler as três camadas (nota, corda, dedo) ao mesmo tempo é o que torna a leitura fluente."
      ]
    },
    {
      "h": "Do exercício à peça",
      "p": [
        "Comece com peças de duas vozes, como os estudos de Sor e Giuliani: uma melodia nas primas e um baixo nos bordões. Toque devagar, com metrônomo, e mantenha as notas longas soando até o fim do valor.",
        "Depois experimente uma peça de Tarrega ou um prelúdio de Villa-Lobos. O objetivo não é velocidade: é fazer a polifonia ser ouvida."
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 1,
        "fret": 0,
        "label": "E"
      },
      {
        "string": 2,
        "fret": 1,
        "label": "C"
      },
      {
        "string": 2,
        "fret": 3,
        "label": "D"
      },
      {
        "string": 6,
        "fret": 3,
        "label": "G"
      }
    ],
    "practice": [
      "Leia em voz alta o nome das notas de uma peça antes de tocar.",
      "Toque um estudo de duas vozes mantendo o baixo soando até o fim do valor.",
      "Marque na partitura as cordas circuladas e os dedos indicados."
    ]
  },
  "exercises": [
    {
      "id": "3.6-a",
      "type": "quiz",
      "prompt": "Como o violão soa em relação à partitura escrita em clave de Sol?",
      "options": [
        "Uma oitava acima",
        "Na mesma altura",
        "Uma oitava abaixo",
        "Duas oitavas abaixo"
      ],
      "answer": 2,
      "explain": "O violão é um instrumento transpositor de oitava: escreve-se na clave de Sol, mas soa uma oitava abaixo do escrito."
    },
    {
      "id": "3.6-b",
      "type": "quiz",
      "prompt": "Em uma edição clássica, o que significa um número dentro de um círculo?",
      "options": [
        "O dedo da mão esquerda",
        "A corda a ser usada",
        "O tempo do compasso",
        "A casa do braço"
      ],
      "answer": 1,
      "explain": "Círculo = corda; número simples = dedo da mão esquerda. Confundir os dois é o erro mais comum de quem começa a ler partitura no violão."
    },
    {
      "id": "3.6-c",
      "type": "fret",
      "prompt": "Na tablatura acima, a melodia começa com a 1ª corda solta. Clique nessa posição.",
      "targets": [
        {
          "string": 1,
          "fret": 0
        },
        {
          "string": 1,
          "fret": 12
        }
      ],
      "hint": "A linha de cima é a 1ª corda; número 0 é corda solta.",
      "explain": "A 1ª corda solta é Mi agudo. Na tablatura ela é a linha superior, e o 0 indica que nenhuma casa é pressionada."
    },
    {
      "id": "3.6-d",
      "type": "input",
      "prompt": "Qual letra indica o polegar da mão direita na notação de dedilhado?",
      "placeholder": "Ex.: i",
      "answer": "p",
      "accept": [
        "pulgar",
        "polegar"
      ],
      "explain": "p vem de pulgar (polegar). i = indicador, m = médio, a = anular."
    }
  ],
  "exam": [
    {
      "id": "3.6-e1",
      "type": "quiz",
      "prompt": "O violão, escrito em clave de Sol, soa:",
      "options": [
        "Uma oitava acima",
        "Na mesma altura",
        "Uma oitava abaixo",
        "Duas oitavas abaixo"
      ],
      "answer": 2,
      "explain": "Instrumento transpositor de oitava."
    },
    {
      "id": "3.6-e2",
      "type": "quiz",
      "prompt": "Qual clave o violão usa para ler?",
      "options": [
        "Fá",
        "Dó",
        "Sol",
        "Neutra"
      ],
      "answer": 2,
      "explain": "Clave de Sol, com leitura uma oitava abaixo."
    },
    {
      "id": "3.6-e3",
      "type": "quiz",
      "prompt": "Um número dentro de um círculo indica:",
      "options": [
        "O dedo",
        "A corda",
        "O tempo",
        "A casa"
      ],
      "answer": 1,
      "explain": "Círculo = corda."
    },
    {
      "id": "3.6-e4",
      "type": "quiz",
      "prompt": "Um número sem círculo indica:",
      "options": [
        "A corda",
        "O dedo da mão esquerda",
        "O compasso",
        "A casa"
      ],
      "answer": 1,
      "explain": "Número simples = dedo."
    },
    {
      "id": "3.6-e5",
      "type": "quiz",
      "prompt": "A letra \"p\" na partitura indica:",
      "options": [
        "Piano",
        "Polegar",
        "Pausa",
        "Ponto"
      ],
      "answer": 1,
      "explain": "p = polegar da mão direita."
    },
    {
      "id": "3.6-e6",
      "type": "quiz",
      "prompt": "Peças de duas vozes no violão combinam:",
      "options": [
        "Melodia e baixo",
        "Só acordes",
        "Só escalas",
        "Duas melodias iguais"
      ],
      "answer": 0,
      "explain": "Melodia nas primas e baixo nos bordões."
    },
    {
      "id": "3.6-e7",
      "type": "quiz",
      "prompt": "Dois compositores clássicos com estudos para violão:",
      "options": [
        "Sor e Giuliani",
        "Chopin e Liszt",
        "Bach e Mozart",
        "Debussy e Ravel"
      ],
      "answer": 0,
      "explain": "Estudos fundamentais do repertório."
    },
    {
      "id": "3.6-e8",
      "type": "quiz",
      "prompt": "Villa-Lobos é conhecido por seus:",
      "options": [
        "Prelúdios e estudos para violão",
        "Concertos para piano",
        "Quartetos de cordas",
        "Óperas"
      ],
      "answer": 0,
      "explain": "Obra central do repertório violonístico."
    },
    {
      "id": "3.6-e9",
      "type": "quiz",
      "prompt": "A clave de Sol oitavada permite:",
      "options": [
        "Evitar uma clave nova",
        "Tocar mais grave",
        "Ler sem partitura",
        "Dispensar o ritmo"
      ],
      "answer": 0,
      "explain": "A oitava fica implícita no instrumento."
    },
    {
      "id": "3.6-e10",
      "type": "quiz",
      "prompt": "Ao estudar polifonia, a prioridade é:",
      "options": [
        "Velocidade",
        "Fazer cada voz ser ouvida",
        "Tocar mais forte",
        "Usar pestana"
      ],
      "answer": 1,
      "explain": "As notas longas devem soar até o fim do valor."
    }
  ]
};
