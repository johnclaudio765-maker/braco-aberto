import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderShell } from '../servidor/lib/shell.js';

/* Build do front-end para o Netlify (npm run build).

   Copia o HTML já renderizado (com ?v=hash do cache-busting) e as pastas
   públicas para dist/, que é o "publish" do site. Cada pasta de origem vira o
   endereço curto que o site usa:

     HTML/index.html     -> dist/index.html
     CSS/                -> dist/css/
     Imagens/            -> dist/images/
     JavaScript/navegador -> dist/navegador/

   O servidor local continua servindo direto da raiz — nada muda em dev. */

const root = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const distDir = path.join(root, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

const publicFolders = [
  ['CSS', 'css'],
  ['Imagens', 'images'],
  [path.join('JavaScript', 'navegador'), 'navegador'],
];

for (const [from, to] of publicFolders) {
  fs.cpSync(path.join(root, from), path.join(distDir, to), { recursive: true });
}

fs.writeFileSync(path.join(distDir, 'index.html'), renderShell(), 'utf8');

const count = (dir) => fs.readdirSync(dir, { withFileTypes: true })
  .reduce((total, entry) => total + (entry.isDirectory()
    ? count(path.join(dir, entry.name))
    : 1), 0);

console.log(`dist/ pronto — ${count(distDir)} arquivos (index.html + css, images, navegador).`);
