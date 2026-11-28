import { api, esc } from '../lib/core.js';

/* Painel do administrador (/admin): protegido por senha, independente do login
   do aluno. Mostra as tabelas users e progress, permite editar, redefinir
   senha, excluir, criar progresso e baixar backup em JSON ou .sqlite.
   Toda a conversa com o banco passa por /api/admin/* (protegidas por cookie). */

let panel = { users: [], progress: [], modules: [] };
// 'local' (arquivo .sqlite) ou 'turso' (nuvem): decide se o botão de baixar o
// arquivo do banco aparece — no Turso não existe arquivo para enviar.
let database = 'local';
let tab = 'users';
// O que está aberto para edição: { kind, id } — kind: user | password |
// progress | new-progress. id é o número do usuário ou "userId|moduleId".
let editing = null;
let flash = '';
let bound = false;

const app = () => document.getElementById('app');
const moduleTitle = (id) => panel.modules.find((item) => item.id === id)?.title ?? 'módulo desconhecido';

export async function renderAdmin() {
  document.title = 'Administração — Braço Aberto';
  const root = app();
  root.innerHTML = '<p class="empty">Carregando painel…</p>';

  let authenticated = false;
  try {
    const session = await api('/api/admin/session');
    authenticated = session.authenticated;
    database = session.database ?? 'local';
  } catch {
    authenticated = false;
  }

  if (!authenticated) return drawGate(root);
  return loadPanel(root);
}

/* ------------------------------------------------------------------ */
/* Senha do painel                                                     */
/* ------------------------------------------------------------------ */

function drawGate(root, message = '') {
  root.innerHTML = `
    <div class="admin-gate">
      <form class="admin-gate__card" id="admin-login">
        <p class="kicker">Braço Aberto</p>
        <h1>Área administrativa</h1>
        <p class="admin-gate__lede">Digite a senha do painel. Ela fica na variável <code>ADMIN_PASSWORD</code> do servidor.</p>
        ${message ? `<p class="form-error" role="alert">${esc(message)}</p>` : ''}
        <label class="admin-gate__field" for="admin-password">Senha</label>
        <input class="input" id="admin-password" name="password" type="password" autocomplete="current-password" required>
        <button class="btn" type="submit">Entrar no painel</button>
        <p class="admin-gate__back"><a href="#/">Voltar para o site</a></p>
      </form>
    </div>`;

  const form = document.getElementById('admin-login');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = form.querySelector('button');
    button.disabled = true;
    button.textContent = 'Verificando…';
    try {
      await api('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ password: form.querySelector('input').value }),
      });
      flash = '';
      await renderAdmin();
    } catch (error) {
      drawGate(root, error.message);
    }
  });
}

/* ------------------------------------------------------------------ */
/* Dados                                                               */
/* ------------------------------------------------------------------ */

async function loadPanel(root) {
  try {
    const [users, progress, modules] = await Promise.all([
      api('/api/admin/users'),
      api('/api/admin/progress'),
      api('/api/admin/modules'),
    ]);
    panel = { users: users.users, progress: progress.progress, modules: modules.modules };
  } catch (error) {
    root.innerHTML = `
      <div class="admin-gate">
        <div class="admin-gate__card">
          <h1>Não foi possível abrir o painel</h1>
          <p class="admin-gate__lede">${esc(error.message)}</p>
          <p class="admin-gate__back"><a href="/admin">Tentar de novo</a> · <a href="#/">Voltar para o site</a></p>
        </div>
      </div>`;
    return;
  }
  draw();
}

async function refresh() {
  await loadPanel(app());
}

/* ------------------------------------------------------------------ */
/* Tela principal                                                      */
/* ------------------------------------------------------------------ */

function draw() {
  const root = app();
  const { users, progress } = panel;

  root.innerHTML = `
    <div class="admin-page">
      <header class="admin-page__top">
        <div>
          <p class="kicker">Administração</p>
          <h1>Banco de dados</h1>
          <p class="admin-page__sub">${users.length} cadastro(s) · ${progress.length} linha(s) de progresso ·
            <code>${database === 'local' ? 'data/braco-aberto.sqlite' : 'Turso (nuvem)'}</code></p>
        </div>
        <div class="admin-page__tools">
          <a class="btn btn--ghost" href="/api/admin/export/json" download>Exportar JSON</a>
          ${database === 'local'
            ? '<a class="btn btn--ghost" href="/api/admin/export/sqlite" download>Baixar banco (.sqlite)</a>'
            : ''}
          <a class="chip" href="/api/admin/export/users" download>CSV usuários</a>
          <a class="chip" href="/api/admin/export/progress" download>CSV progresso</a>
          <a class="chip" href="#/">Voltar ao site</a>
          <button class="chip" type="button" data-action="logout-admin">Sair do painel</button>
        </div>
      </header>

      ${flash ? `<p class="admin-flash" role="status">${esc(flash)}</p>` : ''}

      <div class="admin-tabs" role="tablist" aria-label="Tabelas do banco">
        <button class="admin-tab${tab === 'users' ? ' is-active' : ''}" type="button" role="tab"
          aria-selected="${tab === 'users'}" data-tab="users">Usuários <span>${users.length}</span></button>
        <button class="admin-tab${tab === 'progress' ? ' is-active' : ''}" type="button" role="tab"
          aria-selected="${tab === 'progress'}" data-tab="progress">Progresso <span>${progress.length}</span></button>
      </div>

      ${tab === 'users' ? usersSection(users) : progressSection(progress)}

      <p class="admin__hint">
        Excluir um usuário apaga também todo o progresso dele. O backup em JSON guarda os cadastros sem as senhas.
        ${database === 'local'
          ? 'O download do <code>.sqlite</code> roda <code>PRAGMA wal_checkpoint(TRUNCATE)</code> antes de enviar o arquivo.'
          : 'O banco está no Turso (nuvem), então não existe arquivo <code>.sqlite</code> para baixar: use o JSON como backup.'}
      </p>
    </div>`;

  bind();
}

function usersSection(users) {
  return `
    <section class="admin-panel" role="tabpanel">
      <div class="admin__bar">
        <h2>Usuários</h2>
        <span class="admin__note">A coluna de senha nunca é exibida — só redefinida.</span>
      </div>
      <div class="admin__scroll">
        <table class="admin-table">
          <thead>
            <tr><th>ID</th><th>Nome</th><th>E-mail</th><th>Igreja</th><th>Instrumento</th><th>Criado em</th><th>Aprovados</th><th>Ações</th></tr>
          </thead>
          <tbody>${users.map(userRow).join('') || emptyRow(8, 'Nenhum cadastro ainda.')}</tbody>
        </table>
      </div>
    </section>`;
}

function userRow(user) {
  if (editing?.kind === 'user' && editing.id === user.id) return userEditRow(user);
  if (editing?.kind === 'password' && editing.id === user.id) return passwordRow(user);

  return `
    <tr data-user="${user.id}">
      <td class="admin-table__num">${user.id}</td>
      <td>${esc(user.name)}</td>
      <td>${esc(user.email)}</td>
      <td>${esc(user.church)}</td>
      <td>${esc(user.instrument)}</td>
      <td class="admin-table__num">${esc(user.created_at)}</td>
      <td class="admin-table__num">${user.passed_modules}</td>
      <td>
        <div class="admin__actions">
          <button class="chip" type="button" data-action="edit-user" data-id="${user.id}">Editar</button>
          <button class="chip" type="button" data-action="password-user" data-id="${user.id}">Redefinir senha</button>
          <button class="chip chip--danger" type="button" data-action="delete-user" data-id="${user.id}">Excluir</button>
        </div>
      </td>
    </tr>`;
}

function userEditRow(user) {
  return `
    <tr class="is-editing"><td colspan="8">
      <form class="admin__form" data-kind="user" data-id="${user.id}">
        <label>Nome completo <input class="input" name="name" value="${esc(user.name)}" required></label>
        <label>E-mail <input class="input" name="email" type="email" value="${esc(user.email)}" required></label>
        <label>Igreja <input class="input" name="church" value="${esc(user.church)}" required></label>
        <label>Instrumento <input class="input" name="instrument" value="${esc(user.instrument)}" required></label>
        <div class="admin__actions">
          <button class="btn" type="submit">Salvar</button>
          <button class="chip" type="button" data-action="cancel">Cancelar</button>
        </div>
      </form>
    </td></tr>`;
}

function passwordRow(user) {
  return `
    <tr class="is-editing"><td colspan="8">
      <form class="admin__form" data-kind="password" data-id="${user.id}">
        <p>Nova senha para <strong>${esc(user.name)}</strong> (${esc(user.email)}).</p>
        <label>Senha <input class="input" name="password" type="password" minlength="8" required autocomplete="new-password" placeholder="pelo menos 8 caracteres"></label>
        <div class="admin__actions">
          <button class="btn" type="submit">Aplicar senha</button>
          <button class="chip" type="button" data-action="cancel">Cancelar</button>
        </div>
      </form>
    </td></tr>`;
}

/* ------------------------------------------------------------------ */
/* Progresso                                                           */
/* ------------------------------------------------------------------ */

function progressSection(rows) {
  return `
    <section class="admin-panel" role="tabpanel">
      <div class="admin__bar">
        <h2>Progresso</h2>
        <button class="btn" type="button" data-action="new-progress">+ Novo registro</button>
      </div>
      ${editing?.kind === 'new-progress' ? newProgressRow() : ''}
      <div class="admin__scroll">
        <table class="admin-table">
          <thead>
            <tr><th>Usuário</th><th>Módulo</th><th>Exercícios</th><th>Prova</th><th>Situação</th><th>Atualizado</th><th>Ações</th></tr>
          </thead>
          <tbody>${rows.map(progressRow).join('') || emptyRow(7, 'Nenhum progresso registrado.')}</tbody>
        </table>
      </div>
    </section>`;
}

function progressRow(row) {
  const key = `${row.user_id}|${row.module_id}`;
  if (editing?.kind === 'progress' && editing.id === key) {
    return `
      <tr class="is-editing"><td colspan="7">
        <form class="admin__form" data-kind="progress" data-user="${row.user_id}" data-module="${esc(row.module_id)}">
          <p><strong>${esc(row.name)}</strong> · módulo ${esc(row.module_id)} — ${esc(moduleTitle(row.module_id))}</p>
          ${progressFields(row)}
          <div class="admin__actions">
            <button class="btn" type="submit">Salvar</button>
            <button class="chip" type="button" data-action="cancel">Cancelar</button>
          </div>
        </form>
      </td></tr>`;
  }

  return `
    <tr>
      <td>${esc(row.name)}<br><span class="admin-table__num">${esc(row.email)}</span></td>
      <td><span class="admin-table__num">${esc(row.module_id)}</span> ${esc(moduleTitle(row.module_id))}</td>
      <td class="admin-table__num">${row.practice_correct}/${row.practice_total}</td>
      <td class="admin-table__num">${row.exam_score == null ? '—' : `${row.exam_score}/${row.exam_total}`}</td>
      <td><span class="tag${row.passed ? ' tag--ok' : ''}">${row.passed ? 'aprovado' : 'pendente'}</span></td>
      <td class="admin-table__num">${esc(row.updated_at)}</td>
      <td>
        <div class="admin__actions">
          <button class="chip" type="button" data-action="edit-progress" data-key="${key}">Editar</button>
          <button class="chip chip--danger" type="button" data-action="delete-progress"
            data-user="${row.user_id}" data-module="${esc(row.module_id)}">Excluir</button>
        </div>
      </td>
    </tr>`;
}

function newProgressRow() {
  return `
    <div class="admin__new">
      <form class="admin__form" data-kind="new-progress">
        <p><strong>Novo registro de progresso</strong> — escolha o aluno e o módulo.</p>
        <label>Usuário
          <select name="userId" required>
            ${panel.users.map((user) => `<option value="${user.id}">${esc(user.name)} — ${esc(user.email)}</option>`).join('')}
          </select>
        </label>
        <label>Módulo
          <select name="moduleId" required>
            ${panel.modules.map((module) => `<option value="${module.id}">${module.id} — ${esc(module.title)}</option>`).join('')}
          </select>
        </label>
        ${progressFields({ practice_correct: 0, practice_total: 0, exam_score: null, exam_total: 10, passed: 0 })}
        <div class="admin__actions">
          <button class="btn" type="submit">Salvar registro</button>
          <button class="chip" type="button" data-action="cancel">Cancelar</button>
        </div>
      </form>
    </div>`;
}

// Campos comuns dos formulários de progresso (editar e criar usam os mesmos).
function progressFields(row) {
  return `
    <label>Acertos nos exercícios <input class="input" name="practiceCorrect" type="number" min="0" value="${row.practice_correct ?? 0}" required></label>
    <label>Total de exercícios <input class="input" name="practiceTotal" type="number" min="0" value="${row.practice_total ?? 0}" required></label>
    <label>Nota da prova <input class="input" name="examScore" type="number" min="0" placeholder="vazio = sem prova" value="${row.exam_score ?? ''}"></label>
    <label>Total da prova <input class="input" name="examTotal" type="number" min="1" value="${row.exam_total ?? 10}" required></label>
    <label>Situação
      <select name="passed">
        <option value="0"${row.passed ? '' : ' selected'}>pendente</option>
        <option value="1"${row.passed ? ' selected' : ''}>aprovado</option>
      </select>
    </label>`;
}

function emptyRow(columns, text) {
  return `<tr><td colspan="${columns}" class="admin-table__num">${esc(text)}</td></tr>`;
}

/* ------------------------------------------------------------------ */
/* Ações                                                               */
/* ------------------------------------------------------------------ */

function bind() {
  if (bound) return;
  bound = true;
  const root = app();
  root.addEventListener('click', handleClick);
  root.addEventListener('submit', handleSubmit);
}

function redraw() {
  draw();
}

async function handleClick(event) {
  const button = event.target.closest('[data-tab], [data-action]');
  if (!button) return;

  if (button.dataset.tab) {
    tab = button.dataset.tab;
    editing = null;
    flash = '';
    return redraw();
  }

  const { action, id, key, user, module } = button.dataset;
  if (action === 'edit-user') {
    editing = { kind: 'user', id: Number(id) };
    return redraw();
  }
  if (action === 'password-user') {
    editing = { kind: 'password', id: Number(id) };
    return redraw();
  }
  if (action === 'edit-progress') {
    editing = { kind: 'progress', id: key };
    return redraw();
  }
  if (action === 'new-progress') {
    tab = 'progress';
    editing = { kind: 'new-progress' };
    return redraw();
  }
  if (action === 'cancel') {
    editing = null;
    return redraw();
  }
  if (action === 'logout-admin') {
    await api('/api/admin/logout', { method: 'POST' }).catch(() => {});
    editing = null;
    flash = '';
    return renderAdmin();
  }
  if (action === 'delete-user') return removeUser(Number(id));
  if (action === 'delete-progress') return removeProgress(Number(user), module);
}

async function handleSubmit(event) {
  const form = event.target.closest('.admin__form');
  if (!form) return;
  event.preventDefault();

  const data = new FormData(form);
  const payload = {
    practiceCorrect: Number(data.get('practiceCorrect')),
    practiceTotal: Number(data.get('practiceTotal')),
    examScore: data.get('examScore') === '' ? null : Number(data.get('examScore')),
    examTotal: Number(data.get('examTotal')),
    passed: data.get('passed') === '1' ? 1 : 0,
  };

  form.querySelectorAll('.form-error').forEach((node) => node.remove());
  const button = form.querySelector('button[type="submit"]');
  if (button) button.disabled = true;

  try {
    if (form.dataset.kind === 'user') {
      await api(`/api/admin/users/${form.dataset.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          church: data.get('church'),
          instrument: data.get('instrument'),
        }),
      });
      editing = null;
      flash = 'Cadastro atualizado.';
    }

    if (form.dataset.kind === 'password') {
      await api(`/api/admin/users/${form.dataset.id}/password`, {
        method: 'POST',
        body: JSON.stringify({ password: data.get('password') }),
      });
      editing = null;
      flash = 'Senha redefinida. A pessoa já pode entrar com a senha nova.';
    }

    if (form.dataset.kind === 'progress') {
      await api(`/api/admin/progress/${form.dataset.user}/${encodeURIComponent(form.dataset.module)}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
      editing = null;
      flash = 'Progresso atualizado.';
    }

    if (form.dataset.kind === 'new-progress') {
      await api('/api/admin/progress', {
        method: 'POST',
        body: JSON.stringify({ ...payload, userId: Number(data.get('userId')), moduleId: data.get('moduleId') }),
      });
      editing = null;
      flash = 'Registro de progresso criado.';
    }

    await refresh();
  } catch (error) {
    if (button) button.disabled = false;
    showError(form, error);
  }
}

function showError(form, error) {
  const fields = Object.values(error.data?.errors ?? {});
  const box = document.createElement('p');
  box.className = 'form-error';
  box.setAttribute('role', 'alert');
  box.textContent = fields.length ? fields.join(' ') : error.message;
  form.append(box);
}

async function removeUser(id) {
  const user = panel.users.find((item) => item.id === id);
  if (!confirm(`Excluir o cadastro de ${user?.name ?? id}? Todo o progresso dessa pessoa será apagado.`)) return;
  try {
    await api(`/api/admin/users/${id}`, { method: 'DELETE' });
    editing = null;
    flash = 'Cadastro excluído.';
    await refresh();
  } catch (error) {
    alert(error.message);
  }
}

async function removeProgress(userId, moduleId) {
  if (!confirm(`Apagar o progresso de ${moduleId} desse usuário?`)) return;
  try {
    await api(`/api/admin/progress/${userId}/${encodeURIComponent(moduleId)}`, { method: 'DELETE' });
    editing = null;
    flash = 'Registro de progresso excluído.';
    await refresh();
  } catch (error) {
    alert(error.message);
  }
}
