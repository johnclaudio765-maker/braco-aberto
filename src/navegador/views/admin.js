import { api, esc, INSTRUMENTS, moduleById } from '../lib/core.js';
import { setTopbar } from './chrome.js';

/* Painel do administrador: lista os registros do banco, permite editar e
   excluir cadastros, apagar linhas de progresso e baixar tudo em CSV.
   Quem não está na lista ADMIN_EMAILS do servidor recebe 403 e vê o aviso. */

let current = { users: [], progress: [] };

export async function renderAdmin() {
  const main = document.getElementById('conteudo');
  document.title = 'Painel administrativo — Braço Aberto';
  setTopbar('Painel administrativo');
  main.innerHTML = '<p class="empty">Carregando registros…</p>';

  try {
    const [users, progress] = await Promise.all([api('/api/admin/users'), api('/api/admin/progress')]);
    current = { users: users.users, progress: progress.progress };
  } catch (error) {
    main.innerHTML = `
      <div class="admin__message">
        <h1>Painel administrativo</h1>
        <p>${esc(error.message)}</p>
        <p><a href="#/">Voltar para a trilha</a></p>
      </div>`;
    return;
  }

  draw();
}

function draw() {
  const main = document.getElementById('conteudo');
  const { users, progress } = current;

  main.innerHTML = `
    <section class="admin" id="admin">
      <header class="module-head">
        <p class="kicker">Administração</p>
        <h1>Registros do banco</h1>
        <p class="module-head__tag">Tudo o que está gravado em <code>data/braco-aberto.sqlite</code>: ${users.length} cadastro(s) e ${progress.length} linha(s) de progresso.</p>
      </header>

      <div class="admin__bar">
        <h2>Usuários <span class="admin__count">${users.length}</span></h2>
        <a class="btn btn--ghost" href="/api/admin/export/users" download>Exportar CSV</a>
      </div>

      <div class="admin__scroll">
        <table class="admin-table">
          <thead>
            <tr><th>#</th><th>Nome</th><th>Igreja</th><th>Instrumento</th><th>E-mail</th><th>Cadastro</th><th>Aprovados</th><th>Ações</th></tr>
          </thead>
          <tbody>${users.map(userRow).join('') || emptyRow(8, 'Nenhum cadastro ainda.')}</tbody>
        </table>
      </div>

      <div class="admin__bar">
        <h2>Progresso <span class="admin__count">${progress.length}</span></h2>
        <a class="btn btn--ghost" href="/api/admin/export/progress" download>Exportar CSV</a>
      </div>

      <div class="admin__scroll">
        <table class="admin-table">
          <thead>
            <tr><th>Usuário</th><th>Módulo</th><th>Exercícios</th><th>Prova</th><th>Situação</th><th>Atualizado</th><th>Ações</th></tr>
          </thead>
          <tbody>${progress.map(progressRow).join('') || emptyRow(7, 'Nenhum progresso registrado.')}</tbody>
        </table>
      </div>

      <p class="admin__hint">Dica: apagar o progresso de um módulo faz o aluno refazer aquela etapa. Apagar o cadastro remove também todo o progresso da pessoa. O CSV abre no Excel (colunas separadas por ponto e vírgula).</p>
    </section>`;

  const section = document.getElementById('admin');

  section.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const { action, id, user, module } = button.dataset;
    if (action === 'edit') return startEdit(id);
    if (action === 'cancel') return draw();
    if (action === 'delete-user') return removeUser(id);
    if (action === 'delete-progress') return removeProgress(user, module);
  });

  section.addEventListener('submit', (event) => {
    const form = event.target.closest('.admin__form');
    if (!form) return;
    event.preventDefault();
    saveUser(form);
  });
}

function userRow(user) {
  return `
    <tr data-user="${user.id}">
      <td class="admin-table__num">${user.id}</td>
      <td>${esc(user.name)}</td>
      <td>${esc(user.church)}</td>
      <td>${esc(user.instrument)}</td>
      <td>${esc(user.email)}</td>
      <td class="admin-table__num">${esc(user.created_at)}</td>
      <td class="admin-table__num">${user.passed_modules}</td>
      <td>
        <div class="admin__actions">
          <button class="chip" type="button" data-action="edit" data-id="${user.id}">Editar</button>
          <button class="chip chip--danger" type="button" data-action="delete-user" data-id="${user.id}">Excluir</button>
        </div>
      </td>
    </tr>`;
}

function progressRow(row) {
  const module = moduleById(row.module_id);
  const exam = row.exam_score == null ? '—' : `${row.exam_score}/${row.exam_total}`;
  return `
    <tr>
      <td>${esc(row.name)}<br><span class="admin-table__num">${esc(row.email)}</span></td>
      <td>${esc(row.module_id)} · ${esc(module?.title ?? 'módulo')}</td>
      <td class="admin-table__num">${row.practice_correct}/${row.practice_total}</td>
      <td class="admin-table__num">${exam}</td>
      <td class="admin-table__num">${row.passed ? 'aprovado' : 'pendente'}</td>
      <td class="admin-table__num">${esc(row.updated_at)}</td>
      <td>
        <div class="admin__actions">
          <button class="chip chip--danger" type="button" data-action="delete-progress" data-user="${row.user_id}" data-module="${esc(row.module_id)}">Excluir</button>
        </div>
      </td>
    </tr>`;
}

function emptyRow(columns, text) {
  return `<tr><td colspan="${columns}" class="admin-table__num">${esc(text)}</td></tr>`;
}

function startEdit(id) {
  const user = current.users.find((item) => String(item.id) === String(id));
  const row = document.querySelector(`tr[data-user="${id}"]`);
  if (!user || !row) return;

  row.innerHTML = `
    <td colspan="8">
      <form class="admin__form" data-id="${user.id}">
        <label>Nome completo <input class="input" name="name" value="${esc(user.name)}" required></label>
        <label>Igreja <input class="input" name="church" value="${esc(user.church)}" required></label>
        <label>Instrumento
          <select name="instrument">
            ${INSTRUMENTS.map((item) => `<option${item === user.instrument ? ' selected' : ''}>${esc(item)}</option>`).join('')}
          </select>
        </label>
        <label>E-mail <input class="input" name="email" type="email" value="${esc(user.email)}" required></label>
        <div class="admin__actions">
          <button class="btn" type="submit">Salvar</button>
          <button class="chip" type="button" data-action="cancel">Cancelar</button>
        </div>
      </form>
    </td>`;
  row.classList.add('is-editing');
  row.querySelector('input')?.focus();
}

async function saveUser(form) {
  const id = form.dataset.id;
  const data = Object.fromEntries(new FormData(form).entries());
  form.querySelectorAll('.field-error, .form-error').forEach((node) => node.remove());
  try {
    await api(`/api/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(data) });
    await renderAdmin();
  } catch (error) {
    const box = document.createElement('p');
    box.className = 'form-error';
    const fields = Object.values(error.data?.errors ?? {});
    box.textContent = fields.length ? fields.join(' ') : error.message;
    form.append(box);
  }
}

async function removeUser(id) {
  const user = current.users.find((item) => String(item.id) === String(id));
  if (!confirm(`Excluir o cadastro de ${user?.name ?? id}? Todo o progresso dessa pessoa será apagado.`)) return;
  try {
    await api(`/api/admin/users/${id}`, { method: 'DELETE' });
    await renderAdmin();
  } catch (error) {
    alert(error.message);
  }
}

async function removeProgress(userId, moduleId) {
  if (!confirm(`Apagar o progresso do módulo ${moduleId} desse usuário?`)) return;
  try {
    await api(`/api/admin/progress/${userId}/${encodeURIComponent(moduleId)}`, { method: 'DELETE' });
    await renderAdmin();
  } catch (error) {
    alert(error.message);
  }
}
