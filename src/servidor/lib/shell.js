import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assetVersion, versionedImportMap } from './assets.js';

// O index.html tem dois marcadores: {{v}} (versão do cache-busting) e
// {{importmap}} (mapa dos módulos JS). Este módulo preenche os dois — é usado
// pelo servidor Express, pela função do Netlify (/admin) e pelo build estático.

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Em desenvolvimento a pasta é src/ ao lado do código. No Netlify a função é
// empacotada e a pasta vem de process.cwd() (via included_files do netlify.toml).
function findSiteDir() {
  const candidates = [
    path.join(__dirname, '..'), // src/servidor/lib -> src
    path.resolve(process.cwd(), 'src'),
    path.resolve(process.cwd(), 'dist'),
  ];
  return candidates.find((dir) => fs.existsSync(path.join(dir, 'index.html'))) ?? candidates[0];
}

export const siteDir = findSiteDir();

export function renderShell() {
  const version = assetVersion(siteDir);
  return fs.readFileSync(path.join(siteDir, 'index.html'), 'utf8')
    .replaceAll('{{v}}', version)
    .replace('{{importmap}}', versionedImportMap(siteDir, version));
}
