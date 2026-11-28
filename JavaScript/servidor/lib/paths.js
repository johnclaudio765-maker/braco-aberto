import fs from 'node:fs';
import path from 'node:path';

/* Raiz do projeto.

   Antes isso vinha de `import.meta.url`, mas o bundler do Netlify empacota a
   função como CommonJS e ali `import.meta` não existe (o esbuild avisa
   "import.meta is not available with the cjs output format" e deixa vazio, o
   que quebrava o caminho das imagens, do CSS e do SQL no deploy).

   Então a raiz é descoberta pelo marcador HTML/index.html: subimos a partir do
   diretório atual e, se preciso, dos diretórios onde as Functions rodam. */
const MARKERS = [path.join('HTML', 'index.html'), path.join('SQL', 'schema.sql')];

function looksLikeRoot(dir) {
  return MARKERS.every((marker) => fs.existsSync(path.join(dir, marker)));
}

function findRoot() {
  const starts = [process.cwd(), '/var/task', process.env.LAMBDA_TASK_ROOT].filter(Boolean);
  for (const start of starts) {
    let dir = path.resolve(start);
    for (let depth = 0; depth < 6; depth += 1) {
      if (looksLikeRoot(dir)) return dir;
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  return process.cwd();
}

export const rootDir = findRoot();
