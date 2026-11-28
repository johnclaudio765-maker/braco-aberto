import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  getCurriculum,
  findModule,
  findExercise,
  findExam,
  moduleIds,
  isUnlocked,
  unlockMap,
} from './curriculum/index.js';
import { gradeExercise } from './curriculum/grade.js';
import {
  createSessionCookie,
  clearSessionCookie,
  sessionUserId,
  hashPassword,
  verifyPassword,
  hasAdminSession,
  createAdminCookie,
  clearAdminCookie,
  adminPasswordMatches,
  DEFAULT_ADMIN_PASSWORD,
} from './lib/auth.js';
import {
  createUser,
  findUserByEmail,
  findUserById,
  listProgress,
  savePractice,
  saveExam,
  listUsers,
  updateUser,
  deleteUser,
  listAllProgress,
  deleteProgress,
  findProgress,
  setUserPassword,
  saveProgressRecord,
  checkpointDatabase,
  dbPath,
} from './db/index.js';
import { assetVersion, versionedImportMap } from './lib/assets.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// src/ é a raiz do site: HTML na raiz, CSS, imagens, código do navegador e do servidor.
const srcDir = path.join(__dirname, '..');
const indexFile = path.join(srcDir, 'index.html');

// O HTML sai com a versão atual de CSS, JS e do import map (cache-busting automático).
function renderShell() {
  const version = assetVersion(srcDir);
  return fs.readFileSync(indexFile, 'utf8')
    .replaceAll('{{v}}', version)
    .replace('{{importmap}}', versionedImportMap(srcDir, version));
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '128kb' }));

/* ------------------------------------------------------------------ */
/* Sessão                                                              */
/* ------------------------------------------------------------------ */

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    instrument: user.instrument,
    church: user.church,
    email: user.email,
  };
}

function requireAuth(req, res, next) {
  const id = sessionUserId(req);
  const user = id ? findUserById(id) : null;
  if (!user) {
    return res.status(401).json({ error: 'unauthorized', message: 'Entre na sua conta para acessar o conteúdo.' });
  }
  req.user = user;
  return next();
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

/* ------------------------------------------------------------------ */
/* Cadastro e login                                                    */
/* ------------------------------------------------------------------ */

app.post('/api/auth/register', (req, res) => {
  const body = req.body ?? {};
  const name = String(body.name ?? '').trim();
  const instrument = String(body.instrument ?? '').trim();
  const church = String(body.church ?? '').trim();
  const email = String(body.email ?? '').trim().toLowerCase();
  const password = String(body.password ?? '');

  const errors = {};
  if (name.length < 2) errors.name = 'Informe seu nome completo.';
  if (instrument.length < 2) errors.instrument = 'Escolha seu instrumento.';
  if (church.length < 2) errors.church = 'Informe o nome da igreja.';
  if (!EMAIL_RE.test(email)) errors.email = 'Informe um e-mail válido.';
  if (password.length < 8) errors.password = 'A senha precisa de pelo menos 8 caracteres.';
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'invalid_fields', message: 'Confira os campos destacados.', errors });
  }
  if (findUserByEmail(email)) {
    return res.status(409).json({
      error: 'email_taken',
      message: 'Este e-mail já está cadastrado. Faça login.',
      errors: { email: 'E-mail já cadastrado.' },
    });
  }

  const user = createUser({ name, instrument, church, email, passwordHash: hashPassword(password) });
  res.setHeader('Set-Cookie', createSessionCookie(user.id));
  res.status(201).json({ user: publicUser(user), progress: {}, unlocks: unlockMap({}) });
});

app.post('/api/auth/login', (req, res) => {
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  const password = String(req.body?.password ?? '');
  const user = findUserByEmail(email);
  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'bad_credentials', message: 'E-mail ou senha incorretos.' });
  }
  res.setHeader('Set-Cookie', createSessionCookie(user.id));
  const progress = listProgress(user.id);
  res.json({ user: publicUser(user), progress, unlocks: unlockMap(progress) });
});

app.post('/api/auth/logout', (_req, res) => {
  res.setHeader('Set-Cookie', clearSessionCookie());
  res.json({ ok: true });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  const progress = listProgress(req.user.id);
  res.set('Cache-Control', 'no-store');
  res.json({ user: publicUser(req.user), progress, unlocks: unlockMap(progress) });
});

/* ------------------------------------------------------------------ */
/* Conteúdo                                                            */
/* ------------------------------------------------------------------ */

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, modules: moduleIds().length });
});

app.get('/api/curriculum', requireAuth, (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json(getCurriculum());
});

app.get('/api/progress', requireAuth, (req, res) => {
  const progress = listProgress(req.user.id);
  res.set('Cache-Control', 'no-store');
  res.json({ progress, unlocks: unlockMap(progress) });
});

app.post('/api/check', requireAuth, (req, res) => {
  const { moduleId, exerciseId, response } = req.body ?? {};
  if (typeof moduleId !== 'string' || typeof exerciseId !== 'string') {
    return res.status(400).json({ error: 'invalid_request', message: 'Informe módulo e exercício.' });
  }
  const exercise = findExercise(moduleId, exerciseId);
  if (!exercise) {
    return res.status(404).json({ error: 'exercise_not_found', message: 'Exercício inexistente.' });
  }
  res.json({ correct: gradeExercise(exercise, response), explanation: exercise.explain ?? null });
});

app.put('/api/practice', requireAuth, (req, res) => {
  const { moduleId, correct, total } = req.body ?? {};
  const module = findModule(String(moduleId ?? ''));
  if (!module) return res.status(404).json({ error: 'module_not_found', message: 'Módulo inexistente.' });
  const right = Number(correct);
  const all = Number(total);
  if (!Number.isFinite(right) || !Number.isFinite(all) || right < 0 || all <= 0 || right > all) {
    return res.status(400).json({ error: 'invalid_score', message: 'Placar inválido.' });
  }
  savePractice(req.user.id, module.id, Math.round(right), Math.round(all));
  res.json({ progress: listProgress(req.user.id) });
});

/* ------------------------------------------------------------------ */
/* Prova do módulo                                                     */
/* ------------------------------------------------------------------ */

app.post('/api/exam/submit', requireAuth, (req, res) => {
  const moduleId = String(req.body?.moduleId ?? '');
  const answers = req.body?.answers ?? {};
  const module = findModule(moduleId);
  if (!module) return res.status(404).json({ error: 'module_not_found', message: 'Módulo inexistente.' });

  const progress = listProgress(req.user.id);
  if (!isUnlocked(moduleId, progress)) {
    return res.status(403).json({
      error: 'locked',
      message: 'Conclua e seja aprovado no módulo anterior para liberar esta prova.',
    });
  }

  const exam = findExam(moduleId);
  if (!exam) return res.status(404).json({ error: 'exam_not_found', message: 'Prova inexistente.' });

  const results = exam.map((question) => {
    const given = answers[question.id];
    const correct = Number(given) === question.answer;
    return {
      id: question.id,
      given: Number.isFinite(Number(given)) ? Number(given) : null,
      correct,
      answer: question.answer,
      explain: question.explain ?? null,
    };
  });

  const score = results.filter((item) => item.correct).length;
  const total = exam.length;
  const passScore = Math.ceil(total * 0.7);
  const passed = score >= passScore;

  saveExam(req.user.id, moduleId, score, total);
  const updated = listProgress(req.user.id);

  res.json({
    score,
    total,
    passScore,
    passed,
    results,
    progress: updated,
    unlocks: unlockMap(updated),
  });
});

/* ------------------------------------------------------------------ */
/* Administração                                                       */
/* ------------------------------------------------------------------ */

// O painel é protegido por SENHA: variável ADMIN_PASSWORD no servidor. Sem ela,
// vale a senha temporária DEFAULT_ADMIN_PASSWORD (definida em lib/auth.js).
// A sessão administrativa é um cookie assinado com o mesmo HMAC do login.
if (!process.env.ADMIN_PASSWORD) {
  console.warn(
    `[admin] ADMIN_PASSWORD não definida — usando a senha temporária "${DEFAULT_ADMIN_PASSWORD}". ` +
      'Defina a variável antes de deixar o site no ar.',
  );
}

function requireAdmin(req, res, next) {
  if (!hasAdminSession(req)) {
    return res.status(401).json({
      error: 'unauthorized',
      message: 'Informe a senha do painel administrativo para continuar.',
    });
  }
  return next();
}

// Diz se o navegador já tem sessão de administrador (o painel usa isso para
// decidir entre o formulário de senha e as tabelas). Nunca exige a senha aqui.
app.get('/api/admin/session', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ authenticated: hasAdminSession(req) });
});

app.post('/api/admin/login', (req, res) => {
  if (!adminPasswordMatches(req.body?.password ?? '')) {
    return res.status(401).json({
      error: 'unauthorized',
      message: 'Senha incorreta. Confira ADMIN_PASSWORD no servidor.',
    });
  }
  res.setHeader('Set-Cookie', createAdminCookie());
  res.set('Cache-Control', 'no-store');
  res.json({ ok: true });
});

app.post('/api/admin/logout', (_req, res) => {
  res.setHeader('Set-Cookie', clearAdminCookie());
  res.json({ ok: true });
});

// Lista enxuta do currículo: os seletores do painel funcionam mesmo sem login
// de aluno (o currículo do navegador só carrega com sessão).
app.get('/api/admin/modules', requireAdmin, (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({
    modules: moduleIds().map((id) => ({ id, title: findModule(id).title })),
  });
});

// CSV: ponto e vírgula separa as colunas (padrão do Excel em português) e o
// arquivo começa com BOM para os acentos aparecerem certos.
const CSV_TABLES = {
  users: {
    filename: 'usuarios.csv',
    rows: listUsers,
    columns: [
      ['id', (row) => row.id],
      ['nome', (row) => row.name],
      ['instrumento', (row) => row.instrument],
      ['igreja', (row) => row.church],
      ['email', (row) => row.email],
      ['cadastro', (row) => row.created_at],
      ['modulos_aprovados', (row) => row.passed_modules],
    ],
  },
  progress: {
    filename: 'progresso.csv',
    rows: listAllProgress,
    columns: [
      ['usuario_id', (row) => row.user_id],
      ['nome', (row) => row.name],
      ['email', (row) => row.email],
      ['modulo', (row) => row.module_id],
      ['exercicios_acertos', (row) => row.practice_correct],
      ['exercicios_total', (row) => row.practice_total],
      ['prova_nota', (row) => row.exam_score],
      ['prova_total', (row) => row.exam_total],
      ['aprovado', (row) => (row.passed ? 'sim' : 'nao')],
      ['atualizado', (row) => row.updated_at],
    ],
  },
};

function csvCell(value) {
  const text = String(value ?? '');
  return /[";\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function toCsv(table) {
  const header = table.columns.map(([label]) => label).join(';');
  const lines = table.rows().map((row) => table.columns.map(([, read]) => csvCell(read(row))).join(';'));
  return `\uFEFF${[header, ...lines].join('\r\n')}\r\n`;
}

app.get('/api/admin/users', requireAdmin, (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ users: listUsers() });
});

app.patch('/api/admin/users/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const user = Number.isInteger(id) ? findUserById(id) : null;
  if (!user) return res.status(404).json({ error: 'not_found', message: 'Cadastro inexistente.' });

  const name = String(req.body?.name ?? '').trim();
  const instrument = String(req.body?.instrument ?? '').trim();
  const church = String(req.body?.church ?? '').trim();
  const email = String(req.body?.email ?? '').trim().toLowerCase();

  const errors = {};
  if (name.length < 2) errors.name = 'Informe o nome completo.';
  if (instrument.length < 2) errors.instrument = 'Escolha o instrumento.';
  if (church.length < 2) errors.church = 'Informe o nome da igreja.';
  if (!EMAIL_RE.test(email)) errors.email = 'Informe um e-mail válido.';
  const other = findUserByEmail(email);
  if (other && other.id !== id) errors.email = 'Este e-mail já pertence a outro cadastro.';
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'invalid_fields', message: 'Confira os campos destacados.', errors });
  }

  const updated = updateUser(id, { name, instrument, church, email });
  res.json({ user: publicUser(updated) });
});

app.delete('/api/admin/users/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'invalid_id', message: 'Cadastro inválido.' });
  if (!deleteUser(id)) return res.status(404).json({ error: 'not_found', message: 'Cadastro inexistente.' });
  res.json({ ok: true });
});

app.get('/api/admin/progress', requireAdmin, (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ progress: listAllProgress() });
});

app.delete('/api/admin/progress/:userId/:moduleId', requireAdmin, (req, res) => {
  const userId = Number(req.params.userId);
  if (!Number.isInteger(userId)) return res.status(400).json({ error: 'invalid_id', message: 'Registro inválido.' });
  if (!deleteProgress(userId, req.params.moduleId)) {
    return res.status(404).json({ error: 'not_found', message: 'Registro de progresso inexistente.' });
  }
  res.json({ ok: true });
});

// Redefinir a senha de um usuário manualmente (o painel confirma antes).
app.post('/api/admin/users/:id/password', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const user = Number.isInteger(id) ? findUserById(id) : null;
  if (!user) return res.status(404).json({ error: 'not_found', message: 'Cadastro inexistente.' });

  const password = String(req.body?.password ?? '');
  if (password.length < 8) {
    return res.status(400).json({
      error: 'invalid_fields',
      message: 'A senha precisa ter pelo menos 8 caracteres.',
      errors: { password: 'Use 8 caracteres ou mais.' },
    });
  }
  setUserPassword(id, hashPassword(password));
  res.json({ ok: true });
});

// --- progresso: valores digitados no painel sobrescrevem a linha ---

function readProgressValues(body, current = {}) {
  const pick = (key, fallback) => (body && body[key] !== undefined ? body[key] : fallback);
  const examTotal = Number(pick('examTotal', current.exam_total ?? 10));
  const rawScore = pick('examScore', current.exam_score);
  const examScore = rawScore === null || rawScore === '' || rawScore === undefined ? null : Number(rawScore);
  const practiceTotal = Number(pick('practiceTotal', current.practice_total ?? 0));
  const practiceCorrect = Number(pick('practiceCorrect', current.practice_correct ?? 0));
  const rawPassed = pick('passed', current.passed ?? 0);
  const passed = rawPassed === true || rawPassed === 'sim' || Number(rawPassed) === 1;

  const errors = {};
  if (!Number.isInteger(examTotal) || examTotal < 1 || examTotal > 100) {
    errors.examTotal = 'A prova vale de 1 a 100 pontos.';
  }
  if (examScore !== null && (!Number.isInteger(examScore) || examScore < 0 || examScore > examTotal)) {
    errors.examScore = `A nota fica entre 0 e ${examTotal}.`;
  }
  if (!Number.isInteger(practiceTotal) || practiceTotal < 0 || practiceTotal > 500) {
    errors.practiceTotal = 'Total de exercícios inválido.';
  }
  if (!Number.isInteger(practiceCorrect) || practiceCorrect < 0 || practiceCorrect > practiceTotal) {
    errors.practiceCorrect = 'Os acertos não podem passar do total.';
  }

  return { errors, values: { examTotal, examScore, practiceTotal, practiceCorrect, passed } };
}

app.post('/api/admin/progress', requireAdmin, (req, res) => {
  const userId = Number(req.body?.userId);
  const moduleId = String(req.body?.moduleId ?? '');
  if (!Number.isInteger(userId) || !findUserById(userId)) {
    return res.status(404).json({ error: 'not_found', message: 'Escolha um usuário existente.' });
  }
  if (!moduleIds().includes(moduleId)) {
    return res.status(400).json({ error: 'invalid_module', message: 'Módulo inexistente no currículo.' });
  }
  const { errors, values } = readProgressValues(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'invalid_fields', message: 'Confira os campos destacados.', errors });
  }
  res.status(201).json({ progress: saveProgressRecord({ userId, moduleId, ...values }) });
});

app.patch('/api/admin/progress/:userId/:moduleId', requireAdmin, (req, res) => {
  const userId = Number(req.params.userId);
  const moduleId = decodeURIComponent(req.params.moduleId);
  const current = Number.isInteger(userId) ? findProgress(userId, moduleId) : null;
  if (!current) return res.status(404).json({ error: 'not_found', message: 'Registro de progresso inexistente.' });

  const { errors, values } = readProgressValues(req.body, current);
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'invalid_fields', message: 'Confira os campos destacados.', errors });
  }
  res.json({ progress: saveProgressRecord({ userId, moduleId, ...values }) });
});

// --- exportações ---

// Backup completo em JSON: cadastros (sem senha) + todo o progresso.
app.get('/api/admin/export/json', requireAdmin, (_req, res) => {
  const exportedAt = new Date().toISOString();
  const payload = {
    exportedAt,
    app: 'Braço Aberto',
    users: listUsers(),
    progress: listAllProgress(),
  };
  res.set('Cache-Control', 'no-store');
  res.type('application/json; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="braco-aberto-${exportedAt.slice(0, 10)}.json"`);
  res.send(JSON.stringify(payload, null, 2));
});

// Download do arquivo .sqlite. O checkpoint TRUNCATE roda antes de enviar para
// esvaziar o -wal: o arquivo baixado leva junto tudo o que estava pendente.
app.get('/api/admin/export/sqlite', requireAdmin, (_req, res) => {
  const checkpoint = checkpointDatabase();
  console.log(`[admin] checkpoint do banco antes do download: ${JSON.stringify(checkpoint)}`);
  res.set('Cache-Control', 'no-store');
  res.download(dbPath, 'braco-aberto.sqlite', (error) => {
    if (error && !res.headersSent) {
      res.status(500).json({ error: 'download_failed', message: 'Não foi possível montar o arquivo do banco.' });
    }
  });
});

app.get('/api/admin/export/:table', requireAdmin, (req, res) => {
  const table = CSV_TABLES[req.params.table];
  if (!table) return res.status(404).json({ error: 'not_found', message: 'Exportação inexistente.' });
  res.set('Cache-Control', 'no-store');
  res.type('text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${table.filename}"`);
  res.send(toCsv(table));
});

/* ------------------------------------------------------------------ */
/* Arquivos estáticos                                                  */
/* ------------------------------------------------------------------ */

// /admin é a mesma aplicação do site: o HTML sai daqui e o roteador do
// navegador desenha o painel, que conversa com /api/admin/*.
app.get('/admin', (_req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.type('html').send(renderShell());
});

// Só estas três pastas são públicas. O código do servidor e o SQL nunca são
// servidos: o site inteiro fica em src/, mas o navegador só alcança o que precisa.
app.use('/images', express.static(path.join(srcDir, 'images'), { maxAge: '7d', immutable: true }));
for (const folder of ['css', 'navegador']) {
  app.use(`/${folder}`, express.static(path.join(srcDir, folder), {
    etag: true,
    setHeaders: (res) => res.setHeader('Cache-Control', 'no-cache'),
  }));
}

app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
  res.set('Cache-Control', 'no-cache').type('html').send(renderShell());
});

app.use((req, res) => {
  res.status(404).json({ error: 'not_found', message: 'Rota não encontrada.' });
});

const port = Number(process.env.PORT ?? 4173) || 4173;
const host = process.env.HOST ?? '127.0.0.1';

app.listen(port, host, () => {
  const totals = getCurriculum().totals;
  console.log(
    `Braço Aberto em http://${host}:${port} — ${totals.modules} módulos, ${totals.exercises} exercícios, ${totals.examQuestions} questões de prova`,
  );
});
