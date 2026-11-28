import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

// Cache-busting automático: a "versão" do site é um hash do conteúdo do CSS e
// do JavaScript do navegador. Ela muda sozinha quando qualquer arquivo muda,
// então nenhum "?v=" precisa ser escrito à mão.
//
// Os arquivos ficam separados por tipo (CSS/, JavaScript/) mas os endereços
// públicos continuam curtos: /css/... e /navegador/....
export const ASSET_FOLDERS = [
  { dir: 'CSS', url: '/css', extension: '.css' },
  { dir: path.join('JavaScript', 'navegador'), url: '/navegador', extension: '.js' },
];

export function assetVersion(rootDir) {
  const hash = crypto.createHash('sha1');
  for (const folder of ASSET_FOLDERS) {
    for (const file of listFiles(path.join(rootDir, folder.dir)).sort()) {
      if (!file.endsWith(folder.extension)) continue;
      hash.update(path.relative(rootDir, file));
      hash.update(fs.readFileSync(file));
    }
  }
  return hash.digest('hex').slice(0, 10);
}

// O HTML carrega os módulos por este mapa de importação: assim a página e
// todos os arquivos JS que ela importa ficam sempre na mesma versão.
export function versionedImportMap(rootDir, version) {
  const jsDir = path.join(rootDir, 'JavaScript', 'navegador');
  const imports = {};
  for (const file of listFiles(jsDir)) {
    if (!file.endsWith('.js')) continue;
    const url = `/navegador/${path.relative(jsDir, file).split(path.sep).join('/')}`;
    imports[url] = `${url}?v=${version}`;
  }
  return JSON.stringify({ imports }).replace(/</g, '\\u003c');
}

// Lista todos os arquivos de uma pasta, inclusive os que estão em subpastas.
// Pasta inexistente devolve lista vazia (o build não quebra por causa disso).
function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full) : [full];
  });
}
