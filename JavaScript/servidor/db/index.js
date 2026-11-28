import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Sobe de JavaScript/servidor/db até a raiz do projeto.
const rootDir = path.join(__dirname, '..', '..', '..');
const dataDir = path.join(rootDir, 'data');
const schemaFile = path.join(__dirname, '..', '..', '..', 'SQL', 'schema.sql');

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

if (dbMode === 'local') fs.mkdirSync(dataDir, { recursive: true });

// O cliente "web" (HTTP puro) é o que roda nas Functions do Netlify: não
// carrega módulos nativos. O cliente Node só entra quando o banco é um arquivo
// local — por isso o import dinâmico, que o bundler do Netlify ignora.
const clientSpecifier = '@libsql/client';
const { createClient } = url.startsWith('file:')
  ? await import(clientSpecifier)
  : await import('@libsql/client/web');

export const db = createClient(authToken ? { url, authToken } : { url });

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

let schemaPromise = null;

export function ready() {
  schemaPromise ??= createSchema().catch((error) => {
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
