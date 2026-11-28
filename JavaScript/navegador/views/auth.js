import { api, app, clearFieldErrors, esc, INSTRUMENTS, showFieldErrors, state, whatsAppUrl } from '../lib/core.js';

// Entrar ou criar conta. Depois do sucesso a página recarrega com a sessão
// já criada, então o boot monta a trilha a partir do servidor.
export function renderAuth(mode = 'login', formError = '', fieldErrors = {}) {
  const isRegister = mode === 'register';
  const values = state.authDraft ?? {};
  document.title = `${isRegister ? 'Criar conta' : 'Entrar'} — Braço Aberto`;

  const field = (name, label, inputHtml) => `
    <div class="field-group">
      <label for="${name}">${label}</label>
      ${inputHtml}
      ${fieldErrors[name] ? `<span class="field-error">${esc(fieldErrors[name])}</span>` : ''}
    </div>`;

  app.innerHTML = `
    <div class="auth">
      <div class="auth__panel">
        <a class="auth__brand" href="#/">
          <span class="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 3v18M9 3v18M14 3v18M19 3v18" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".55"/><circle cx="9" cy="8" r="2.1" fill="currentColor"/><circle cx="14" cy="15" r="2.1" fill="currentColor"/></svg>
          </span>
          <span>Braço Aberto</span>
        </a>

        <h1>${isRegister ? 'Criar sua conta de estudos' : 'Entrar na sua trilha'}</h1>
        <p class="auth__lede">
          ${isRegister
            ? 'O cadastro guarda seu progresso, libera os módulos em ordem e registra as notas das provas.'
            : 'Entre com o e-mail e a senha usados no cadastro para continuar de onde parou.'}
        </p>

        <form class="auth__form" id="auth-form" novalidate>
          ${formError ? `<p class="form-error" role="alert">${esc(formError)}</p>` : ''}
          ${isRegister ? field('name', 'Nome completo', `<input class="input" id="name" name="name" type="text" autocomplete="name" value="${esc(values.name ?? '')}" required>`) : ''}
          ${isRegister ? field('instrument', 'Instrumento', `
            <select id="instrument" name="instrument">
              ${INSTRUMENTS.map((item) => `<option value="${esc(item)}"${values.instrument === item ? ' selected' : ''}>${esc(item)}</option>`).join('')}
            </select>`) : ''}
          ${isRegister ? field('church', 'Nome da igreja', `<input class="input" id="church" name="church" type="text" value="${esc(values.church ?? '')}" required>`) : ''}
          ${field('email', 'E-mail pessoal', `<input class="input" id="email" name="email" type="email" autocomplete="email" value="${esc(values.email ?? '')}" required>`)}
          ${field('password', 'Senha', `<input class="input" id="password" name="password" type="password" autocomplete="${isRegister ? 'new-password' : 'current-password'}" minlength="8" required>`)}
          <button class="btn" type="submit">${isRegister ? 'Criar conta e começar' : 'Entrar'}</button>
        </form>

        <p class="auth__switch">
          ${isRegister
            ? 'Já tem conta? <a href="#/entrar">Entrar</a>'
            : 'Ainda não tem conta? <a href="#/cadastro">Criar cadastro</a>'}
        </p>

        <div class="auth__extras">
          <button class="auth__toggle" type="button" id="toggle-password" aria-expanded="false" aria-controls="password-extra">
            Alterar minha senha
          </button>
          <button class="auth__toggle" type="button" id="toggle-support" aria-expanded="false" aria-controls="support-extra">
            Atendimento pelo WhatsApp
          </button>
        </div>

        <section class="auth__extra" id="password-extra" hidden>
          <h2>Alterar senha pela tela de entrada</h2>
          <p class="auth__extra-lede">
            Confirme o e-mail da conta e a senha atual. A troca não precisa do administrador.
          </p>
          <form class="auth__form" id="password-extra-form" novalidate>
            <div class="field-group">
              <label for="change-email">E-mail da conta</label>
              <input class="input" id="change-email" name="email" type="email" autocomplete="username" value="${esc(values.email ?? '')}" required>
              <span class="field-error" data-error-for="email"></span>
            </div>
            <div class="field-group">
              <label for="change-current">Senha atual</label>
              <input class="input" id="change-current" name="currentPassword" type="password" autocomplete="current-password" required>
              <span class="field-error" data-error-for="currentPassword"></span>
            </div>
            <div class="field-group">
              <label for="change-new">Nova senha</label>
              <input class="input" id="change-new" name="newPassword" type="password" autocomplete="new-password" minlength="8" required>
              <span class="field-error" data-error-for="newPassword"></span>
            </div>
            <div class="field-group">
              <label for="change-confirm">Repita a nova senha</label>
              <input class="input" id="change-confirm" name="confirmPassword" type="password" autocomplete="new-password" minlength="8" required>
              <span class="field-error" data-error-for="confirmPassword"></span>
            </div>
            <button class="btn btn--ghost" type="submit">Salvar nova senha</button>
            <div id="password-extra-status" role="status"></div>
          </form>
        </section>

        <section class="auth__extra" id="support-extra" hidden>
          <h2>Falar com o atendimento</h2>
          <p class="auth__extra-lede">
            Preencha os dados e o WhatsApp abre com a mensagem pronta — você só confirma o envio.
          </p>
          <form class="auth__form" id="support-extra-form" novalidate>
            <div class="field-group">
              <label for="support-nome">Nome</label>
              <input class="input" id="support-nome" name="nome" type="text" autocomplete="name" value="${esc(values.name ?? '')}" required>
              <span class="field-error" data-error-for="nome"></span>
            </div>
            <div class="field-group">
              <label for="support-email">E-mail</label>
              <input class="input" id="support-email" name="email" type="email" autocomplete="email" value="${esc(values.email ?? '')}" required>
              <span class="field-error" data-error-for="supportEmail"></span>
            </div>
            <div class="field-group">
              <label for="support-igreja">Igreja</label>
              <input class="input" id="support-igreja" name="igreja" type="text" value="${esc(values.church ?? '')}" required>
              <span class="field-error" data-error-for="igreja"></span>
            </div>
            <div class="field-group">
              <label for="support-motivo">Motivo do contato</label>
              <textarea class="input" id="support-motivo" name="motivo" rows="4" placeholder="Dúvida no conteúdo, problema para entrar, erro na tela…" required></textarea>
              <span class="field-error" data-error-for="motivo"></span>
            </div>
            <button class="btn btn--ghost" type="submit">Abrir o WhatsApp</button>
            <div id="support-extra-status" role="status"></div>
          </form>
        </section>
      </div>

      <figure class="auth__media">
        <img src="/images/m-1.1.jpg" alt="Mãos afinando um violão acústico">
        <figcaption>Teoria que se vê no braço: 26 módulos, violão interativo e uma prova ao fim de cada um.</figcaption>
      </figure>
    </div>`;

  const form = document.getElementById('auth-form');

  form.addEventListener('input', (event) => {
    state.authDraft = { ...(state.authDraft ?? {}), [event.target.name]: event.target.value };
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const button = form.querySelector('button');
    button.disabled = true;
    button.textContent = isRegister ? 'Criando…' : 'Entrando…';
    try {
      await api(isRegister ? '/api/auth/register' : '/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(isRegister ? data : { email: data.email, password: data.password }),
      });
      state.authDraft = null;
      location.hash = '#/';
      location.reload();
    } catch (error) {
      renderAuth(mode, error.message, error.data?.errors ?? {});
    }
  });

  bindPasswordChange();
  bindSupportForm();
}

/* Mostra/esconde as seções extras abaixo do formulário de entrada. */
function toggleExtra(buttonId, sectionId) {
  const button = document.getElementById(buttonId);
  const section = document.getElementById(sectionId);
  if (!button || !section) return;

  button.addEventListener('click', () => {
    const open = section.hidden;
    section.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (open) section.querySelector('input, textarea')?.focus();
  });
}

/* Troca de senha sem sessão: o servidor confere e-mail + senha atual. */
function bindPasswordChange() {
  toggleExtra('toggle-password', 'password-extra');

  const form = document.getElementById('password-extra-form');
  const status = document.getElementById('password-extra-status');
  if (!form) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearFieldErrors(form);
    status.innerHTML = '';

    const data = Object.fromEntries(new FormData(form).entries());
    const errors = {};
    if (!data.email) errors.email = 'Informe o e-mail da conta.';
    if (!data.currentPassword) errors.currentPassword = 'Digite a senha atual.';
    if (String(data.newPassword ?? '').length < 8) errors.newPassword = 'Use pelo menos 8 caracteres.';
    if (data.newPassword !== data.confirmPassword) errors.confirmPassword = 'As duas senhas precisam ser iguais.';
    if (Object.keys(errors).length) return showFieldErrors(form, errors);

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Salvando…';
    try {
      const result = await api('/api/auth/password-change', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      form.reset();
      status.innerHTML = `<p class="settings__ok" role="status">${esc(result.message ?? 'Senha alterada.')}</p>`;
    } catch (error) {
      showFieldErrors(form, error.data?.errors ?? {});
      status.innerHTML = `<p class="form-error" role="alert">${esc(error.message)}</p>`;
    } finally {
      button.disabled = false;
      button.textContent = 'Salvar nova senha';
    }
  });
}

/* Atendimento pelo WhatsApp direto da tela de entrada (sem login). */
function bindSupportForm() {
  toggleExtra('toggle-support', 'support-extra');

  const form = document.getElementById('support-extra-form');
  const status = document.getElementById('support-extra-status');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFieldErrors(form);
    status.innerHTML = '';

    const data = Object.fromEntries(new FormData(form).entries());
    const nome = String(data.nome ?? '').trim();
    const email = String(data.email ?? '').trim();
    const igreja = String(data.igreja ?? '').trim();
    const motivo = String(data.motivo ?? '').trim();

    const errors = {};
    if (nome.length < 2) errors.nome = 'Informe seu nome.';
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) errors.supportEmail = 'Informe um e-mail válido.';
    if (igreja.length < 2) errors.igreja = 'Informe o nome da igreja.';
    if (motivo.length < 10) errors.motivo = 'Conte o motivo com pelo menos 10 caracteres.';
    if (Object.keys(errors).length) return showFieldErrors(form, errors);

    const texto = [
      '*Atendimento — Braço Aberto*',
      `Nome: ${nome}`,
      `E-mail: ${email}`,
      `Igreja: ${igreja}`,
      '',
      'Motivo do contato:',
      motivo,
    ].join('\n');

    const url = whatsAppUrl(texto);
    window.open(url, '_blank', 'noopener');
    status.innerHTML = `
      <p class="settings__ok">
        Mensagem pronta. Se a conversa não abriu, <a href="${esc(url)}" target="_blank" rel="noopener">abra o WhatsApp por aqui</a>.
      </p>`;
  });
}
