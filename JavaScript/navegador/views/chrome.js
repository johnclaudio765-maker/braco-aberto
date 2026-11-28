import { api, esc, isPassed, isUnlocked, moduleById, neighbours, progressSummary, state } from '../lib/core.js';

/* Estrutura fixa: barra lateral com a trilha e o progresso. */

export function ensureShell() {
  if (document.getElementById('app-shell')) return;
  const { total } = progressSummary();

  document.getElementById('app').innerHTML = `
    <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <div class="shell" id="app-shell">
      <aside class="rail" id="rail">
        <div class="rail__top">
          <a class="brand" href="#/">
            <span class="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 3v18M9 3v18M14 3v18M19 3v18" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".55"/><circle cx="9" cy="8" r="2.1" fill="currentColor"/><circle cx="14" cy="15" r="2.1" fill="currentColor"/></svg>
            </span>
            <span class="brand__name">Braço Aberto</span>
          </a>
          <button class="rail__close" id="rail-close" type="button">Fechar</button>
        </div>

        <div class="rail__progress">
          <div class="rail__progress-label">
            <span id="progress-count">0 de ${total} módulos</span>
            <span class="rail__progress-pct" id="progress-pct">0%</span>
          </div>
          <div class="bar" role="progressbar" aria-labelledby="progress-count" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="0" id="progress-bar">
            <span class="bar__fill" id="progress-fill"></span>
          </div>
        </div>

        <nav class="rail__nav" id="rail-nav" aria-label="Trilha de módulos"></nav>

        <div class="rail__user">
          ${identityHtml()}
          <div class="rail__links">
            <a href="#/configuracoes">Configurações</a>
            <a href="#/suporte">Suporte</a>
          </div>
          <button type="button" id="logout">Sair da conta</button>
        </div>
      </aside>

      <div class="main-wrap">
        <header class="topbar">
          <button class="hamburger" id="menu-toggle" type="button" aria-expanded="false" aria-controls="rail">Trilha</button>
          <span class="topbar__title" id="topbar-title">Braço Aberto</span>
        </header>
        <main id="conteudo" tabindex="-1"></main>
        <footer class="site-foot">
          <p>Braço Aberto · teoria musical aplicada ao violão · 4 níveis, 26 módulos e 260 questões de prova.</p>
        </footer>
      </div>
    </div>`;

  const rail = document.getElementById('rail');
  const toggle = document.getElementById('menu-toggle');

  toggle.addEventListener('click', () => {
    const open = rail.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    if (open) rail.querySelector('a')?.focus();
  });

  document.getElementById('rail-close').addEventListener('click', () => {
    closeRail();
    toggle.focus();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeRail();
  });

  rail.querySelector('.brand').addEventListener('click', closeRail);
  rail.querySelectorAll('.rail__links a').forEach((link) => link.addEventListener('click', closeRail));

  document.getElementById('logout').addEventListener('click', async () => {
    await api('/api/auth/logout', { method: 'POST' }).catch(() => {});
    location.hash = '#/entrar';
    location.reload();
  });
}

// Nome, igreja e foto de quem está logado. A foto (quando existe) vem do
// perfil; sem ela aparece a inicial do nome.
export function identityHtml() {
  const avatar = state.user?.avatar;
  const initial = esc(String(state.user?.name ?? '?').trim().charAt(0).toUpperCase());
  return `
    <div class="rail__identity" id="rail-identity">
      ${avatar
        ? `<img class="rail__avatar" src="${esc(avatar)}" alt="">`
        : `<span class="rail__avatar rail__avatar--empty" aria-hidden="true">${initial}</span>`}
      <div class="rail__who">
        <strong>${esc(state.user.name)}</strong>
        <span>${esc(state.user.church)} · ${esc(state.user.instrument)}</span>
      </div>
    </div>`;
}

// Depois de salvar o perfil, a barra lateral passa a mostrar a foto nova sem
// recarregar a página (os cliques da barra continuam ligados).
export function refreshRailUser() {
  const box = document.getElementById('rail-identity');
  if (box) box.outerHTML = identityHtml();
}

export function closeRail() {
  document.getElementById('rail')?.classList.remove('is-open');
  document.getElementById('menu-toggle')?.setAttribute('aria-expanded', 'false');
}

export function setTopbar(title) {
  const el = document.getElementById('topbar-title');
  if (el) el.textContent = title;
}

export function renderRail(currentId) {
  const nav = document.getElementById('rail-nav');
  if (!nav || !state.curriculum) return;

  nav.innerHTML = state.curriculum.parts.map((part) => `
    <div class="part">
      <p class="part__label">Parte ${part.id} — ${esc(part.title)}</p>
      <div class="part__modules">
        ${part.modules.map((module) => moduleLink(module, currentId)).join('')}
      </div>
    </div>`).join('');

  updateProgressBar();
}

function moduleLink(module, currentId) {
  const locked = !isUnlocked(module.id);
  const passed = isPassed(module.id);
  const content = `
    <span class="module-link__num">${module.id}</span>
    <span>${esc(module.title)}</span>
    <span class="module-link__state">${passed ? '✓' : locked ? 'bloqueado' : ''}</span>`;

  if (locked) {
    return `<span class="module-link is-locked" aria-disabled="true" title="Conclua a prova do módulo anterior">${content}</span>`;
  }
  const current = module.id === currentId ? ' aria-current="page"' : '';
  return `<a class="module-link${passed ? ' is-done' : ''}" href="#/m/${module.id}" aria-label="${module.id} ${esc(module.title)}"${current}>${content}</a>`;
}

export function updateProgressBar() {
  const count = document.getElementById('progress-count');
  if (!count) return;

  const { total, done, pct } = progressSummary();
  count.textContent = `${done} de ${total} módulos`;
  document.getElementById('progress-pct').textContent = `${pct}%`;
  document.getElementById('progress-fill').style.width = `${pct}%`;

  const bar = document.getElementById('progress-bar');
  bar.setAttribute('aria-valuemax', String(total));
  bar.setAttribute('aria-valuenow', String(done));
}

/* Telas de estado usadas pela aula e pela prova. */

export function renderLocked(moduleId) {
  const module = moduleById(moduleId);
  const { previous } = neighbours(moduleId);

  document.getElementById('conteudo').innerHTML = `
    <div class="locked">
      <h1>Módulo ${esc(moduleId)} bloqueado</h1>
      <p>${module ? esc(module.title) : ''} abre quando você for aprovado na prova do módulo ${previous ? esc(previous.id) : 'anterior'}.</p>
      ${previous ? `<a class="btn" href="#/m/${previous.id}/prova">Ir para a prova do módulo ${previous.id}</a>` : ''}
      <p class="locked__trail"><a href="#/trilha">Ver a trilha</a></p>
    </div>`;

  document.title = 'Módulo bloqueado — Braço Aberto';
  setTopbar('Módulo bloqueado');
}

export function renderNotFound() {
  document.getElementById('conteudo').innerHTML = '<p class="empty">Módulo não encontrado. <a href="#/">Voltar ao início</a>.</p>';
}
