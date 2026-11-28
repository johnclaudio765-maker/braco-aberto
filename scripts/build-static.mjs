import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderShell } from '../src/servidor/lib/shell.js';

/* Build do front-end para o Netlify (npm run build).

   Copia o HTML já renderizado (com ?v=hash do cache-busting) e as pastas
   públicas css/, images/ e navegador/ para dist/, que é o "publish" do site.
   O servidor local continua servindo de src/ — nada muda em desenvolvimento. */

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const srcDir = path.join(root, 'src');
const distDir = path.join(root, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const folder of ['css', 'images', 'navegador']) {
  fs.cpSync(path.join(srcDir, folder), path.join(distDir, folder), { recursive: true });
}

fs.writeFileSync(path.join(distDir, 'index.html'), renderShell(), 'utf8');

const count = (dir) => fs.readdirSync(dir, { withFileTypes: true })
  .reduce((total, entry) => total + (entry.isDirectory()
    ? count(path.join(dir, entry.name))
    : 1), 0);

console.log(`dist/ pronto — ${count(distDir)} arquivos (index.html + css, images, navegador).`);
