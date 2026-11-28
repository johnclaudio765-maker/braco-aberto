import fs from 'node:fs';
import path from 'node:path';
import { rootDir } from '../lib/paths.js';

// Raiz resolvida por lib/paths.js (sem `__dirname`/`import.meta`, que não
// funcionam no bundle CommonJS das Functions do Netlify).
const dataDir = path.join(rootDir, 'data');
const schemaFile = path.join(rootDir, 'SQL', 'schema.sql');

/* ------------------------------------------------------------------ */
/* Conexão                                                             */
/* ------------------------------------------------------------------ */

// Em produção (Netlify) o banco fica no Turso: TURSO_DATABASE_URL e
// TURSO_AUTH_TOKEN vêm das variáveis de ambiente. Rodando localmente sem elas,
// o mesmo cliente usa um arquivo SQLite em data/ (file:...), então o site
// continua funcionando offline para desenvolvimento.
const remoteUrl = String(process.env.TURSO_DATABASE_URL ?? '').trim();
const authToken = String(process.env.TURSO_AUTH_TOKEN ?? '').trim();

export const dbMode = remoteUrl ? 'turso' : 'local';
export const dbPath = path.join(dataDir, 'braco-aberto.sqlite');

const url = remoteUrl || `file:${dbPath}`;

// Num host somente-leitura (Netlify sem TURSO_*) isto não pode derrubar a função.
if (dbMode === 'local') {
  try {
    fs.mkdirSync(dataDir, { recursive: true });
  } catch {
    /* segue: a primeira consulta vai explicar o problema */
  }
}

// O cliente "web" (HTTP puro) é o que roda nas Functions do Netlify: não
// carrega módulos nativos. O cliente Node só entra quando o banco é um arquivo
// local — por isso o import dinâmico.
//
// O cliente é criado na PRIMEIRA consulta, nunca no topo do módulo: as Functions
// do Netlify são empacotadas como CommonJS, formato que não aceita top-level
// await. Com `await` aqui o bundle falhava e o deploy caía num pacote ESM que o
// runtime carregava como CJS ("Cannot use import statement outside a module").
const clientSpecifier = '@libsql/client';
let clientPromise = null;

// Erros que significam "não consegui falar com o banco" (e não "o SQL estava
// errado"): arquivo local sem permissão, pacote do modo local ausente no bundle
// das Functions, rede/Turso fora do ar.
const CONNECTION_ERROR =
  /MODULE_NOT_FOUND|Cannot find|ConnectionFailed|unable to open|SQLITE_CANTOPEN|SQLITE_READONLY|fetch failed|ECONNREFUSED|ENOTFOUND|ETIMEDOUT|EROFS|ENOENT/i;

// Marca a falha com um código próprio para a API responder 503 com a causa em
// vez de um 500 genérico. Erros de SQL (constraint, sintaxe) passam intactos.
export function tagDatabaseError(error) {
  if (error?.code === 'DATABASE_UNAVAILABLE') return error;
  if (!CONNECTION_ERROR.test(`${error?.code ?? ''} ${error?.message ?? ''}`)) return error;
  const wrapped = new Error('Não foi possível conectar ao banco configurado.', { cause: error });
  wrapped.code = 'DATABASE_UNAVAILABLE';
  return wrapped;
}

function getClient() {
  clientPromise ??= (
    url.startsWith('file:') ? import(clientSpecifier) : import('@libsql/client/web')
  )
    .then(({ createClient }) => createClient(authToken ? { url, authToken } : { url }))
    .catch((error) => {
      clientPromise = null;
      throw tagDatabaseError(error);
    });
  return clientPromise;
}

// Mesma interface de antes (`db.execute`), resolvendo o cliente sob demanda.
export const db = {
  execute: async (...args) => {
    try {
      const client = await getClient();
      return await client.execute(...args);
    } catch (error) {
      throw tagDatabaseError(error);
    }
  },
};

/* ------------------------------------------------------------------ */
/* Schema automático                                                   */
/* ------------------------------------------------------------------ */

// As Functions não têm estado entre chamadas, então o schema é garantido uma
// vez por processo (cache da promise) logo na primeira consulta.
async function createSchema() {
  const sql = fs.readFileSync(schemaFile, 'utf8');
  const statements = sql
    .split(';')
    .map((part) => part.replace(/--[^\n]*/g, '').trim())
    .filter(Boolean)
    // PRAGMA é coisa do arquivo local; o Turso não aceita esses comandos.
    .filter((statement) => dbMode === 'local' || !/^PRAGMA/i.test(statement));

  for (const statement of statements) await db.execute(statement);
}

// Bancos criados antes do perfil (foto e biografia) não têm as colunas: o
// CREATE TABLE IF NOT EXISTS não altera tabela existente. Aqui cada coluna nova
// é adicionada uma vez; o teste é a própria consulta, que vale no arquivo local
// e no Turso (PRAGMA table_info não é confiável no servidor remoto).
const USER_COLUMNS = [
  { name: 'avatar', type: 'TEXT' },
  { name: 'bio', type: 'TEXT' },
];

async function ensureUserColumns() {
  for (const column of USER_COLUMNS) {
    try {
      await db.execute(`SELECT ${column.name} FROM users LIMIT 1`);
    } catch (error) {
      if (!/no such column/i.test(String(error?.message ?? ''))) throw error;
      await db.execute(`ALTER TABLE users ADD COLUMN ${column.name} ${column.type}`);
    }
  }
}

let schemaPromise = null;

export function ready() {
  schemaPromise ??= createSchema()
    .then(ensureUserColumns)
    .catch((error) => {
    schemaPromise = null;
    throw error;
  });
  return schemaPromise;
}

/* ------------------------------------------------------------------ */
/* Atalhos (todas as chamadas do libsql são assíncronas)               */
/* ------------------------------------------------------------------ */

async function all(sql, args = []) {
  await ready();
  const result = await db.execute({ sql, args });
  return result.rows;
}

async function one(sql, args = []) {
  const rows = await all(sql, args);
  return rows[0] ?? null;
}

async function run(sql, args = []) {
  await ready();
  return db.execute({ sql, args });
}

/* ------------------------------------------------------------------ */
/* Usuários                                                            */
/* ------------------------------------------------------------------ */

export async function createUser({ name, instrument, church, email, passwordHash }) {
  const result = await run(
    `INSERT INTO users (name, instrument, church, email, password_hash)
     VALUES (?, ?, ?, ?, ?)`,
    [name, instrument, church, String(email).toLowerCase(), passwordHash],
  );
  return findUserById(Number(result.lastInsertRowid));
}

// Foto (data URL já reduzida no navegador) e biografia curta do perfil.
export async function saveUserProfile(id, { avatar, bio }) {
  await run('UPDATE users SET avatar = ?, bio = ? WHERE id = ?', [avatar ?? null, bio ?? null, id]);
  return findUserById(id);
}

export async function findUserByEmail(email) {
  return one('SELECT * FROM users WHERE email = ?', [String(email ?? '').toLowerCase()]);
}

export async function findUserById(id) {
  return one('SELECT * FROM users WHERE id = ?', [id]);
}

/* ------------------------------------------------------------------ */
/* Progresso                                                           */
/* ------------------------------------------------------------------ */

export async function listProgress(userId) {
  const rows = await all('SELECT * FROM progress WHERE user_id = ?', [userId]);
  const map = {};
  for (const row of rows) {
    map[row.module_id] = {
      practiceCorrect: Number(row.practice_correct),
      practiceTotal: Number(row.practice_total),
      examScore: row.exam_score == null ? null : Number(row.exam_score),
      examTotal: Number(row.exam_total),
      passed: Boolean(row.passed),
      updatedAt: row.updated_at,
    };
  }
  return map;
}

export async function savePractice(userId, moduleId, correct, total) {
  await run(
    `INSERT INTO progress (user_id, module_id, practice_correct, practice_total)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(user_id, module_id) DO UPDATE SET
       practice_correct = MAX(progress.practice_correct, excluded.practice_correct),
       practice_total   = excluded.practice_total,
       updated_at       = datetime('now')`,
    [userId, moduleId, correct, total],
  );
  return (await listProgress(userId))[moduleId];
}

export async function saveExam(userId, moduleId, score, total) {
  const passed = score >= Math.ceil(total * 0.7) ? 1 : 0;
  await run(
    `INSERT INTO progress (user_id, module_id, exam_score, exam_total, passed)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(user_id, module_id) DO UPDATE SET
       exam_score  = CASE WHEN progress.exam_score IS NULL OR excluded.exam_score > progress.exam_score
                          THEN excluded.exam_score ELSE progress.exam_score END,
       exam_total  = excluded.exam_total,
       passed      = MAX(progress.passed, excluded.passed),
       updated_at  = datetime('now')`,
    [userId, moduleId, score, total, passed],
  );
  return (await listProgress(userId))[moduleId];
}

/* ------------------------------------------------------------------ */
/* Administração: listar tudo, editar e excluir registros              */
/* ------------------------------------------------------------------ */

// Todos os cadastros, com a quantidade de módulos já aprovados.
export async function listUsers() {
  return all(
    `SELECT u.id, u.name, u.instrument, u.church, u.email, u.created_at,
            (SELECT COUNT(*) FROM progress p WHERE p.user_id = u.id AND p.passed = 1) AS passed_modules
       FROM users u
      ORDER BY u.id`,
  );
}

export async function updateUser(id, { name, instrument, church, email }) {
  await run('UPDATE users SET name = ?, instrument = ?, church = ?, email = ? WHERE id = ?', [
    name,
    instrument,
    church,
    String(email).toLowerCase(),
    id,
  ]);
  return findUserById(id);
}

// O progresso sai junto (além do ON DELETE CASCADE, a limpeza é explícita).
export async function deleteUser(id) {
  await run('DELETE FROM progress WHERE user_id = ?', [id]);
  const result = await run('DELETE FROM users WHERE id = ?', [id]);
  return Number(result.rowsAffected ?? result.rows?.length ?? 0) > 0;
}

// Todas as linhas de progresso, já com nome e e-mail do dono.
export async function listAllProgress() {
  return all(
    `SELECT p.user_id, u.name, u.email, p.module_id, p.practice_correct, p.practice_total,
            p.exam_score, p.exam_total, p.passed, p.updated_at
       FROM progress p
       JOIN users u ON u.id = p.user_id
      ORDER BY p.user_id, p.module_id`,
  );
}

export async function deleteProgress(userId, moduleId) {
  const result = await run('DELETE FROM progress WHERE user_id = ? AND module_id = ?', [userId, moduleId]);
  return Number(result.rowsAffected ?? 0) > 0;
}

// Uma linha de progresso específica (o painel usa como base para editar).
export async function findProgress(userId, moduleId) {
  return one('SELECT * FROM progress WHERE user_id = ? AND module_id = ?', [userId, moduleId]);
}

/* ------------------------------------------------------------------ */
/* Administração: senha manual, edição de progresso e backup do banco  */
/* ------------------------------------------------------------------ */

// Troca a senha de um usuário; o hash chega pronto de lib/auth.js (hashPassword).
export async function setUserPassword(id, passwordHash) {
  const result = await run('UPDATE users SET password_hash = ? WHERE id = ?', [passwordHash, id]);
  return Number(result.rowsAffected ?? 0) > 0;
}

// Grava o progresso como o administrador digitou: sobrescreve a linha inteira,
// inclusive nota e aprovação (diferente de saveExam, que só melhora o histórico).
export async function saveProgressRecord({
  userId,
  moduleId,
  practiceCorrect,
  practiceTotal,
  examScore,
  examTotal,
  passed,
}) {
  await run(
    `INSERT INTO progress (user_id, module_id, practice_correct, practice_total, exam_score, exam_total, passed, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(user_id, module_id) DO UPDATE SET
       practice_correct = excluded.practice_correct,
       practice_total   = excluded.practice_total,
       exam_score       = excluded.exam_score,
       exam_total       = excluded.exam_total,
       passed           = excluded.passed,
       updated_at       = datetime('now')`,
    [userId, moduleId, practiceCorrect, practiceTotal, examScore, examTotal, passed ? 1 : 0],
  );
  return findProgress(userId, moduleId);
}

// PRAGMA wal_checkpoint(TRUNCATE): grava o -wal no arquivo principal e zera o
// -wal. Só faz sentido no modo local — no Turso o banco vive na nuvem.
export async function checkpointDatabase() {
  if (dbMode !== 'local') return { skipped: true, reason: 'banco remoto (Turso)' };
  const result = await db.execute('PRAGMA wal_checkpoint(TRUNCATE)');
  return result.rows[0] ?? { skipped: true };
}
