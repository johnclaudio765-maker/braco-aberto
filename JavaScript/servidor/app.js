import express from 'express';
import path from 'node:path';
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
  saveUserProfile,
  saveProgressRecord,
  checkpointDatabase,
  dbPath,
  dbMode,
} from './db/index.js';
import { hasFullAccess } from './lib/access.js';
import { renderShell } from './lib/shell.js';
import { rootDir } from './lib/paths.js';

/* Aplicação Express. O servidor local (JavaScript/servidor/index.js) faz listen nela e
   a função do Netlify (netlify/functions/api.js) a embrulha com serverless-http.
   Nada aqui depende de ficar escutando numa porta. */

// rootDir (raiz do projeto, onde ficam HTML/, CSS/, Imagens/, SQL/) vem de
// lib/paths.js: `__dirname` e `import.meta.url` não sobrevivem ao bundle
// CommonJS que o Netlify gera para a função.

const app = express();
app.disable('x-powered-by');
// 1 MB por causa da foto do perfil: o navegador reduz a imagem antes de enviar,
// mas o data URL em base64 ainda ocupa bem mais que o JSON comum da API.
app.use(express.json({ limit: '1mb' }));

// O Express 4 não captura erros de handlers async: este atalho manda a falha
// para o tratador de erros do fim do arquivo em vez de deixar a requisição presa.
const route = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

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
    avatar: user.avatar ?? null,
    bio: user.bio ?? '',
  };
}

const requireAuth = route(async (req, res, next) => {
  const id = sessionUserId(req);
  const user = id ? await findUserById(id) : null;
  if (!user) {
    return res.status(401).json({ error: 'unauthorized', message: 'Entre na sua conta para acessar o conteúdo.' });
  }
  req.user = user;
  return next();
});

// Mapa de módulos abertos para um usuário: quem está em FULL_ACCESS_EMAILS
// (ver lib/access.js) recebe todos liberados; os demais seguem a ordem das provas.
const unlocksFor = (user, progress) =>
  unlockMap(progress, { fullAccess: hasFullAccess(user?.email) });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

/* ------------------------------------------------------------------ */
/* Cadastro e login                                                    */
/* ------------------------------------------------------------------ */

app.post('/api/auth/register', route(async (req, res) => {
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
  if (await findUserByEmail(email)) {
    return res.status(409).json({
      error: 'email_taken',
      message: 'Este e-mail já está cadastrado. Faça login.',
      errors: { email: 'E-mail já cadastrado.' },
    });
  }

  const user = await createUser({ name, instrument, church, email, passwordHash: hashPassword(password) });
  res.setHeader('Set-Cookie', createSessionCookie(user.id));
  res.status(201).json({ user: publicUser(user), progress: {}, unlocks: unlocksFor(user, {}) });
}));

app.post('/api/auth/login', route(async (req, res) => {
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  const password = String(req.body?.password ?? '');
  const user = await findUserByEmail(email);
  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'bad_credentials', message: 'E-mail ou senha incorretos.' });
  }
  res.setHeader('Set-Cookie', createSessionCookie(user.id));
  const progress = await listProgress(user.id);
  res.json({ user: publicUser(user), progress, unlocks: unlocksFor(user, progress) });
}));

app.post('/api/auth/logout', (_req, res) => {
  res.setHeader('Set-Cookie', clearSessionCookie());
  res.json({ ok: true });
});

// Responde 200 mesmo sem sessão (user: null): quem só visita o site não
// precisa ver um 401 vermelho no console a cada carregamento.
app.get('/api/auth/me', route(async (req, res) => {
  res.set('Cache-Control', 'no-store');
  const id = sessionUserId(req);
  const user = id ? await findUserById(id) : null;
  if (!user) return res.json({ user: null, progress: {}, unlocks: {} });
  const progress = await listProgress(user.id);
  res.json({ user: publicUser(user), progress, unlocks: unlocksFor(user, progress) });
}));

// Troca de senha pelo próprio aluno: confere a senha atual antes de gravar a
// nova, então ninguém muda a senha de outra pessoa só com o cookie da sessão.
app.post('/api/auth/password', requireAuth, route(async (req, res) => {
  const current = String(req.body?.currentPassword ?? '');
  const next = String(req.body?.newPassword ?? '');
  const confirm = String(req.body?.confirmPassword ?? '');

  const errors = {};
  if (!verifyPassword(current, req.user.password_hash)) {
    errors.currentPassword = 'A senha atual não confere.';
  }
  if (next.length < 8) {
    errors.newPassword = 'A nova senha precisa ter pelo menos 8 caracteres.';
  } else if (next === current) {
    errors.newPassword = 'Escolha uma senha diferente da atual.';
  }
  if (next !== confirm) {
    errors.confirmPassword = 'Repita a nova senha igualzinha.';
  }
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'invalid_fields', message: 'Confira os campos destacados.', errors });
  }

  await setUserPassword(req.user.id, hashPassword(next));
  res.set('Cache-Control', 'no-store');
  res.json({ ok: true, message: 'Senha atualizada. Use a senha nova no próximo acesso.' });
}));

// Mesma troca, feita de fora da conta (tela de login): pede o e-mail e a senha
// atual, então continua exigindo que a pessoa saiba a senha de hoje. A resposta
// é sempre a mesma para e-mail inexistente e senha errada, para não revelar
// quais e-mails estão cadastrados.
app.post('/api/auth/password-change', route(async (req, res) => {
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  const current = String(req.body?.currentPassword ?? '');
  const next = String(req.body?.newPassword ?? '');
  const confirm = String(req.body?.confirmPassword ?? '');

  const errors = {};
  if (!EMAIL_RE.test(email)) errors.email = 'Informe o e-mail da sua conta.';

  const user = errors.email ? null : await findUserByEmail(email);
  if (!errors.email && (!user || !verifyPassword(current, user.password_hash))) {
    errors.currentPassword = 'E-mail ou senha atual não confere.';
  }
  if (next.length < 8) {
    errors.newPassword = 'A nova senha precisa ter pelo menos 8 caracteres.';
  } else if (next === current) {
    errors.newPassword = 'Escolha uma senha diferente da atual.';
  }
  if (next !== confirm) {
    errors.confirmPassword = 'Repita a nova senha igualzinha.';
  }
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'invalid_fields', message: 'Confira os campos destacados.', errors });
  }

  await setUserPassword(user.id, hashPassword(next));
  res.set('Cache-Control', 'no-store');
  res.json({ ok: true, message: 'Senha alterada. Entre com a senha nova.' });
}));

/* ------------------------------------------------------------------ */
/* Perfil: foto e biografia                                            */
/* ------------------------------------------------------------------ */

// A foto chega como data URL já redimensionada no navegador (o servidor não tem
// processamento de imagem). Guardar no banco evita depender de disco, que a
// função do Netlify não tem. O limite é só uma trava de tamanho.
const AVATAR_DATA_RE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/;
const MAX_AVATAR_LENGTH = 700000;
const MAX_BIO_LENGTH = 300;

app.post('/api/auth/profile', requireAuth, route(async (req, res) => {
  const bio = String(req.body?.bio ?? '').trim();
  const avatar = String(req.body?.avatar ?? '').trim();

  const errors = {};
  if (bio.length > MAX_BIO_LENGTH) {
    errors.bio = `A biografia pode ter no máximo ${MAX_BIO_LENGTH} caracteres.`;
  }
  if (avatar && !AVATAR_DATA_RE.test(avatar)) {
    errors.avatar = 'A foto precisa ser uma imagem PNG, JPEG ou WebP.';
  } else if (avatar.length > MAX_AVATAR_LENGTH) {
    errors.avatar = 'A foto ficou grande demais. Escolha outra imagem.';
  }
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'invalid_fields', message: 'Confira os campos destacados.', errors });
  }

  const user = await saveUserProfile(req.user.id, { bio, avatar: avatar || null });
  res.set('Cache-Control', 'no-store');
  res.json({ ok: true, message: 'Perfil atualizado.', user: publicUser(user) });
}));

/* ------------------------------------------------------------------ */
/* Conteúdo                                                            */
/* ------------------------------------------------------------------ */

// O health também denuncia configuração faltando: com `database: "local"` numa
// hospedagem sem disco gravável, contas e progresso não funcionam.
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    modules: moduleIds().length,
    database: dbMode,
    ...(dbMode === 'local'
      ? { warning: 'TURSO_DATABASE_URL ausente: usando arquivo local, que não persiste em hospedagem somente-leitura.' }
      : {}),
  });
});

app.get('/api/curriculum', requireAuth, (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json(getCurriculum());
});

app.get('/api/progress', requireAuth, route(async (req, res) => {
  const progress = await listProgress(req.user.id);
  res.set('Cache-Control', 'no-store');
  res.json({ progress, unlocks: unlocksFor(req.user, progress) });
}));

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

app.put('/api/practice', requireAuth, route(async (req, res) => {
  const { moduleId, correct, total } = req.body ?? {};
  const module = findModule(String(moduleId ?? ''));
  if (!module) return res.status(404).json({ error: 'module_not_found', message: 'Módulo inexistente.' });
  const right = Number(correct);
  const all = Number(total);
  if (!Number.isFinite(right) || !Number.isFinite(all) || right < 0 || all <= 0 || right > all) {
    return res.status(400).json({ error: 'invalid_score', message: 'Placar inválido.' });
  }
  await savePractice(req.user.id, module.id, Math.round(right), Math.round(all));
  res.json({ progress: await listProgress(req.user.id) });
}));

/* ------------------------------------------------------------------ */
/* Prova do módulo                                                     */
/* ------------------------------------------------------------------ */

app.post('/api/exam/submit', requireAuth, route(async (req, res) => {
  const moduleId = String(req.body?.moduleId ?? '');
  const answers = req.body?.answers ?? {};
  const module = findModule(moduleId);
  if (!module) return res.status(404).json({ error: 'module_not_found', message: 'Módulo inexistente.' });

  const progress = await listProgress(req.user.id);
  if (!isUnlocked(moduleId, progress) && !hasFullAccess(req.user.email)) {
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

  await saveExam(req.user.id, moduleId, score, total);
  const updated = await listProgress(req.user.id);

  res.json({
    score,
    total,
    passScore,
    passed,
    results,
    progress: updated,
    unlocks: unlocksFor(req.user, updated),
  });
}));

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
// decidir entre o formulário de senha e as tabelas) e onde o banco está:
// no Turso não existe arquivo .sqlite para baixar.
app.get('/api/admin/session', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ authenticated: hasAdminSession(req), database: dbMode });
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

async function toCsv(table) {
  const rows = await table.rows();
  const header = table.columns.map(([label]) => label).join(';');
  const lines = rows.map((row) => table.columns.map(([, read]) => csvCell(read(row))).join(';'));
  return `\uFEFF${[header, ...lines].join('\r\n')}\r\n`;
}

app.get('/api/admin/users', requireAdmin, route(async (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ users: await listUsers() });
}));

app.patch('/api/admin/users/:id', requireAdmin, route(async (req, res) => {
  const id = Number(req.params.id);
  const user = Number.isInteger(id) ? await findUserById(id) : null;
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
  const other = await findUserByEmail(email);
  if (other && other.id !== id) errors.email = 'Este e-mail já pertence a outro cadastro.';
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'invalid_fields', message: 'Confira os campos destacados.', errors });
  }

  const updated = await updateUser(id, { name, instrument, church, email });
  res.json({ user: publicUser(updated) });
}));

app.delete('/api/admin/users/:id', requireAdmin, route(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'invalid_id', message: 'Cadastro inválido.' });
  if (!(await deleteUser(id))) return res.status(404).json({ error: 'not_found', message: 'Cadastro inexistente.' });
  res.json({ ok: true });
}));

app.get('/api/admin/progress', requireAdmin, route(async (_req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ progress: await listAllProgress() });
}));

app.delete('/api/admin/progress/:userId/:moduleId', requireAdmin, route(async (req, res) => {
  const userId = Number(req.params.userId);
  if (!Number.isInteger(userId)) return res.status(400).json({ error: 'invalid_id', message: 'Registro inválido.' });
  if (!(await deleteProgress(userId, req.params.moduleId))) {
    return res.status(404).json({ error: 'not_found', message: 'Registro de progresso inexistente.' });
  }
  res.json({ ok: true });
}));

// Redefinir a senha de um usuário manualmente (o painel confirma antes).
app.post('/api/admin/users/:id/password', requireAdmin, route(async (req, res) => {
  const id = Number(req.params.id);
  const user = Number.isInteger(id) ? await findUserById(id) : null;
  if (!user) return res.status(404).json({ error: 'not_found', message: 'Cadastro inexistente.' });

  const password = String(req.body?.password ?? '');
  if (password.length < 8) {
    return res.status(400).json({
      error: 'invalid_fields',
      message: 'A senha precisa ter pelo menos 8 caracteres.',
      errors: { password: 'Use 8 caracteres ou mais.' },
    });
  }
  await setUserPassword(id, hashPassword(password));
  res.json({ ok: true });
}));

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

app.post('/api/admin/progress', requireAdmin, route(async (req, res) => {
  const userId = Number(req.body?.userId);
  const moduleId = String(req.body?.moduleId ?? '');
  if (!Number.isInteger(userId) || !(await findUserById(userId))) {
    return res.status(404).json({ error: 'not_found', message: 'Escolha um usuário existente.' });
  }
  if (!moduleIds().includes(moduleId)) {
    return res.status(400).json({ error: 'invalid_module', message: 'Módulo inexistente no currículo.' });
  }
  const { errors, values } = readProgressValues(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'invalid_fields', message: 'Confira os campos destacados.', errors });
  }
  res.status(201).json({ progress: await saveProgressRecord({ userId, moduleId, ...values }) });
}));

app.patch('/api/admin/progress/:userId/:moduleId', requireAdmin, route(async (req, res) => {
  const userId = Number(req.params.userId);
  const moduleId = decodeURIComponent(req.params.moduleId);
  const current = Number.isInteger(userId) ? await findProgress(userId, moduleId) : null;
  if (!current) return res.status(404).json({ error: 'not_found', message: 'Registro de progresso inexistente.' });

  const { errors, values } = readProgressValues(req.body, current);
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: 'invalid_fields', message: 'Confira os campos destacados.', errors });
  }
  res.json({ progress: await saveProgressRecord({ userId, moduleId, ...values }) });
}));

// --- exportações ---

// Backup completo em JSON: cadastros (sem senha) + todo o progresso.
app.get('/api/admin/export/json', requireAdmin, route(async (_req, res) => {
  const exportedAt = new Date().toISOString();
  const payload = {
    exportedAt,
    app: 'Braço Aberto',
    database: dbMode,
    users: await listUsers(),
    progress: await listAllProgress(),
  };
  res.set('Cache-Control', 'no-store');
  res.type('application/json; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="braco-aberto-${exportedAt.slice(0, 10)}.json"`);
  res.send(JSON.stringify(payload, null, 2));
}));

// Download do arquivo .sqlite: só no modo local (o checkpoint TRUNCATE roda
// antes para esvaziar o -wal). Com o banco no Turso não existe arquivo para
// enviar — o painel esconde o botão e o backup oficial é o JSON.
app.get('/api/admin/export/sqlite', requireAdmin, route(async (_req, res) => {
  if (dbMode !== 'local') {
    return res.status(409).json({
      error: 'remote_database',
      message: 'O banco está no Turso (nuvem) e não existe arquivo .sqlite para baixar. Use "Exportar JSON".',
    });
  }
  const checkpoint = await checkpointDatabase();
  console.log(`[admin] checkpoint do banco antes do download: ${JSON.stringify(checkpoint)}`);
  res.set('Cache-Control', 'no-store');
  res.download(dbPath, 'braco-aberto.sqlite', (error) => {
    if (error && !res.headersSent) {
      res.status(500).json({ error: 'download_failed', message: 'Não foi possível montar o arquivo do banco.' });
    }
  });
}));

app.get('/api/admin/export/:table', requireAdmin, route(async (req, res) => {
  const table = CSV_TABLES[req.params.table];
  if (!table) return res.status(404).json({ error: 'not_found', message: 'Exportação inexistente.' });
  res.set('Cache-Control', 'no-store');
  res.type('text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${table.filename}"`);
  res.send(await toCsv(table));
}));

/* ------------------------------------------------------------------ */
/* Arquivos estáticos (servidor local; no Netlify quem serve é o CDN)  */
/* ------------------------------------------------------------------ */

// /admin é a mesma aplicação do site: o HTML sai daqui e o roteador do
// navegador desenha o painel, que conversa com /api/admin/*.
app.get('/admin', (_req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.type('html').send(renderShell());
});

// Só estas três pastas são públicas, e cada uma responde no endereço curto que
// o site já usava (/images, /css, /navegador). O código do servidor e o SQL
// nunca são servidos.
const noCache = {
  etag: true,
  setHeaders: (res) => res.setHeader('Cache-Control', 'no-cache'),
};

app.use('/images', express.static(path.join(rootDir, 'Imagens'), { maxAge: '7d', immutable: true }));
app.use('/css', express.static(path.join(rootDir, 'CSS'), noCache));
app.use('/navegador', express.static(path.join(rootDir, 'JavaScript', 'navegador'), noCache));

app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
  res.set('Cache-Control', 'no-cache').type('html').send(renderShell());
});

app.use((req, res) => {
  res.status(404).json({ error: 'not_found', message: 'Rota não encontrada.' });
});

// Erro de banco tem causa conhecida: o arquivo não abre porque o deploy está
// sem as variáveis do Turso (e sem uma pasta data/ gravável). Um 500 genérico
// escondia isso, então o 503 abaixo diz o que conferir.
function isDatabaseOpenError(error) {
  if (error?.code === 'DATABASE_UNAVAILABLE') return true;
  const text = `${error?.code ?? ''} ${error?.message ?? ''}`;
  return /SQLITE_|unable to open database file|unable to open connection|ConnectionFailed|EROFS|ENOENT/i.test(text);
}

// Tratador de erros: qualquer exceção (inclusive do banco) vira um JSON.
app.use((error, _req, res, _next) => {
  console.error('[erro]', error);
  if (res.headersSent) return;

  if (isDatabaseOpenError(error)) {
    return res.status(503).json({
      error: 'database_unavailable',
      message:
        dbMode === 'local'
          ? 'O banco não está configurado neste servidor: faltam TURSO_DATABASE_URL e TURSO_AUTH_TOKEN nas variáveis de ambiente do Netlify. Sem elas o site tenta um arquivo local, que não existe na hospedagem.'
          : 'Não foi possível abrir o banco no Turso. Confira TURSO_DATABASE_URL e TURSO_AUTH_TOKEN.',
    });
  }

  res.status(500).json({ error: 'server_error', message: 'Algo falhou no servidor. Tente de novo.' });
});

export default app;
