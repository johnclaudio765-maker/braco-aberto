# Braço Aberto — teoria musical aplicada ao violão

Site de estudo com 26 módulos, um violão interativo que toca de verdade, exercícios de
fixação, uma prova de 10 questões por módulo e liberação em cadeia (só abre o próximo
módulo quem for aprovado no anterior). Tem cadastro com banco de dados e login.

Este arquivo explica **o que existe**, **onde mexer** e **como consertar** cada parte.

---

## 1. Como rodar

```bash
npm install      # só na primeira vez
npm start        # http://127.0.0.1:4173
npm run dev      # o mesmo, reiniciando sozinho quando o servidor muda
```

- Precisa de **Node 22.5 ou mais novo** (o banco usa `node:sqlite`, que já vem no Node).
- Para usar outra porta: `PORT=8080 npm start` (no Windows: `set PORT=8080 && npm start`).
- O banco fica em `data/braco-aberto.sqlite` e é criado sozinho na primeira execução.

---

## 2. Onde está cada arquivo

Tudo que é HTML, CSS, SQL e JavaScript fica dentro de **`src/`**:

```
src/
  index.html              ← a única página HTML (o resto é montado pelo JS)
  css/app.css             ← TODO o estilo do site, em um arquivo só
  images/m-1.1.jpg …      ← 26 imagens, uma por módulo (nome = id do módulo)
  navegador/              ← JavaScript que roda NO NAVEGADOR
    app.js                ← roteador: decide o que mostrar em cada endereço (#/m/1.1…)
    lib/
      core.js             ← estado da sessão, chamadas à API, leitores do currículo
      visuals.js          ← desenho do braço, do diagrama de acorde e da tablatura
      audio.js            ← som do violão (sintetizado, sem arquivos de áudio)
    views/
      chrome.js           ← barra lateral, progresso, telas de bloqueio
      auth.js             ← cadastro e login
      home.js             ← página inicial e trilha
      lesson.js           ← aula do módulo (texto, imagem, violão)
      exercises.js        ← exercícios de fixação
      exam.js             ← prova e resultado
      admin.js            ← painel /admin (senha, tabelas, edição e backups)
  servidor/               ← JavaScript que roda NO SERVIDOR (Node)
    index.js              ← rotas da API, login, arquivos estáticos
    db/index.js           ← acesso ao banco SQLite
    lib/auth.js           ← senha (scrypt) e cookie de sessão assinado
    lib/assets.js         ← calcula a "versão" dos arquivos (cache automático)
    curriculum/
      index.js            ← monta o currículo, esconde o gabarito, calcula a liberação
      parts.js            ← títulos das 4 partes do curso
      grade.js            ← correção dos exercícios (quiz, texto e casa do violão)
      modules/            ← 26 arquivos, um por módulo + index.js com a ordem
  sql/schema.sql          ← criação das tabelas (usuarios e progresso)
```

Fora de `src/`:

```
data/            ← banco e chave de sessão (NÃO vai para o Git)
package.json     ← comandos e dependência (Express)
README.md        ← este guia
```

O servidor só publica as pastas `css`, `navegador` e `images`. O código do servidor e o
SQL ficam em `src/` também, mas **não são acessíveis pelo navegador**.

---

## 3. Como o site funciona (resumo)

1. **Cadastro/login**: a senha é guardada com `scrypt` (nunca em texto puro) e a sessão vai
   num cookie assinado (`HttpOnly`). Quem não está logado só vê a tela de entrar/cadastrar.
2. **Currículo**: o servidor manda o conteúdo **sem o gabarito**. O navegador pede a
   correção de cada exercício (`/api/check`).
3. **Prova**: as 10 respostas vão juntas para `/api/exam/submit`, que corrige e grava a nota.
   Aprovação = **7 de 10** (`Math.ceil(10 * 0,7)`). Vale a maior nota já feita.
4. **Liberação**: o módulo só abre se o anterior estiver aprovado — checado no servidor
   (o navegador não consegue furar) e também usado para desenhar a trilha.
5. **Progresso**: a barra lateral e a home leem o mesmo dado (`/api/progress`).
6. **Som**: cada corda/casa é sintetizada na hora (Karplus–Strong), então o site não tem
   nenhum arquivo de áudio.

---

## 4. Onde mexer em cada coisa

### Cores, fontes e cantos
Tudo em `src/css/app.css`, no bloco `:root` do começo:

```css
--bg, --surface, --text, --muted     → fundo, cartões, texto e texto secundário
--leaf, --leaf-soft, --leaf-deep     → os verdes (destaque, hover, bordas)
--display / --text-font              → fontes de título e de texto
--radius                             → arredondamento dos cartões
```

### Espaçamento no computador (a tela "espaçada")
Três pontos mandam no respiro da página:

1. `--content: 900px` — largura máxima da coluna de leitura. **Diminuir = menos vazio.**
2. `main { padding-block: … }` — distância do topo e do rodapé.
3. Margens dos blocos: `.section` (28px), `.exercises` (32px), `.guitar` (26px),
   `.exam` (26px), `.part-block` (24px).

A capa do módulo também pesa: `.module-hero img { max-height: 320px }` — se quiser a
imagem mais baixa no desktop, reduza esse número.

### Adaptação ao celular e ao tablet
As regras ficam no fim do CSS, em blocos `@media` (cada um com um comentário dizendo o que faz):

| largura | o que muda |
|---|---|
| até 1180px | barra lateral mais estreita |
| até 980px  | trilha vira menu "☰ Trilha"; cadastro fica em uma coluna |
| até 760px  | capa mais baixa; blocos lado a lado empilham; navegação de módulos empilha |
| até 560px  | números em 2 colunas; botões ocupam a largura toda |

Para testar: abra o site, aperte `F12` e ligue o modo dispositivo (ícone de celular) ou
apenas estreite a janela. O braço do violão rola na horizontal quando não cabe.

### Textos das aulas, exercícios e provas
Cada módulo é **um arquivo**: `src/servidor/curriculum/modules/1.1.js`.
Dentro dele:

- `title`, `tagline`, `minutes`, `goals` — cabeçalho e objetivos
- `sections` — o texto da aula (`h` = título, `p` = parágrafos, `list` = tópicos)
- `guitar.focus` — as casas destacadas no braço (`{ string, fret, label }`)
- `guitar.practice` — a lista "Como praticar"
- `exercises` — 4 exercícios (`quiz`, `input` ou `fret`)
- `exam` — as 10 questões; **o campo `answer` é o gabarito** (índice da opção certa,
  começando em 0)

Depois de qualquer mudança de conteúdo, o servidor precisa reiniciar (`npm start`).
Como o `answer` fica só no servidor, o aluno nunca recebe o gabarito.

### Adicionar um módulo novo
1. Copie um arquivo de `src/servidor/curriculum/modules/` com um id novo (ex.: `4.8.js`).
2. Importe e liste em `src/servidor/curriculum/modules/index.js`, **na posição da trilha**.
3. Coloque a imagem em `src/images/m-4.8.jpg` e aponte `image: '/images/m-4.8.jpg'`.
4. Reinicie o servidor. A liberação é automática pela ordem da lista.

### Imagens
`src/images/m-<id>.jpg`, proporção 16:9. O nome tem que bater com o campo `image` do módulo.

### Banco de dados
- Tabelas em `src/sql/schema.sql` (`users` e `progress`).
- O arquivo do banco fica em `data/braco-aberto.sqlite` (ignorado pelo Git).
- **Zerar tudo** (apagar contas e progresso): pare o servidor e apague a pasta `data/`.
  Na próxima execução ela é recriada vazia.

### Senha e sessão
- Senhas: `scrypt` com sal aleatório (`src/servidor/lib/auth.js`).
- Sessão: cookie `braco_sessao` assinado com a chave de `data/session.key`.
  Apagar esse arquivo **desloga todo mundo** (as sessões antigas deixam de valer).

### Painel de administração (`/admin`)

Abra `http://127.0.0.1:4173/admin` (ou `#/admin`) e digite a **senha do painel**.
Ela vem da variável **`ADMIN_PASSWORD`**; sem a variável vale a senha temporária
**`braco-admin-2026`** (constante em `src/servidor/lib/auth.js`, que também avisa no
terminal quando ela está em uso). Trocar é só reiniciar com a variável:

```bash
ADMIN_PASSWORD="sua-senha-forte" npm start
```

A sessão do painel é o cookie `braco_admin`, assinado com o mesmo HMAC de
`data/session.key` que o login normal, e dura 8 horas. Ela é independente da conta
do aluno: quem tem a senha entra, mesmo sem sessão de aluno.

O painel tem duas abas:

- **Usuários** — ID, nome, e-mail, igreja, instrumento, data de criação e módulos
  aprovados. Botões: *Editar* (nome, e-mail, igreja, instrumento), *Redefinir senha*
  (a senha só é gravada, nunca aparece na tela) e *Excluir* (com confirmação, e o
  progresso da pessoa vai junto).
- **Progresso** — todas as linhas cruzadas com nome e e-mail do aluno, com o título
  do módulo. Permite *Editar* acertos, nota e situação na própria tabela, *Excluir*
  (com confirmação) e *+ Novo registro* (escolhe aluno e módulo).

No topo ficam as exportações: **Exportar JSON** (`users` + `progress` num `.json`),
**Baixar banco (.sqlite)** — roda `PRAGMA wal_checkpoint(TRUNCATE)` antes de enviar
`data/braco-aberto.sqlite`, então nada recente fica preso no arquivo `-wal` — e os
dois **CSV** (separador `;`, com BOM, abrem direto no Excel em português).

As consultas SQL ficam em `src/servidor/db/index.js` e as rotas em
`src/servidor/index.js` (seção *Administração*). Todas as rotas `/api/admin/*`
(exceto `session`, `login` e `logout`) respondem `401` sem o cookie de
administrador, e nenhuma devolve o `password_hash`.

---

## 5. Problemas comuns e como consertar

| sintoma | causa provável | conserto |
|---|---|---|
| Tela antiga, texto `undefined` ou layout velho | cache do navegador | recarregue com `Ctrl + F5`. O site já gera versão nova sozinho a cada alteração de CSS/JS |
| `EADDRINUSE` ao iniciar | já existe outro servidor na porta | feche o outro ou use `PORT=4200 npm start` |
| `Cannot find module` / erro de import | caminho de arquivo mudou | confira o caminho em `src/` e o import correspondente |
| Erro `node:sqlite` não encontrado | Node antigo | instale Node 22.5+ (`node -v`) |
| Login não entra / senha esquecida | — | pare o servidor, apague `data/` e cadastre de novo |
| Módulo não abre mesmo com 7 acertos | prova de outro módulo pendente | a ordem é a de `modules/index.js`; veja a barra lateral |
| Braço do violão cortado no celular | é intencional | a barra rola na horizontal; para caber tudo, reduza `--frets` em `renderFretboard` |
| Imagem do módulo não aparece | nome/arquivo diferente | o campo `image` deve ser `/images/m-<id>.jpg` e o arquivo deve existir |

---

## 6. O que já foi feito (histórico curto)

- 26 módulos com teoria, violão interativo, 4 exercícios e prova de 10 questões (260 questões).
- Bloqueio progressivo validado no servidor; nenhuma resposta certa vai para o navegador.
- Cadastro (nome, instrumento, igreja, e-mail, senha), login, logout e banco SQL.
- CSS único em tons de verde, barra de progresso e imagens geradas para cada módulo.
- Revisão musical das 260 questões (9 corrigidas por erro ou ambiguidade).
- Código do navegador separado em `lib/` e `views/`; servidor em `db/`, `lib/` e `curriculum/`.
- Cache-busting automático (hash do conteúdo) no lugar de `?v=` manual.
- Projeto reunido em `src/`, layout mais compacto no desktop e pontos de quebra para tablet e celular.
- Remoção da pasta `.agents` (arquivos de skills) do repositório.
