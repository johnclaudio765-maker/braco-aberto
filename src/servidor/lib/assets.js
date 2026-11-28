import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

// Cache-busting automático: a "versão" do site é um hash do conteúdo de todos
// os arquivos de CSS e do JavaScript do navegador. Ela muda sozinha quando
// qualquer arquivo muda, então nenhum "?v=" precisa ser escrito à mão.
export function assetVersion(srcDir) {
  const hash = crypto.createHash('sha1');
  for (const folder of ['css', 'navegador']) {
    for (const file of listFiles(path.join(srcDir, folder)).sort()) {
      hash.update(path.relative(srcDir, file));
      hash.update(fs.readFileSync(file));
    }
  }
  return hash.digest('hex').slice(0, 10);
}

// O HTML carrega os módulos por este mapa de importação: assim a página e
// todos os arquivos JS que ela importa ficam sempre na mesma versão.
export function versionedImportMap(srcDir, version) {
  const jsDir = path.join(srcDir, 'navegador');
  const imports = {};
  for (const file of listFiles(jsDir)) {
    if (!file.endsWith('.js')) continue;
    const url = `/navegador/${path.relative(jsDir, file).split(path.sep).join('/')}`;
    imports[url] = `${url}?v=${version}`;
  }
  return JSON.stringify({ imports }).replace(/</g, '\\u003c');
}

// Lista todos os arquivos de uma pasta, inclusive os que estão em subpastas.
function listFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full) : [full];
  });
}
