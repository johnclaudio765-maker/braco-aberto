import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { db, ready, dbMode, dbPath } from '../src/servidor/db/index.js';

/* Migração única: copia os cadastros e o progresso do banco local
   (data/braco-aberto.sqlite) para o Turso configurado no .env.

   Rodar com: npm run migrate:turso
   É idempotente: usuários que já existem (mesmo id) são ignorados e as linhas de
   progresso são atualizadas. Serve também como backup restaurável. */

if (dbMode !== 'turso') {
  console.error('Defina TURSO_DATABASE_URL e TURSO_AUTH_TOKEN (no .env) antes de migrar.');
  process.exit(1);
}

if (!fs.existsSync(dbPath)) {
  console.error(`Não encontrei ${dbPath} — não há banco local para migrar.`);
  process.exit(1);
}

await ready();

const local = new DatabaseSync(dbPath, { readOnly: true });
const users = local.prepare('SELECT id, name, instrument, church, email, password_hash, created_at FROM users').all();
const progress = local.prepare(
  `SELECT user_id, module_id, practice_correct, practice_total, exam_score, exam_total, passed, updated_at
     FROM progress`,
).all();
local.close();

for (const user of users) {
  await db.execute({
    sql: `INSERT OR IGNORE INTO users (id, name, instrument, church, email, password_hash, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [user.id, user.name, user.instrument, user.church, user.email, user.password_hash, user.created_at],
  });
}

for (const row of progress) {
  await db.execute({
    sql: `INSERT INTO progress
            (user_id, module_id, practice_correct, practice_total, exam_score, exam_total, passed, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(user_id, module_id) DO UPDATE SET
            practice_correct = excluded.practice_correct,
            practice_total   = excluded.practice_total,
            exam_score       = excluded.exam_score,
            exam_total       = excluded.exam_total,
            passed           = excluded.passed,
            updated_at       = excluded.updated_at`,
    args: [
      row.user_id,
      row.module_id,
      row.practice_correct,
      row.practice_total,
      row.exam_score,
      row.exam_total,
      row.passed,
      row.updated_at,
    ],
  });
}

const counts = await db.execute('SELECT (SELECT COUNT(*) FROM users) AS u, (SELECT COUNT(*) FROM progress) AS p');
const { u, p } = counts.rows[0];
console.log(`Migração concluída — ${users.length} cadastro(s) e ${progress.length} linha(s) enviados. Turso agora tem ${u} usuário(s) e ${p} registro(s) de progresso.`);
