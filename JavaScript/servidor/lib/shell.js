import fs from 'node:fs';
import path from 'node:path';
import { assetVersion, versionedImportMap } from './assets.js';
import { rootDir } from './paths.js';

// O HTML/index.html tem dois marcadores: {{v}} (versão do cache-busting) e
// {{importmap}} (mapa dos módulos JS). Este módulo preenche os dois — é usado
// pelo servidor Express, pela função do Netlify (/admin) e pelo build estático.

// A raiz vem de lib/paths.js: é descoberta pelos arquivos do projeto, sem
// `import.meta.url` (que não existe no bundle CommonJS das Functions).
export { rootDir };

export function renderShell() {
  const version = assetVersion(rootDir);
  return fs.readFileSync(path.join(rootDir, 'HTML', 'index.html'), 'utf8')
    .replaceAll('{{v}}', version)
    .replace('{{importmap}}', versionedImportMap(rootDir, version));
}
