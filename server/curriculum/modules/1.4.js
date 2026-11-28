// Módulo 1.4 — Técnica e digitação base
// Teoria, violão interativo, exercícios de fixação e a prova de 10 questões.

export default {
  "id": "1.4",
  "part": 1,
  "title": "Técnica e digitação base",
  "tagline": "A numeração dos dedos, a postura do polegar e a origem do trastejamento.",
  "minutes": 20,
  "image": "/images/m-1.4.jpg",
  "imageAlt": "Close da mão esquerda pressionando cordas com a ponta dos dedos",
  "goals": [
    "Usar a numeração 1–4 da mão esquerda e p–i–m–a da direita",
    "Apoiar o polegar atrás do braço sem apertar o braço com a mão",
    "Corrigir as três causas mais comuns de som sujo"
  ],
  "sections": [
    {
      "h": "Mão esquerda: 1, 2, 3, 4",
      "p": [
        "Na mão esquerda, os dedos são numerados a partir do indicador: 1 indicador, 2 médio, 3 anelar, 4 mínimo. O polegar não recebe número porque não pressiona cordas — ele apoia atrás do braço.",
        "Essa numeração é a mesma das partituras e dos diagramas. Quando um diagrama mostra um \"3\" dentro do ponto, ele está pedindo o dedo anelar, não a terça."
      ]
    },
    {
      "h": "Mão direita: p, i, m, a",
      "p": [
        "A mão direita usa as iniciais espanholas: p (pulgar, polegar), i (índice), m (médio) e a (anular). O mínimo raramente é usado no violão clássico — ele é reservado a acordes muito abertos.",
        "Na prática, o polegar cuida dos bordões (6ª, 5ª e 4ª cordas), enquanto i, m e a dividem as primas. Dedilhados escritos como \"p–i–m–a\" descrevem exatamente essa distribuição."
      ]
    },
    {
      "h": "Polegar atrás e som limpo",
      "p": [
        "O polegar fica atrás do braço, na altura entre a 1ª e a 2ª casa, apontando para cima. A força para pressionar vem do braço e do antebraço, não de esmagar o braço com a mão — apertar demais cansa e desafina a nota.",
        "O trastejamento (aquela vibração metálica) tem três causas clássicas: pressão fraca, dedo longe do traste e dedo encostando na corda vizinha. Pressionar logo atrás do traste, com a ponta do dedo e as articulações arredondadas, resolve a maior parte."
      ],
      "list": [
        "Dedo perto do traste, nunca no meio da casa",
        "Ponta do dedo, unha curta, articulação arredondada",
        "Pressão suficiente para o som sair limpo — nem mais, nem menos"
      ]
    }
  ],
  "guitar": {
    "focus": [
      {
        "string": 6,
        "fret": 3,
        "label": "3"
      },
      {
        "string": 5,
        "fret": 2,
        "label": "2"
      },
      {
        "string": 4,
        "fret": 0,
        "label": "0"
      },
      {
        "string": 3,
        "fret": 0,
        "label": "0"
      }
    ],
    "practice": [
      "Pressione cada casa com o dedo correspondente: casa 1 com dedo 1, casa 2 com dedo 2, e assim por diante.",
      "Toque um acorde e verifique, corda por corda, se alguma está abafada.",
      "Faça o polegar apoiar atrás do braço, entre a 1ª e a 2ª casa, e observe o pulso reto."
    ]
  },
  "exercises": [
    {
      "id": "1.4-a",
      "type": "input",
      "prompt": "Qual dedo da mão direita corresponde à letra \"a\"?",
      "placeholder": "Ex.: médio",
      "answer": "anular",
      "accept": [
        "dedo anular",
        "anelar"
      ],
      "explain": "a = anular. A sequência completa é p (polegar), i (indicador), m (médio), a (anular)."
    },
    {
      "id": "1.4-b",
      "type": "quiz",
      "prompt": "Onde o polegar da mão esquerda deve ficar apoiado?",
      "options": [
        "Enrolado sobre o braço, abafando a 6ª corda",
        "Atrás do braço, entre a 1ª e a 2ª casa, apontando para cima",
        "Apoiado na lateral do tampo",
        "Solto, sem tocar o braço"
      ],
      "answer": 1,
      "explain": "O polegar atrás do braço dá estabilidade e deixa os quatro dedos livres, com o pulso reto. Enrolá-lo sobre o braço é aceitável em casos específicos de abafamento, mas não como postura base."
    },
    {
      "id": "1.4-c",
      "type": "quiz",
      "prompt": "Uma nota sai com zumbido metálico. Qual é a causa mais provável?",
      "options": [
        "Excesso de força no dedo",
        "Pressão fraca ou dedo longe do traste",
        "Corda recém-trocada",
        "Capotraste mal colocado em outra casa"
      ],
      "answer": 1,
      "explain": "Se o dedo está no meio da casa, a corda vibra contra o traste seguinte. Encostar o dedo logo atrás do traste e pressionar com firmeza resolve o trastejamento."
    },
    {
      "id": "1.4-d",
      "type": "fret",
      "prompt": "Com o dedo 3, pressione a nota Sol na 6ª corda. Clique na casa correta.",
      "targets": [
        {
          "string": 6,
          "fret": 3
        }
      ],
      "hint": "Mi solto → Fá (1) → Fá♯ (2) → Sol (3).",
      "explain": "Sol na 3ª casa da 6ª corda. Com o dedo 3 ali, os dedos 1 e 2 ficam livres para Fá e Fá♯ na mesma corda — exatamente o desenho da escala maior."
    }
  ],
  "exam": [
    {
      "id": "1.4-e1",
      "type": "quiz",
      "prompt": "Na mão esquerda, o dedo 1 é o:",
      "options": [
        "Polegar",
        "Indicador",
        "Médio",
        "Mínimo"
      ],
      "answer": 1,
      "explain": "A numeração começa no indicador."
    },
    {
      "id": "1.4-e2",
      "type": "quiz",
      "prompt": "Na mão esquerda, o dedo 4 é o:",
      "options": [
        "Anelar",
        "Médio",
        "Mínimo",
        "Indicador"
      ],
      "answer": 2,
      "explain": "1 indicador, 2 médio, 3 anelar, 4 mínimo."
    },
    {
      "id": "1.4-e3",
      "type": "quiz",
      "prompt": "Na mão direita, a letra \"p\" representa:",
      "options": [
        "Pulso",
        "Polegar",
        "Palheta",
        "Ponta"
      ],
      "answer": 1,
      "explain": "p = pulgar (polegar)."
    },
    {
      "id": "1.4-e4",
      "type": "quiz",
      "prompt": "Na mão direita, a letra \"i\" representa:",
      "options": [
        "Indicador",
        "Índice do braço",
        "Inversão",
        "Intervalo"
      ],
      "answer": 0,
      "explain": "i = indicador."
    },
    {
      "id": "1.4-e5",
      "type": "quiz",
      "prompt": "Na mão direita, a letra \"m\" representa:",
      "options": [
        "Mínimo",
        "Médio",
        "Maior",
        "Mão"
      ],
      "answer": 1,
      "explain": "m = médio."
    },
    {
      "id": "1.4-e6",
      "type": "quiz",
      "prompt": "Na mão direita, a letra \"a\" representa:",
      "options": [
        "Anular",
        "Abertura",
        "Acento",
        "Agudo"
      ],
      "answer": 0,
      "explain": "a = anular."
    },
    {
      "id": "1.4-e7",
      "type": "quiz",
      "prompt": "O polegar da mão esquerda deve ficar:",
      "options": [
        "Sobre o braço",
        "Atrás do braço, apontando para cima",
        "Solto no ar",
        "Na lateral do tampo"
      ],
      "answer": 1,
      "explain": "Atrás do braço, funcionando como eixo."
    },
    {
      "id": "1.4-e8",
      "type": "quiz",
      "prompt": "Trastejamento costuma ser causado por:",
      "options": [
        "Pressão fraca ou dedo longe do traste",
        "Corda nova",
        "Capotraste",
        "Excesso de palheta para cima"
      ],
      "answer": 0,
      "explain": "Dedo no meio da casa vibra contra o traste seguinte."
    },
    {
      "id": "1.4-e9",
      "type": "quiz",
      "prompt": "Para o som sair limpo, o dedo deve ficar:",
      "options": [
        "No meio da casa",
        "Logo atrás do traste",
        "Sobre o traste",
        "Depois do traste"
      ],
      "answer": 1,
      "explain": "Perto do traste exige menos força."
    },
    {
      "id": "1.4-e10",
      "type": "quiz",
      "prompt": "A força para pressionar as cordas vem principalmente:",
      "options": [
        "Do polegar, apertando o braço",
        "Do braço e do antebraço, com o polegar apenas como apoio",
        "Do pulso dobrado",
        "Da palheta"
      ],
      "answer": 1,
      "explain": "O polegar é eixo; a força vem do conjunto braço/antebraço."
    }
  ]
};
