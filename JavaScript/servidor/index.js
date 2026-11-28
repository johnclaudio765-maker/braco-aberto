import app from './app.js';
import { ready, dbMode } from './db/index.js';
import { getCurriculum } from './curriculum/index.js';

/* Entrada do servidor local (`npm start`). No Netlify quem atende é a função
   netlify/functions/api.js, que usa o mesmo app. */

const port = Number(process.env.PORT ?? 4173) || 4173;
const host = process.env.HOST ?? '127.0.0.1';

// Garante o schema (CREATE TABLE IF NOT EXISTS) antes de aceitar requisições.
try {
  await ready();
} catch (error) {
  console.error('[servidor] não foi possível preparar o banco:', error?.message ?? error);
  process.exit(1);
}

const server = app.listen(port, host, () => {
  const totals = getCurriculum().totals;
  console.log(
    `Braço Aberto em http://${host}:${port} — ${totals.modules} módulos, ${totals.exercises} exercícios, ` +
      `${totals.examQuestions} questões de prova — banco: ${dbMode}`,
  );
});

// Falhas de inicialização viram uma mensagem legível em vez de um stack trace.
// A porta ocupada é o caso mais comum: outra instância do site já está no ar.
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(
      `[servidor] A porta ${port} já está em uso — provavelmente outra instância do Braço Aberto ` +
        `está rodando. Feche a outra ou use PORT=outra_porta npm start.`,
    );
  } else if (error.code === 'EACCES') {
    console.error(`[servidor] Sem permissão para usar a porta ${port}. Escolha outra com PORT=...`);
  } else {
    console.error('[servidor] falhou ao iniciar:', error);
  }
  process.exit(1);
});
