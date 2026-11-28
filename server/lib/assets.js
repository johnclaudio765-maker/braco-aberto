import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

// Cache-busting automático: a versão dos assets é um hash do conteúdo de
// todos os arquivos em /css e /js. Ela muda sozinha quando qualquer arquivo
// muda, então o HTML nunca precisa de "?v=" escrito à mão.
export function assetVersion(publicDir) {
  const hash = crypto.createHash('sha1');
  for (const dir of ['css', 'js']) {
    for (const file of listFiles(path.join(publicDir, dir)).sort()) {
      hash.update(path.relative(publicDir, file));
      hash.update(fs.readFileSync(file));
    }
  }
  return hash.digest('hex').slice(0, 10);
}

// Todo import de /js passa por este mapa, então HTML e módulos sempre andam
// na mesma versão — inclusive imports internos entre módulos.
export function versionedImportMap(publicDir, version) {
  const jsDir = path.join(publicDir, 'js');
  const imports = {};
  for (const file of listFiles(jsDir)) {
    if (!file.endsWith('.js')) continue;
    const url = `/js/${path.relative(jsDir, file).split(path.sep).join('/')}`;
    imports[url] = `${url}?v=${version}`;
  }
  return JSON.stringify({ imports }).replace(/</g, '\\u003c');
}

function listFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full) : [full];
  });
}
