import { api, clearFieldErrors, esc, showFieldErrors } from '../lib/core.js';
import { setTopbar } from './chrome.js';

/* Configurações da conta: o aluno troca a própria senha (sem depender do
   administrador) e encontra o atalho da área administrativa. */

export function renderSettings() {
  document.title = 'Configurações — Braço Aberto';

  document.getElementById('conteudo').innerHTML = `
    <div class="settings">
      <header class="settings__head">
        <p class="kicker">Sua conta</p>
        <h1>Configurações</h1>
        <p class="settings__lede">Troque sua senha, abra o atendimento pelo WhatsApp ou entre no painel administrativo.</p>
      </header>

      <section class="settings__card" id="senha">
        <h2>Alterar senha</h2>
        <p class="settings__note">Você mesmo troca a senha: confirme a atual e escolha a nova. Ela passa a valer já no próximo acesso.</p>

        <form class="settings__form" id="password-form" novalidate>
          <div class="field-group">
            <label for="currentPassword">Senha atual</label>
            <input class="input" id="currentPassword" name="currentPassword" type="password" autocomplete="current-password" required>
            <span class="field-error" data-error-for="currentPassword"></span>
          </div>
          <div class="field-group">
            <label for="newPassword">Nova senha</label>
            <input class="input" id="newPassword" name="newPassword" type="password" autocomplete="new-password" minlength="8" required>
            <span class="field-error" data-error-for="newPassword"></span>
          </div>
          <div class="field-group">
            <label for="confirmPassword">Repita a nova senha</label>
            <input class="input" id="confirmPassword" name="confirmPassword" type="password" autocomplete="new-password" minlength="8" required>
            <span class="field-error" data-error-for="confirmPassword"></span>
          </div>
          <div class="settings__actions">
            <button class="btn" type="submit">Salvar nova senha</button>
          </div>
          <div id="password-status" role="status"></div>
        </form>
      </section>

      <section class="settings__card">
        <h2>Atendimento</h2>
        <p class="settings__note">Problema para entrar, erro na tela ou dúvida sobre o conteúdo? O formulário monta a mensagem e abre a conversa no WhatsApp.</p>
        <div class="settings__actions">
          <a class="btn btn--ghost" href="#/suporte">Falar com o suporte</a>
        </div>
      </section>

      <section class="settings__card settings__card--admin">
        <h2>Acesso administrativo</h2>
        <div id="admin-access"><p class="settings__note">Conferindo o acesso do painel…</p></div>
      </section>
    </div>`;

  setTopbar('Configurações');
  bindPasswordForm();
  mountAdminAccess();
}

/* ------------------------------------------------------------------ */
/* Troca de senha                                                      */
/* ------------------------------------------------------------------ */

function bindPasswordForm() {
  const form = document.getElementById('password-form');
  const status = document.getElementById('password-status');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFieldErrors(form);
    status.innerHTML = '';

    const data = Object.fromEntries(new FormData(form).entries());
    const errors = {};
    if (!data.currentPassword) errors.currentPassword = 'Digite a senha atual.';
    if (String(data.newPassword ?? '').length < 8) errors.newPassword = 'Use pelo menos 8 caracteres.';
    if (data.newPassword !== data.confirmPassword) errors.confirmPassword = 'As duas senhas precisam ser iguais.';
    if (Object.keys(errors).length) return showFieldErrors(form, errors);

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Salvando…';
    try {
      const result = await api('/api/auth/password', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      form.reset();
      status.innerHTML = `<p class="settings__ok" role="status">${esc(result.message ?? 'Senha atualizada.')}</p>`;
    } catch (error) {
      showFieldErrors(form, error.data?.errors ?? {});
      status.innerHTML = `<p class="form-error" role="alert">${esc(error.message)}</p>`;
    } finally {
      button.disabled = false;
      button.textContent = 'Salvar nova senha';
    }
  });
}

/* ------------------------------------------------------------------ */
/* Acesso ao painel /admin                                             */
/* ------------------------------------------------------------------ */

async function mountAdminAccess() {
  const box = document.getElementById('admin-access');
  if (!box) return;

  let authenticated = false;
  try {
    authenticated = Boolean((await api('/api/admin/session')).authenticated);
  } catch {
    authenticated = false;
  }

  if (authenticated) {
    box.innerHTML = `
      <p class="settings__note">Este navegador já está com o painel liberado.</p>
      <div class="settings__actions"><a class="btn" href="/admin">Abrir o painel</a></div>`;
    return;
  }

  box.innerHTML = `
    <p class="settings__note">
      O painel fica em <code>/admin</code> e usa a senha administrativa
      (<code>ADMIN_PASSWORD</code> no servidor), separada da senha do aluno.
    </p>
    <form class="settings__form" id="admin-access-form" novalidate>
      <div class="field-group">
        <label for="adminPassword">Senha administrativa</label>
        <input class="input" id="adminPassword" name="password" type="password" autocomplete="current-password" required>
      </div>
      <div class="settings__actions">
        <button class="btn" type="submit">Entrar no painel</button>
      </div>
      <div id="admin-access-status" role="status"></div>
    </form>`;

  const form = document.getElementById('admin-access-form');
  const status = document.getElementById('admin-access-status');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.innerHTML = '';
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Verificando…';
    try {
      await api('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ password: new FormData(form).get('password') }),
      });
      location.href = '/admin';
    } catch (error) {
      status.innerHTML = `<p class="form-error" role="alert">${esc(error.message)}</p>`;
      button.disabled = false;
      button.textContent = 'Entrar no painel';
    }
  });
}
