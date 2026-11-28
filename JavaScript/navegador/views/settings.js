import { api, clearFieldErrors, esc, showFieldErrors, state } from '../lib/core.js';
import { refreshRailUser, setTopbar } from './chrome.js';

/* Configurações da conta: o aluno troca a própria senha (sem depender do
   administrador) e encontra o atalho da área administrativa. */

export function renderSettings() {
  document.title = 'Configurações — Braço Aberto';

  document.getElementById('conteudo').innerHTML = `
    <div class="settings">
      <header class="settings__head">
        <p class="kicker">Sua conta</p>
        <h1>Configurações</h1>
        <p class="settings__lede">Sua foto e sua biografia, a senha, o atendimento pelo WhatsApp e o painel administrativo.</p>
      </header>

      <section class="settings__card" id="perfil">
        <h2>Perfil</h2>
        <p class="settings__note">A foto aparece no alto da trilha, junto do seu nome. A biografia é curta — serve para você se apresentar.</p>

        <form class="settings__form" id="profile-form" novalidate>
          <div class="profile__photo">
            <div class="profile__avatar" id="profile-avatar" aria-hidden="true"></div>
            <div class="profile__photo-actions">
              <label class="btn btn--ghost" for="avatar-input">Escolher foto</label>
              <input class="profile__file" id="avatar-input" name="avatar" type="file" accept="image/png,image/jpeg,image/webp">
              <button class="btn btn--ghost" type="button" id="avatar-remove">Remover foto</button>
            </div>
          </div>
          <p class="settings__hint">PNG, JPEG ou WebP. A imagem é reduzida no seu navegador antes de subir.</p>
          <span class="field-error" data-error-for="avatar"></span>

          <div class="field-group">
            <label for="bio">Biografia breve</label>
            <textarea class="input" id="bio" name="bio" rows="3" maxlength="300"
              placeholder="Quem você é, onde toca, o que quer aprender…">${esc(state.user?.bio ?? '')}</textarea>
            <span class="settings__hint"><span id="bio-count">0</span>/300 caracteres</span>
            <span class="field-error" data-error-for="bio"></span>
          </div>

          <div class="settings__actions">
            <button class="btn" type="submit">Salvar perfil</button>
          </div>
          <div id="profile-status" role="status"></div>
        </form>
      </section>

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
  bindProfileForm();
  bindPasswordForm();
  mountAdminAccess();
}

/* ------------------------------------------------------------------ */
/* Perfil: foto e biografia                                            */
/* ------------------------------------------------------------------ */

// A foto fica como data URL (já reduzida): o servidor só grava o texto.
let pendingAvatar = state.user?.avatar ?? '';

function paintAvatar(value) {
  const box = document.getElementById('profile-avatar');
  if (!box) return;
  box.style.backgroundImage = value ? `url("${value}")` : '';
  box.classList.toggle('profile__avatar--empty', !value);
  box.textContent = value ? '' : String(state.user?.name ?? '?').trim().charAt(0).toUpperCase();
}

// Reduz a imagem escolhida para no máximo 480 px no maior lado, em JPEG: a
// conta no Turso guarda texto, então a foto precisa chegar pequena.
function fileToAvatar(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem.'));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error('O arquivo escolhido não é uma imagem válida.'));
      image.onload = () => {
        const max = 480;
        const scale = Math.min(1, max / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function bindProfileForm() {
  const form = document.getElementById('profile-form');
  const input = document.getElementById('avatar-input');
  const status = document.getElementById('profile-status');
  const bio = document.getElementById('bio');
  const counter = document.getElementById('bio-count');
  if (!form) return;

  paintAvatar(pendingAvatar);
  counter.textContent = String(bio.value.length);
  bio.addEventListener('input', () => { counter.textContent = String(bio.value.length); });

  input.addEventListener('change', async () => {
    const file = input.files?.[0];
    if (!file) return;
    clearFieldErrors(form);
    status.innerHTML = '';
    try {
      pendingAvatar = await fileToAvatar(file);
      paintAvatar(pendingAvatar);
    } catch (error) {
      showFieldErrors(form, { avatar: error.message });
    } finally {
      input.value = '';
    }
  });

  document.getElementById('avatar-remove').addEventListener('click', () => {
    pendingAvatar = '';
    paintAvatar('');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFieldErrors(form);
    status.innerHTML = '';

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Salvando…';
    try {
      const result = await api('/api/auth/profile', {
        method: 'POST',
        body: JSON.stringify({ avatar: pendingAvatar, bio: bio.value }),
      });
      state.user = { ...state.user, ...(result.user ?? {}) };
      pendingAvatar = state.user.avatar ?? '';
      paintAvatar(pendingAvatar);
      refreshRailUser();
      status.innerHTML = `<p class="settings__ok" role="status">${esc(result.message ?? 'Perfil atualizado.')}</p>`;
    } catch (error) {
      showFieldErrors(form, error.data?.errors ?? {});
      status.innerHTML = `<p class="form-error" role="alert">${esc(error.message)}</p>`;
    } finally {
      button.disabled = false;
      button.textContent = 'Salvar perfil';
    }
  });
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
