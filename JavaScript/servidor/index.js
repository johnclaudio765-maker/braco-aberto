import app from './app.js';
import { ready, dbMode } from './db/index.js';
import { getCurriculum } from './curriculum/index.js';

/* Entrada do servidor local (`npm start`). No Netlify quem atende é a função
   netlify/functions/api.js, que usa o mesmo app. */

const port = Number(process.env.PORT ?? 4173) || 4173;
const host = process.env.HOST ?? '127.0.0.1';

// Garante o schema (CREATE TABLE IF NOT EXISTS) antes de aceitar requisições.
await ready();

app.listen(port, host, () => {
  const totals = getCurriculum().totals;
  console.log(
    `Braço Aberto em http://${host}:${port} — ${totals.modules} módulos, ${totals.exercises} exercícios, ` +
      `${totals.examQuestions} questões de prova — banco: ${dbMode}`,
  );
});
