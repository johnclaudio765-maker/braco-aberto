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
