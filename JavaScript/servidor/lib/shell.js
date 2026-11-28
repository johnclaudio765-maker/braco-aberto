import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assetVersion, versionedImportMap } from './assets.js';

// O HTML/index.html tem dois marcadores: {{v}} (versão do cache-busting) e
// {{importmap}} (mapa dos módulos JS). Este módulo preenche os dois — é usado
// pelo servidor Express, pela função do Netlify (/admin) e pelo build estático.

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Em desenvolvimento a raiz é a pasta do projeto. No Netlify a função é
// empacotada e os arquivos chegam a partir de process.cwd() (included_files).
function resolveRoot() {
  const candidates = [
    path.join(__dirname, '..', '..', '..'), // JavaScript/servidor/lib -> raiz
    process.cwd(),
    '/var/task',
  ];
  return candidates.find((dir) => fs.existsSync(path.join(dir, 'HTML', 'index.html'))) ?? process.cwd();
}

export const rootDir = resolveRoot();

export function renderShell() {
  const version = assetVersion(rootDir);
  return fs.readFileSync(path.join(rootDir, 'HTML', 'index.html'), 'utf8')
    .replaceAll('{{v}}', version)
    .replace('{{importmap}}', versionedImportMap(rootDir, version));
}
