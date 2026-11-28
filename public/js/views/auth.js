import { api, app, esc, INSTRUMENTS, state } from '../lib/core.js';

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
}
