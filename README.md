# Braço Aberto — teoria musical aplicada ao violão

Curso completo de teoria musical aplicada ao violão, do zero ao avançado, em 6 módulos
baseados na 5ª edição de "Teoria da Música" (Bohumil Med): um violão interativo que toca
de verdade, exercícios de fixação, uma prova por módulo e liberação em cadeia (só abre o
próximo módulo quem for aprovado no anterior). Tem cadastro com banco de dados e login.

Este arquivo explica **o que existe**, **onde mexer** e **como consertar** cada parte.

---

## 1. Como rodar

```bash
npm install      # só na primeira vez
npm start        # http://127.0.0.1:4173
npm run dev      # o mesmo, reiniciando sozinho quando o servidor muda
```

- Precisa de **Node 22.5 ou mais novo** (o `npm start` usa `node --env-file-if-exists`, dessa versão em diante).
- Para usar outra porta: `PORT=8080 npm start` (no Windows: `set PORT=8080 && npm start`).
- As variáveis ficam em **`.env`** (não versionado): `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`,
  `SESSION_SECRET` e `ADMIN_PASSWORD`. Copie de `.env.example` e preencha.
  Valor com `#` (ou espaço) precisa de aspas no `.env`: `ADMIN_PASSWORD="minha#senha"` —
  sem aspas o Node entende o resto da linha como comentário. No Netlify isso não acontece.
- **Com** essas variáveis o banco é o **Turso** (SQLite na nuvem). **Sem** elas o site cai
  num arquivo local `data/braco-aberto.sqlite`, criado sozinho — bom para testar offline.
- `npm run build` gera `dist/`, a pasta que o Netlify publica.

---

## 2. Onde está cada arquivo

Cada tipo de arquivo tem a sua pasta na raiz do projeto:

```
HTML/
  index.html              ← a única página HTML (o resto é montado pelo JS)
CSS/
  app.css                 ← TODO o estilo do site, em um arquivo só
Imagens/
  m-1.1.jpg …             ← 26 imagens, uma por módulo (nome = id do módulo)
SQL/
  schema.sql              ← criação das tabelas (users e progress)
JavaScript/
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
      settings.js         ← configurações: trocar senha e acesso do admin
      support.js          ← atendimento pelo WhatsApp (nome, e-mail, problema)
  servidor/               ← JavaScript que roda NO SERVIDOR (Node)
    app.js                ← o app Express: rotas da API, login, painel, estáticos
    index.js              ← só o `listen` do servidor local
    db/index.js           ← acesso ao banco (@libsql/client — Turso ou arquivo local)
    lib/auth.js           ← senha (scrypt) e cookies de sessão assinados por HMAC
    lib/assets.js         ← calcula a "versão" dos arquivos (cache automático)
    lib/shell.js          ← monta o HTML/index.html com essa versão (usado no /admin)
    curriculum/
      index.js            ← monta o currículo, esconde o gabarito, calcula a liberação
      parts.js            ← títulos das 4 partes do curso
      grade.js            ← correção dos exercícios (quiz, texto e casa do violão)
      modules/            ← 26 arquivos, um por módulo + index.js com a ordem
  functions/api.js        ← função do Netlify que embrulha o Express (serverless-http)
  scripts/
    build-static.mjs      ← copia o front-end para dist/ com o HTML já versionado
    migrate-to-turso.mjs  ← copia o banco local para o Turso (uma vez)
```

Na raiz ficam só os arquivos de configuração:

```
netlify.toml        ← build, pasta publicada, funções e redirecionamentos
package.json        ← comandos e dependências
README.md           ← este guia
.env / .env.example ← variáveis de ambiente (o .env NÃO vai para o Git)
data/               ← banco SQLite local (modo offline; NÃO vai para o Git)
```

**Endereços públicos × pastas**: o navegador continua pedindo `/css/app.css`,
`/navegador/app.js` e `/images/m-1.1.jpg`. O servidor e o build traduzem esses endereços
para `CSS/`, `JavaScript/navegador/` e `Imagens/`. Já o código do servidor e o SQL
**nunca** são servidos ao navegador.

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
7. **Configurações** (`#/configuracoes`): o próprio aluno troca a senha em
   `/api/auth/password` (confere a senha atual antes), abre o atendimento e entra no
   painel administrativo. O **Suporte** (`#/suporte`) monta a mensagem e abre o
   WhatsApp **+55 81 97320-7240** (`wa.me/5581973207240`) — nada é gravado no site.

---

## 4. Onde mexer em cada coisa

### Cores, fontes e cantos
A paleta vem da marca: **bege** (papel), **vermelho** (vinho do logo) e **prata**,
sobre neutros claros. Tudo em `CSS/app.css`, no bloco `:root` do começo:

```css
--bg, --surface, --text, --muted     → fundo (slate-50), cartões brancos, texto e texto secundário
--brand, --brand-600, --brand-50     → o vermelho do logo (botões, destaques, links)
--beige, --beige-200, --beige-300    → o bege do papel (fundos suaves, bordas, braço do violão)
--silver-100/200/300                 → o prata (cordas, tarraxas, linhas)
--display / --text-font              → fontes de título e de texto
--radius                             → arredondamento dos cartões
```

O **Tailwind CSS** entra por CDN no `HTML/index.html` (front-end estático, sem build de
CSS), com `preflight` desligado para não atrapalhar o `app.css` e com as mesmas cores
da marca configuradas em `tailwind.config` (`bege`, `vermelho`, `prata`, `tinta`).

O painel `/admin` é a exceção: `body.is-admin` troca os tokens para **fundo preto e
letras verdes** (o `is-admin` é ligado pelo roteador, em `JavaScript/navegador/app.js`).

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
Cada módulo é **um arquivo**: `JavaScript/servidor/curriculum/modules/1.1.js`.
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
1. Copie um arquivo de `JavaScript/servidor/curriculum/modules/` com um id novo (ex.: `4.8.js`).
2. Importe e liste em `JavaScript/servidor/curriculum/modules/index.js`, **na posição da trilha**.
3. Coloque a imagem em `Imagens/m-4.8.jpg` e aponte `image: '/images/m-4.8.jpg'`.
4. Reinicie o servidor. A liberação é automática pela ordem da lista.

### Imagens
`Imagens/m-<id>.jpg`, proporção 16:9. O nome tem que bater com o campo `image` do módulo.
As fotos originais são coloridas; o `CSS/app.css` aplica um filtro (`.module-hero img` e
`.auth__media img`) que puxa todas para o bege/vermelho quente da paleta, sem alterar os
arquivos. Para voltar ao original, basta apagar esse `filter`.

### Banco de dados (Turso)
- Tabelas em `SQL/schema.sql` (`users` e `progress`). Elas são criadas sozinhas
  (`CREATE TABLE IF NOT EXISTS`) na primeira consulta de cada processo.
- O acesso fica todo em `JavaScript/servidor/db/index.js`, com `@libsql/client` lendo
  `TURSO_DATABASE_URL` e `TURSO_AUTH_TOKEN`. **Todas as funções são assíncronas** —
  quem chama precisa de `await`.
- **Zerar tudo** no Turso: `turso db shell <nome-do-banco>` e rode
  `DELETE FROM progress; DELETE FROM users;`.
- Local, sem as variáveis: o banco é `data/braco-aberto.sqlite` (ignorado pelo Git).
  Apagar a pasta `data/` zera contas e progresso na próxima execução.
- Migrar o banco local para o Turso: `npm run migrate:turso` (idempotente; mantém os
  mesmos ids e hashes de senha).

### Senha e sessão
- **Trocar a própria senha**: `#/configuracoes` → *Alterar senha*. A rota
  `POST /api/auth/password` pede a senha atual, exige a nova com 8+ caracteres e grava o
  hash novo. O aluno deixa de depender do admin para isso (o admin continua podendo
  redefinir pelo painel).
- Senhas: `scrypt` com sal aleatório (`JavaScript/servidor/lib/auth.js`).
- Sessão: cookie `braco_sessao` assinado por HMAC com **`SESSION_SECRET`**.
  Trocar a variável **desloga todo mundo**. Sem ela, cada processo gera uma chave
  aleatória e avisa no terminal: funciona, mas as sessões caem a cada reinício
  (no Netlify, a cada cold start) — por isso ela é obrigatória no deploy.

### Painel de administração (`/admin`)

Abra `http://127.0.0.1:4173/admin` (ou `#/admin`) e digite a **senha do painel**.
Ela vem da variável **`ADMIN_PASSWORD`**; sem a variável vale a senha temporária
**`braco-admin-2026`** (constante em `JavaScript/servidor/lib/auth.js`, que também avisa no
terminal quando ela está em uso). Trocar é só reiniciar com a variável:

```bash
ADMIN_PASSWORD="sua-senha-forte" npm start
```

A sessão do painel é o cookie `braco_admin`, assinado com o mesmo `SESSION_SECRET`
do login normal, e dura 8 horas. Ela é independente da conta
do aluno: quem tem a senha entra, mesmo sem sessão de aluno.

O painel tem duas abas:

- **Usuários** — ID, nome, e-mail, igreja, instrumento, data de criação e módulos
  aprovados. Botões: *Editar* (nome, e-mail, igreja, instrumento), *Redefinir senha*
  (a senha só é gravada, nunca aparece na tela) e *Excluir* (com confirmação, e o
  progresso da pessoa vai junto).
- **Progresso** — todas as linhas cruzadas com nome e e-mail do aluno, com o título
  do módulo. Permite *Editar* acertos, nota e situação na própria tabela, *Excluir*
  (com confirmação) e *+ Novo registro* (escolhe aluno e módulo).

No topo ficam as exportações: **Exportar JSON** (`users` + `progress` num `.json`, o
backup oficial quando o banco está no Turso), os dois **CSV** (separador `;`, com BOM,
abrem direto no Excel em português) e, **só no modo local**, **Baixar banco (.sqlite)**
— que roda `PRAGMA wal_checkpoint(TRUNCATE)` antes de enviar `data/braco-aberto.sqlite`,
para nada recente ficar preso no `-wal`.

As consultas SQL ficam em `JavaScript/servidor/db/index.js` e as rotas em
`JavaScript/servidor/app.js` (seção *Administração*). Todas as rotas `/api/admin/*`
(exceto `session`, `login` e `logout`) respondem `401` sem o cookie de
administrador, e nenhuma devolve o `password_hash`.

---

## 5. Publicar no Netlify

O deploy usa **Netlify Functions** para o Express e **Turso** para o banco.

1. **Crie o banco no Turso** (se ainda não existe) e pegue URL e token:

   ```bash
   turso db create braco-aberto
   turso db show braco-aberto --url
   turso db tokens create braco-aberto
   ```

2. **Cadastre as variáveis no Netlify** (Site settings → Environment variables):
   `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `SESSION_SECRET` (string longa e aleatória)
   e `ADMIN_PASSWORD` (senha do painel). Os valores usados nos testes estão no `.env`
   local — copie de lá, ele não vai para o Git.

3. **Conecte o repositório** no Netlify (Add new site → Import from GitHub). O
   `netlify.toml` já traz tudo: `npm run build` gera `dist/`, que é publicada, e as
   funções saem de `JavaScript/functions`.

4. Depois do primeiro deploy, abra `/admin` para conferir o painel.

O que o `netlify.toml` faz:

| regra | o que acontece |
|---|---|
| `publish = "dist"` | HTML, CSS, imagens e JS do navegador saem do CDN (sem custo de função) |
| `/api/*` → `/.netlify/functions/api/:splat` | todas as rotas da API vão para o Express |
| `/admin` → `/.netlify/functions/api` | o painel recebe o mesmo HTML do site |
| `/*` → `/index.html` | o roteador do navegador resolve o resto |

Três detalhes do modo nuvem:

- **Sessões** dependem de `SESSION_SECRET`. Sem ela, cada cold start invalida os cookies.
- **Baixar banco (.sqlite)** só existe no modo local (arquivo). No Turso o botão some:
  use *Exportar JSON* para guardar um retrato dos dados.
- **O código do servidor precisa caber em CommonJS.** O esbuild do Netlify empacota a
  função nesse formato, então, dentro de `JavaScript/servidor/`, não use:
  *top-level `await`* (fora de função), `const __dirname` nem `import.meta.url`.
  Isso derrubava o deploy: o bundle falhava, o Netlify caía para um empacotador que
  deixava `import` no arquivo e a Lambda respondia
  `SyntaxError: Cannot use import statement outside a module` (o site mostrava
  *“Não foi possível falar com o servidor”* e `/api/*` devolvia 502).
  - banco: o cliente libsql é criado na primeira consulta (`getClient()` em `db/index.js`);
  - caminhos: a raiz do projeto vem de `lib/paths.js`, achada pelo `HTML/index.html`;
  - para testar o bundle de verdade: `netlify build` (com o site ligado) ou
    `@netlify/zip-it-and-ship-it` com `nodeBundler: 'esbuild'` e depois
    `node -e "require('./.netlify/functions/api.js')"`.

---

## 6. Problemas comuns e como consertar

| sintoma | causa provável | conserto |
|---|---|---|
| Tela antiga, texto `undefined` ou layout velho | cache do navegador | recarregue com `Ctrl + F5`. O site já gera versão nova sozinho a cada alteração de CSS/JS |
| `EADDRINUSE` ao iniciar | já existe outro servidor na porta | feche o outro ou use `PORT=4200 npm start` |
| `Cannot find module` / erro de import | caminho de arquivo mudou | confira se o arquivo está na pasta certa (`HTML/`, `CSS/`, `JavaScript/`…) e o import correspondente |
| Erro de conexão com o Turso (`fetch failed`) | URL ou token errados | confira `TURSO_DATABASE_URL` e `TURSO_AUTH_TOKEN` no `.env` e no Netlify |
| No site publicado: *“Não foi possível falar com o servidor”*, `/api/*` com 502 | a função não carregou no Netlify | veja `import.meta`, `__dirname` ou top-level `await` no servidor (seção 5) e o log do deploy |
| Login não entra / senha esquecida | — | no painel `/admin`, use *Redefinir senha* (local: apagar `data/` também resolve) |
| Todos deslogados depois de um deploy | `SESSION_SECRET` mudou ou não existe | defina a variável e não troque mais |
| Módulo não abre mesmo com 7 acertos | prova de outro módulo pendente | a ordem é a de `modules/index.js`; veja a barra lateral |
| Braço do violão cortado no celular | é intencional | a barra rola na horizontal; para caber tudo, reduza `--frets` em `renderFretboard` |
| Imagem do módulo não aparece | nome/arquivo diferente | o campo `image` deve ser `/images/m-<id>.jpg` e o arquivo deve existir |

---

## 7. O que já foi feito (histórico curto)

- 6 módulos com blocos de teoria (Bohumil Med) e prática no violão, 3 exercícios e prova de 6 questões (36 questões).
- Bloqueio progressivo validado no servidor; nenhuma resposta certa vai para o navegador.
- Cadastro (nome, instrumento, igreja, e-mail, senha), login, logout e banco SQL.
- CSS único em bege, vermelho e prata, barra de progresso e imagens geradas para cada módulo.
- Revisão musical das 260 questões (9 corrigidas por erro ou ambiguidade).
- Código do navegador separado em `lib/` e `views/`; servidor em `db/`, `lib/` e `curriculum/`.
- Cache-busting automático (hash do conteúdo) no lugar de `?v=` manual.
- Arquivos separados por tipo (`HTML/`, `CSS/`, `Imagens/`, `SQL/`, `JavaScript/`), layout compacto no desktop e pontos de quebra para tablet e celular.
- Remoção da pasta `.agents` (arquivos de skills) do repositório.
- Banco migrado para **Turso** (`@libsql/client`) e deploy no **Netlify** com Functions.
- Função do Netlify corrigida para o bundle CommonJS: fim do top-level `await`, do
  `__dirname` e do `import.meta.url` no servidor.
- Fotos na paleta da marca, troca de senha pelo aluno (`#/configuracoes`), atendimento
  pelo WhatsApp (`#/suporte`) e acesso ao painel dentro das configurações.
