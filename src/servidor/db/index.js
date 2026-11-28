import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Sobe de src/servidor/db até a raiz do projeto para guardar o banco em data/.
const rootDir = path.join(__dirname, '..', '..', '..');
const dataDir = path.join(rootDir, 'data');
const schemaFile = path.join(__dirname, '..', '..', 'sql', 'schema.sql');

fs.mkdirSync(dataDir, { recursive: true });

export const db = new DatabaseSync(path.join(dataDir, 'braco-aberto.sqlite'));
db.exec('PRAGMA journal_mode = WAL');
db.exec('PRAGMA foreign_keys = ON');
db.exec(fs.readFileSync(schemaFile, 'utf8'));

/* ------------------------------------------------------------------ */
/* Usuários                                                            */
/* ------------------------------------------------------------------ */

export function createUser({ name, instrument, church, email, passwordHash }) {
  const statement = db.prepare(
    `INSERT INTO users (name, instrument, church, email, password_hash)
     VALUES (?, ?, ?, ?, ?)`,
  );
  const result = statement.run(name, instrument, church, email.toLowerCase(), passwordHash);
  return findUserById(Number(result.lastInsertRowid));
}

export function findUserByEmail(email) {
  return db.prepare('SELECT * FROM users WHERE email = ?').get(String(email ?? '').toLowerCase()) ?? null;
}

export function findUserById(id) {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(id) ?? null;
}

/* ------------------------------------------------------------------ */
/* Progresso                                                           */
/* ------------------------------------------------------------------ */

export function listProgress(userId) {
  const rows = db.prepare('SELECT * FROM progress WHERE user_id = ?').all(userId);
  const map = {};
  for (const row of rows) {
    map[row.module_id] = {
      practiceCorrect: row.practice_correct,
      practiceTotal: row.practice_total,
      examScore: row.exam_score,
      examTotal: row.exam_total,
      passed: Boolean(row.passed),
      updatedAt: row.updated_at,
    };
  }
  return map;
}

export function savePractice(userId, moduleId, correct, total) {
  db.prepare(
    `INSERT INTO progress (user_id, module_id, practice_correct, practice_total)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(user_id, module_id) DO UPDATE SET
       practice_correct = MAX(progress.practice_correct, excluded.practice_correct),
       practice_total   = excluded.practice_total,
       updated_at       = datetime('now')`,
  ).run(userId, moduleId, correct, total);
  return listProgress(userId)[moduleId];
}

export function saveExam(userId, moduleId, score, total) {
  const passed = score >= Math.ceil(total * 0.7) ? 1 : 0;
  db.prepare(
    `INSERT INTO progress (user_id, module_id, exam_score, exam_total, passed)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(user_id, module_id) DO UPDATE SET
       exam_score  = CASE WHEN progress.exam_score IS NULL OR excluded.exam_score > progress.exam_score
                          THEN excluded.exam_score ELSE progress.exam_score END,
       exam_total  = excluded.exam_total,
       passed      = MAX(progress.passed, excluded.passed),
       updated_at  = datetime('now')`,
  ).run(userId, moduleId, score, total, passed);
  return listProgress(userId)[moduleId];
}

/* ------------------------------------------------------------------ */
/* Administração: listar tudo, editar e excluir registros              */
/* ------------------------------------------------------------------ */

// Todos os cadastros, com a quantidade de módulos já aprovados.
export function listUsers() {
  return db.prepare(
    `SELECT u.id, u.name, u.instrument, u.church, u.email, u.created_at,
            (SELECT COUNT(*) FROM progress p WHERE p.user_id = u.id AND p.passed = 1) AS passed_modules
       FROM users u
      ORDER BY u.id`,
  ).all();
}

export function updateUser(id, { name, instrument, church, email }) {
  db.prepare(
    'UPDATE users SET name = ?, instrument = ?, church = ?, email = ? WHERE id = ?',
  ).run(name, instrument, church, String(email).toLowerCase(), id);
  return findUserById(id);
}

// O progresso sai junto (além do ON DELETE CASCADE, a limpeza é explícita).
export function deleteUser(id) {
  db.prepare('DELETE FROM progress WHERE user_id = ?').run(id);
  return db.prepare('DELETE FROM users WHERE id = ?').run(id).changes > 0;
}

// Todas as linhas de progresso, já com nome e e-mail do dono.
export function listAllProgress() {
  return db.prepare(
    `SELECT p.user_id, u.name, u.email, p.module_id, p.practice_correct, p.practice_total,
            p.exam_score, p.exam_total, p.passed, p.updated_at
       FROM progress p
       JOIN users u ON u.id = p.user_id
      ORDER BY p.user_id, p.module_id`,
  ).all();
}

export function deleteProgress(userId, moduleId) {
  return db
    .prepare('DELETE FROM progress WHERE user_id = ? AND module_id = ?')
    .run(userId, moduleId).changes > 0;
}
