import { renderFretboard, renderVisual, noteAt } from './visuals.js?v=4';
import { playNote, unlockAudio } from './audio.js?v=4';

/* ------------------------------------------------------------------ */
/* Estado                                                              */
/* ------------------------------------------------------------------ */

const app = document.getElementById('app');

const state = {
  user: null,
  curriculum: null,
  progress: {},
  unlocks: {},
};

const INSTRUMENTS = ['Violão', 'Guitarra', 'Violão e guitarra', 'Teclado', 'Baixo', 'Outro'];

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers ?? {}) },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message ?? 'Não foi possível falar com o servidor.');
    error.status = response.status;
    error.data = data;
    throw error;
  }
  return data;
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function allModules() {
  return state.curriculum?.parts.flatMap((part) => part.modules) ?? [];
}

function moduleById(id) {
  return allModules().find((module) => module.id === id) ?? null;
}

function partOf(module) {
  return state.curriculum?.parts.find((part) => part.id === module.part) ?? null;
}

const isPassed = (id) => Boolean(state.progress[id]?.passed);
const isUnlocked = (id) => Boolean(state.unlocks[id]);

function completedCount() {
  return allModules().filter((module) => isPassed(module.id)).length;
}

function nextModule() {
  const modules = allModules();
  return modules.find((module) => isUnlocked(module.id) && !isPassed(module.id)) ?? modules[0] ?? null;
}

/* ------------------------------------------------------------------ */
/* Tela de cadastro e login                                            */
/* ------------------------------------------------------------------ */

function renderAuth(mode = 'login', formError = '', fieldErrors = {}) {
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
      const payload = isRegister
        ? await api('/api/auth/register', { method: 'POST', body: JSON.stringify(data) })
        : await api('/api/auth/login', { method: 'POST', body: JSON.stringify({ email: data.email, password: data.password }) });
      state.user = payload.user;
      state.progress = payload.progress ?? {};
      state.unlocks = payload.unlocks ?? {};
      state.authDraft = null;
      await loadCurriculum();
      location.hash = '#/';
      renderApp();
    } catch (error) {
      renderAuth(mode, error.message, error.data?.errors ?? {});
    }
  });
}

/* ------------------------------------------------------------------ */
/* Estrutura principal                                                 */
/* ------------------------------------------------------------------ */

function ensureShell() {
  if (document.getElementById('app-shell')) return;
  app.innerHTML = `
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
            <span id="progress-count">0 de 26 módulos</span>
            <span class="rail__progress-pct" id="progress-pct">0%</span>
          </div>
          <div class="bar" role="progressbar" aria-labelledby="progress-count" aria-valuemin="0" aria-valuemax="26" aria-valuenow="0" id="progress-bar">
            <span class="bar__fill" id="progress-fill"></span>
          </div>
        </div>

        <nav class="rail__nav" id="rail-nav" aria-label="Trilha de módulos"></nav>

        <div class="rail__user">
          <strong>${esc(state.user.name)}</strong>
          <span>${esc(state.user.church)} · ${esc(state.user.instrument)}</span>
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
  const close = () => {
    rail.classList.remove('is-open');
    toggle?.setAttribute('aria-expanded', 'false');
  };
  toggle?.addEventListener('click', () => {
    const open = rail.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    if (open) rail.querySelector('a')?.focus();
  });
  document.getElementById('rail-close')?.addEventListener('click', () => {
    close();
    toggle?.focus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
  document.getElementById('logout').addEventListener('click', async () => {
    await api('/api/auth/logout', { method: 'POST' }).catch(() => {});
    state.user = null;
    state.curriculum = null;
    state.progress = {};
    state.authDraft = { email: '' };
    location.hash = '#/entrar';
    renderAuth('login');
  });
  rail.querySelector('.brand').addEventListener('click', close);
}

function renderRail(currentId) {
  const nav = document.getElementById('rail-nav');
  if (!nav || !state.curriculum) return;

  nav.innerHTML = state.curriculum.parts.map((part) => `
    <div class="part">
      <p class="part__label">Parte ${part.id} — ${esc(part.title)}</p>
      <div class="part__modules">
        ${part.modules.map((module) => {
          const locked = !isUnlocked(module.id);
          const passed = isPassed(module.id);
          const label = `${module.id} ${esc(module.title)}`;
          const content = `
            <span class="module-link__num">${module.id}</span>
            <span>${esc(module.title)}</span>
            <span class="module-link__state">${passed ? '✓' : locked ? 'bloqueado' : ''}</span>`;
          if (locked) {
            return `<span class="module-link is-locked" aria-disabled="true" title="Conclua a prova do módulo anterior">${content}</span>`;
          }
          return `<a class="module-link${passed ? ' is-done' : ''}" href="#/m/${module.id}" ${module.id === currentId ? 'aria-current="page"' : ''} aria-label="${label}">${content}</a>`;
        }).join('')}
      </div>
    </div>`).join('');

  updateProgressBar();
}

function updateProgressBar() {
  const total = allModules().length;
  const done = completedCount();
  const pct = total ? Math.round((done / total) * 100) : 0;
  const count = document.getElementById('progress-count');
  if (!count) return;
  count.textContent = `${done} de ${total} módulos`;
  document.getElementById('progress-pct').textContent = `${pct}%`;
  document.getElementById('progress-fill').style.width = `${pct}%`;
  const bar = document.getElementById('progress-bar');
  bar.setAttribute('aria-valuemax', String(total));
  bar.setAttribute('aria-valuenow', String(done));
}

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

function renderHome() {
  const main = document.getElementById('conteudo');
  const totals = state.curriculum.totals;
  const next = nextModule();
  const done = completedCount();
  const pct = Math.round((done / totals.modules) * 100);
  const nextPassed = next ? isPassed(next.id) : false;
  const practice = next ? state.progress[next.id] : null;

  let actionLabel = 'Começar pelo módulo 1.1';
  if (next) {
    if (nextPassed) actionLabel = 'Revisar a trilha';
    else if (practice?.practiceCorrect > 0) actionLabel = `Continuar no módulo ${next.id}`;
    else actionLabel = `Começar pelo módulo ${next.id}`;
  }

  main.innerHTML = `
    <section class="home-hero">
      <h1>Teoria musical que se vê <em>no braço</em></h1>
      <p class="home-hero__lede">
        Quatro níveis, ${totals.modules} módulos e ${totals.examQuestions} questões de prova.
        Cada módulo traz uma imagem para fixar a ideia, um violão que toca de verdade,
        exercícios de fixação e uma prova de 10 questões — só passando nela o próximo módulo abre.
      </p>
      <div class="home-hero__actions">
        ${next ? `<a class="btn" href="#/m/${next.id}">${actionLabel}</a>` : ''}
        <a class="btn btn--ghost" href="#trilha">Ver a trilha completa</a>
      </div>

      <div class="stats">
        <div class="stat"><span class="stat__value">${totals.modules}</span><span class="stat__label">módulos com prova</span></div>
        <div class="stat"><span class="stat__value">${totals.exercises}</span><span class="stat__label">exercícios de fixação</span></div>
        <div class="stat"><span class="stat__value">${totals.examQuestions}</span><span class="stat__label">questões de prova</span></div>
        <div class="stat"><span class="stat__value">${done}</span><span class="stat__label">módulos concluídos</span></div>
      </div>

      <div class="progress-card">
        <div class="progress-card__head">
          <h2>Seu avanço no conteúdo</h2>
          <span class="progress-card__pct">${pct}%</span>
        </div>
        <div class="bar" role="progressbar" aria-label="Módulos concluídos" aria-valuemin="0" aria-valuemax="${totals.modules}" aria-valuenow="${done}">
          <span class="bar__fill" style="width:${pct}%"></span>
        </div>
        <p>${done === 0
          ? 'Nenhum módulo concluído ainda. Comece pelo 1.1: a prova libera o seguinte.'
          : `${done} de ${totals.modules} provas aprovadas. ${done === totals.modules ? 'Trilha completa — parabéns.' : `O próximo módulo aberto é o ${next?.id ?? ''}.`}`}</p>
      </div>
    </section>

    <section class="trilha" id="trilha">
      ${state.curriculum.parts.map((part) => `
        <div class="part-block">
          <div class="part-block__head"><h2>Parte ${part.id} — ${esc(part.title)}</h2></div>
          <p class="part-block__sub">${esc(part.subtitle)}</p>
          <div class="module-rows">
            ${part.modules.map((module) => {
              const locked = !isUnlocked(module.id);
              const record = state.progress[module.id];
              const stateLabel = record?.passed
                ? `aprovado ${record.examScore}/${record.examTotal}`
                : locked
                  ? 'bloqueado'
                  : `${module.exam.total} questões`;
              const tag = locked ? 'Conclua a prova do módulo anterior para abrir esta aula.' : module.tagline;
              const body = `
                <span class="module-row__num">${module.id}</span>
                <span>
                  <span class="module-row__title">${esc(module.title)}</span>
                  <span class="module-row__tag">${esc(tag)}</span>
                </span>
                <span class="module-row__state">${stateLabel}</span>`;
              if (locked) return `<div class="module-row is-locked" aria-disabled="true">${body}</div>`;
              return `<a class="module-row${record?.passed ? ' is-done' : ''}" href="#/m/${module.id}">${body}</a>`;
            }).join('')}
          </div>
        </div>`).join('')}
    </section>`;

  document.title = 'Braço Aberto — teoria musical no violão';
  document.getElementById('topbar-title').textContent = 'Braço Aberto';
}

/* ------------------------------------------------------------------ */
/* Módulo                                                              */
/* ------------------------------------------------------------------ */

function renderModule(moduleId) {
  const module = moduleById(moduleId);
  if (!module) return renderNotFound();
  if (!isUnlocked(moduleId)) return renderLocked(moduleId);

  const part = partOf(module);
  const record = state.progress[moduleId];
  const main = document.getElementById('conteudo');

  main.innerHTML = `
    <article>
      <header class="module-head">
        <p class="kicker">Parte ${part.id} · <span>${esc(part.title)}</span></p>
        <h1>${esc(module.title)}</h1>
        <p class="module-head__tag">${esc(module.tagline)}</p>
        <div class="module-head__meta">
          <span>${module.minutes} min de estudo</span>
          <span>${module.exercises.length} exercícios</span>
          <span>${module.exam.total} questões na prova</span>
          <span>${record?.passed ? `aprovado · ${record.examScore}/${record.examTotal}` : 'prova pendente'}</span>
        </div>
      </header>

      <figure class="module-hero">
        <img src="${esc(module.image)}" alt="${esc(module.imageAlt)}">
      </figure>

      <section class="goals">
        <h2>O que você vai saber ao final</h2>
        <ul>${module.goals.map((goal) => `<li>${esc(goal)}</li>`).join('')}</ul>
      </section>

      <div id="sections"></div>
      <div id="guitar-slot"></div>

      ${module.guitar?.practice?.length ? `
        <section class="practice">
          <h2>Como praticar no instrumento</h2>
          <ol>${module.guitar.practice.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>
        </section>` : ''}

      <section class="exercises" id="exercises">
        <div class="exercises__head">
          <h2>Exercícios de fixação</h2>
          <ol class="dots" aria-hidden="true"></ol>
        </div>
        <div id="exercise-slot"></div>
      </section>

      <section class="exam">
        <div class="exam__band">
          <div>
            <h2>Prova do módulo ${esc(module.id)}</h2>
            <p>Dez questões sobre todo o conteúdo. Acertando ${module.exam.passScore} ou mais, o módulo seguinte é liberado.</p>
          </div>
          ${record?.passed
            ? `<a class="btn btn--ghost" href="#/m/${module.id}/prova">Refazer a prova (${record.examScore}/${record.examTotal})</a>`
            : `<a class="btn" href="#/m/${module.id}/prova">Fazer a prova</a>`}
        </div>
      </section>

      <nav class="module-nav" aria-label="Navegação entre módulos" id="module-nav"></nav>
    </article>`;

  const sections = document.getElementById('sections');
  for (const section of module.sections) {
    const block = document.createElement('section');
    block.className = 'section';
    const title = document.createElement('h2');
    title.textContent = section.h;
    block.append(title);
    for (const paragraph of section.p ?? []) {
      const p = document.createElement('p');
      p.textContent = paragraph;
      block.append(p);
    }
    if (section.list?.length) {
      const list = document.createElement('ul');
      for (const item of section.list) {
        const li = document.createElement('li');
        li.textContent = item;
        list.append(li);
      }
      block.append(list);
    }
    const visual = renderVisual(section.visual);
    if (visual) block.append(visual);
    sections.append(block);
  }

  document.getElementById('guitar-slot').append(buildGuitar(module));
  mountExercises(module);
  buildModuleNav(module);

  document.title = `${module.id} ${module.title} — Braço Aberto`;
  document.getElementById('topbar-title').textContent = `${module.id} · ${module.title}`;
}

/* ------------------------------------------------------- violão áudio */

function buildGuitar(module) {
  const wrap = document.createElement('section');
  wrap.className = 'guitar';
  const focus = module.guitar?.focus ?? [];

  wrap.innerHTML = `
    <div class="guitar__head">
      <h2>Violão interativo</h2>
      <p>Clique na corda e na casa para ouvir a nota — as marcações são as notas deste módulo.</p>
    </div>
    <div class="guitar__bar">
      <button class="chip" type="button" data-action="open">Cordas soltas</button>
      <button class="chip" type="button" data-action="focus">Ouvir as notas do módulo</button>
      <span class="guitar__readout" aria-live="polite"><span>toque uma casa para começar</span></span>
    </div>`;

  const readout = wrap.querySelector('.guitar__readout');

  const ring = (cell) => {
    cell.classList.add('is-ring');
    setTimeout(() => cell.classList.remove('is-ring'), 620);
  };

  const board = renderFretboard({ fretCount: 12, marks: focus }, {
    onPick: ({ string, fret }, cell) => {
      unlockAudio();
      playNote(string, fret);
      const note = noteAt(string, fret);
      readout.innerHTML = `corda ${string} · casa ${fret} → <strong>${note.solfege}</strong> <span>(${note.label})</span>`;
      ring(cell);
    },
  });

  let highlightIndex = 0;
  const highlightCells = () => board.querySelectorAll('.fmark');
  const playFocus = (index = 0) => {
    if (index >= focus.length) return;
    const item = focus[index];
    playNote(item.string, item.fret, { gain: 0.95 });
    const cell = board.querySelector(`.fboard__cell[data-string="${item.string}"][data-fret="${item.fret}"]`);
    if (cell) ring(cell);
    setTimeout(() => playFocus(index + 1), 260);
  };

  wrap.querySelector('[data-action="open"]').addEventListener('click', async () => {
    await unlockAudio();
    for (let string = 6; string >= 1; string -= 1) {
      playNote(string, 0);
      const note = noteAt(string, 0);
      readout.innerHTML = `corda ${string} solta → <strong>${note.solfege}</strong> <span>(${note.label})</span>`;
      await new Promise((resolve) => setTimeout(resolve, 420));
    }
  });

  wrap.querySelector('[data-action="focus"]').addEventListener('click', async () => {
    await unlockAudio();
    if (!focus.length) return;
    highlightIndex = 0;
    readout.innerHTML = '<span>ouvindo as notas destacadas…</span>';
    playFocus();
    highlightCells().forEach((badge) => badge.classList.add('is-active'));
    setTimeout(() => highlightCells().forEach((badge) => badge.classList.remove('is-active')), focus.length * 280 + 400);
  });

  wrap.append(board);
  return wrap;
}

/* ---------------------------------------------------- exercícios fixação */

function mountExercises(module) {
  const slot = document.getElementById('exercise-slot');
  const dots = document.querySelector('.dots');
  const exercises = module.exercises;
  let index = 0;
  let selection = null;
  let checked = false;
  let feedback = null;
  let results = [];
  let busy = false;
  let finished = false;

  function drawDots() {
    dots.innerHTML = exercises
      .map((_, i) => `<li class="${results[i] === true ? 'is-done' : i === index && !finished ? 'is-current' : ''}"></li>`)
      .join('');
  }

  function draw() {
    if (finished) return;
    drawDots();
    const exercise = exercises[index];
    const card = document.createElement('div');
    card.className = 'exercise';
    card.innerHTML = `
      <p class="exercise__count">Exercício ${index + 1} de ${exercises.length}</p>
      <p class="exercise__prompt">${esc(exercise.prompt)}</p>`;

    const visual = renderVisual(exercise.visual);
    if (visual) {
      const holder = document.createElement('div');
      holder.className = 'exercise__body';
      holder.append(visual);
      card.append(holder);
    }

    if (exercise.type === 'quiz') card.append(buildQuiz(exercise));
    else if (exercise.type === 'input') card.append(buildInput(exercise));
    else if (exercise.type === 'fret') card.append(buildFret(exercise));

    const foot = document.createElement('div');
    foot.className = 'exercise__foot';

    const check = document.createElement('button');
    check.type = 'button';
    check.className = 'btn';
    check.textContent = 'Verificar';
    check.disabled = busy || checked || selection == null;
    check.addEventListener('click', submit);
    foot.append(check);

    if (exercise.hint && !checked) {
      const hint = document.createElement('p');
      hint.className = 'exercise__hint';
      hint.textContent = `Dica: ${exercise.hint}`;
      foot.append(hint);
    }

    if (checked) {
      foot.append(Object.assign(document.createElement('span'), { className: 'spacer' }));
      const next = document.createElement('button');
      next.type = 'button';
      next.className = 'btn btn--ghost';
      next.textContent = index === exercises.length - 1 ? 'Concluir exercícios' : 'Próximo exercício';
      next.addEventListener('click', advance);
      foot.append(next);
    }

    card.append(foot);

    if (feedback) {
      const box = document.createElement('div');
      box.className = `feedback ${feedback.correct ? 'is-right' : 'is-wrong'}`;
      box.setAttribute('aria-live', 'polite');
      const title = document.createElement('strong');
      title.textContent = feedback.correct ? 'Correto' : 'Ainda não';
      box.append(title, document.createTextNode(feedback.explanation ?? ''));
      card.append(box);
    }

    slot.replaceChildren(card);
  }

  function enableCheck() {
    const check = slot.querySelector('.exercise .btn');
    if (check) check.disabled = busy || checked || selection == null;
  }

  function buildQuiz(exercise) {
    const list = document.createElement('div');
    list.className = 'options';
    exercise.options.forEach((option, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      const verdict = checked && selection === i ? (feedback?.correct ? ' is-right' : ' is-wrong') : '';
      button.className = `option${selection === i ? ' is-picked' : ''}${verdict}`;
      button.disabled = checked;
      button.innerHTML = `<span class="option__key">${String.fromCharCode(65 + i)}</span><span>${esc(option)}</span>`;
      button.addEventListener('click', () => {
        if (checked) return;
        selection = i;
        draw();
      });
      list.append(button);
    });
    return list;
  }

  function buildInput(exercise) {
    const wrap = document.createElement('div');
    wrap.className = 'field';
    const input = document.createElement('input');
    input.className = 'input';
    input.type = 'text';
    input.placeholder = exercise.placeholder ?? 'Sua resposta';
    input.autocomplete = 'off';
    input.value = typeof selection === 'string' ? selection : '';
    input.disabled = checked;
    input.addEventListener('input', () => {
      selection = input.value.trim() ? input.value : null;
      enableCheck();
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !checked && selection != null) {
        event.preventDefault();
        submit();
      }
    });
    wrap.append(input);
    return wrap;
  }

  function buildFret(exercise) {
    return renderFretboard({ fretCount: 12 }, {
      onPick: ({ string, fret }, cell) => {
        if (checked) return;
        unlockAudio();
        playNote(string, fret);
        selection = { string, fret };
        for (const picked of slot.querySelectorAll('.is-picked')) picked.classList.remove('is-picked');
        cell.classList.add('is-picked');
        enableCheck();
      },
    });
  }

  async function submit() {
    if (busy || checked || selection == null) return;
    busy = true;
    const exercise = exercises[index];
    try {
      const result = await api('/api/check', {
        method: 'POST',
        body: JSON.stringify({ moduleId: module.id, exerciseId: exercise.id, response: selection }),
      });
      feedback = result;
      checked = true;
      results[index] = Boolean(result.correct);
    } catch (error) {
      feedback = { correct: false, explanation: error.message };
      checked = true;
    } finally {
      busy = false;
      draw();
    }
  }

  function advance() {
    if (index < exercises.length - 1) {
      index += 1;
      selection = null;
      checked = false;
      feedback = null;
      draw();
      return;
    }
    complete();
  }

  async function complete() {
    finished = true;
    const correct = results.filter(Boolean).length;
    const total = exercises.length;
    drawDots();

    try {
      const data = await api('/api/practice', {
        method: 'PUT',
        body: JSON.stringify({ moduleId: module.id, correct, total }),
      });
      state.progress = data.progress;
    } catch {
      /* o placar continua visível mesmo sem salvar */
    }

    const card = document.createElement('div');
    card.className = 'result';
    card.innerHTML = `
      <h3>Exercícios concluídos</h3>
      <p>Você acertou <span class="result__score">${correct} de ${total}</span>.
      A prova tem ${module.exam.total} questões e exige ${module.exam.passScore} acertos.</p>
      <div class="home-hero__actions">
        <a class="btn" href="#/m/${module.id}/prova">Fazer a prova do módulo</a>
        <button class="btn btn--ghost" type="button" id="redo">Refazer exercícios</button>
      </div>`;
    card.querySelector('#redo').addEventListener('click', () => {
      index = 0;
      selection = null;
      checked = false;
      feedback = null;
      results = [];
      finished = false;
      draw();
    });
    slot.replaceChildren(card);
  }

  draw();
}

function buildModuleNav(module) {
  const modules = allModules();
  const index = modules.findIndex((item) => item.id === module.id);
  const previous = modules[index - 1];
  const next = modules[index + 1];
  const nav = document.getElementById('module-nav');
  if (!nav) return;
  const nextLocked = next && !isUnlocked(next.id);
  nav.innerHTML = `
    <div>${previous ? `<a href="#/m/${previous.id}"><small>Módulo ${previous.id}</small><span>${esc(previous.title)}</span></a>` : ''}</div>
    <div style="text-align:right">${next
      ? nextLocked
        ? `<span><small>Módulo ${next.id}</small><span style="color:var(--dim)">${esc(next.title)} · bloqueado</span></span>`
        : `<a href="#/m/${next.id}"><small>Módulo ${next.id}</small><span>${esc(next.title)}</span></a>`
      : ''}</div>`;
}

/* ------------------------------------------------------------------ */
/* Prova                                                               */
/* ------------------------------------------------------------------ */

function renderExam(moduleId) {
  const module = moduleById(moduleId);
  if (!module) return renderNotFound();
  if (!isUnlocked(moduleId)) return renderLocked(moduleId);

  const main = document.getElementById('conteudo');
  const { questions, passScore, total } = module.exam;
  const answers = {};
  let submitted = false;

  main.innerHTML = `
    <article>
      <header class="module-head">
        <p class="kicker">Parte ${esc(partOf(module).id)} · <span>${esc(partOf(module).title)}</span></p>
        <h1>Prova — ${esc(module.title)}</h1>
        <p class="module-head__tag">${total} questões, ${passScore} acertos para aprovar e liberar o módulo seguinte.</p>
      </header>

      <div class="exam__band">
        <div>
          <h2>Como funciona</h2>
          <p>Responda todas as questões e envie de uma vez. Você pode refazer quantas vezes quiser — vale a maior nota.</p>
        </div>
        <a class="btn btn--ghost" href="#/m/${module.id}">Voltar ao módulo</a>
      </div>

      <form class="exam-form" id="exam-form">
        ${questions.map((question, index) => `
          <div class="exam-q" id="q-${esc(question.id)}">
            <div class="exam-q__head">
              <span class="exam-q__num">${String(index + 1).padStart(2, '0')}</span>
              <p class="exam-q__prompt">${esc(question.prompt)}</p>
            </div>
            <div class="exam-q__options" role="radiogroup" aria-label="Questão ${index + 1}">
              ${question.options.map((option, i) => `
                <button class="exam-option" type="button" role="radio" aria-checked="false" data-question="${esc(question.id)}" data-index="${i}">
                  <span class="exam-option__key">${String.fromCharCode(65 + i)}</span>
                  <span>${esc(option)}</span>
                </button>`).join('')}
            </div>
          </div>`).join('')}

        <div class="exercise__foot">
          <button class="btn" type="submit" id="exam-submit">Enviar prova</button>
          <p class="exercise__hint" id="exam-progress" aria-live="polite">0 de ${total} respondidas</p>
        </div>
      </form>

      <div id="exam-outcome"></div>
    </article>`;

  document.title = `Prova ${module.id} — Braço Aberto`;
  document.getElementById('topbar-title').textContent = `Prova ${module.id}`;

  const form = document.getElementById('exam-form');
  const progressText = document.getElementById('exam-progress');

  form.addEventListener('click', (event) => {
    const button = event.target.closest('.exam-option');
    if (!button || submitted) return;
    const questionId = button.dataset.question;
    const index = Number(button.dataset.index);
    answers[questionId] = index;
    for (const sibling of button.parentElement.children) {
      sibling.classList.remove('is-picked');
      sibling.setAttribute('aria-checked', 'false');
    }
    button.classList.add('is-picked');
    button.setAttribute('aria-checked', 'true');
    progressText.textContent = `${Object.keys(answers).length} de ${total} respondidas`;
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitted) return;
    const missing = total - Object.keys(answers).length;
    if (missing > 0) {
      progressText.textContent = `Faltam ${missing} questão(ões). Responda todas antes de enviar.`;
      return;
    }
    const submit = document.getElementById('exam-submit');
    submit.disabled = true;
    submit.textContent = 'Corrigindo…';
    submitted = true;

    try {
      const result = await api('/api/exam/submit', {
        method: 'POST',
        body: JSON.stringify({ moduleId: module.id, answers }),
      });
      state.progress = result.progress;
      state.unlocks = result.unlocks;
      renderRail(module.id);
      showExamResult(module, result, answers);
    } catch (error) {
      submitted = false;
      submit.disabled = false;
      submit.textContent = 'Enviar prova';
      progressText.textContent = error.message;
    }
  });
}

function showExamResult(module, result, answers) {
  const outcome = document.getElementById('exam-outcome');
  const nextIndex = allModules().findIndex((item) => item.id === module.id) + 1;
  const next = allModules()[nextIndex];

  for (const item of result.results) {
    const card = document.getElementById(`q-${item.id}`);
    if (!card) continue;
    card.classList.add(item.correct ? 'is-correct' : 'is-wrong');
    for (const option of card.querySelectorAll('.exam-option')) {
      const index = Number(option.dataset.index);
      option.disabled = true;
      if (index === item.answer) option.classList.add('is-right');
      else if (answers[item.id] === index) option.classList.add('is-wrong');
    }
    if (item.explain) {
      const note = document.createElement('p');
      note.className = `exam-q__feedback${item.correct ? '' : ' is-wrong'}`;
      note.innerHTML = `<strong>${item.correct ? 'Correto' : `Resposta certa: ${String.fromCharCode(65 + item.answer)}`}</strong>${esc(item.explain)}`;
      card.append(note);
    }
  }

  outcome.innerHTML = `
    <div class="exam-result ${result.passed ? '' : 'is-fail'}">
      <span class="exam-result__score">${result.score}/${result.total}</span>
      <h3>${result.passed ? 'Aprovado no módulo' : 'Ainda não foi desta vez'}</h3>
      <p>${result.passed
        ? (next ? `O módulo ${next.id} — ${esc(next.title)} — está liberado.` : 'Você concluiu a trilha inteira.')
        : `São necessários ${result.passScore} acertos. Reveja as questões erradas e o conteúdo do módulo antes de tentar de novo.`}</p>
      <div class="exam-result__actions">
        ${result.passed && next ? `<a class="btn" href="#/m/${next.id}">Ir para o módulo ${next.id}</a>` : ''}
        ${result.passed ? '<a class="btn btn--ghost" href="#/trilha">Ver a trilha</a>' : ''}
        <a class="btn btn--ghost" href="#/m/${module.id}">Rever a aula</a>
      </div>
    </div>`;

  outcome.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ------------------------------------------------------------------ */
/* Estados auxiliares                                                  */
/* ------------------------------------------------------------------ */

function renderLocked(moduleId) {
  const module = moduleById(moduleId);
  const modules = allModules();
  const index = modules.findIndex((item) => item.id === moduleId);
  const previous = modules[index - 1];
  const main = document.getElementById('conteudo');
  main.innerHTML = `
    <div class="locked">
      <h1>Módulo ${esc(moduleId)} bloqueado</h1>
      <p>${module ? esc(module.title) : ''} abre quando você for aprovado na prova do módulo ${previous ? esc(previous.id) : 'anterior'}.</p>
      ${previous ? `<a class="btn" href="#/m/${previous.id}/prova">Ir para a prova do módulo ${previous.id}</a>` : ''}
      <p style="margin-top:18px"><a href="#/trilha">Ver a trilha</a></p>
    </div>`;
  document.title = 'Módulo bloqueado — Braço Aberto';
  document.getElementById('topbar-title').textContent = 'Módulo bloqueado';
}

function renderNotFound() {
  const main = document.getElementById('conteudo');
  main.innerHTML = `<p class="empty">Módulo não encontrado. <a href="#/">Voltar ao início</a>.</p>`;
}

/* ------------------------------------------------------------------ */
/* Roteador                                                            */
/* ------------------------------------------------------------------ */

function route() {
  if (!state.user) {
    const hash = location.hash.replace(/^#\/?/, '');
    renderAuth(hash === 'cadastro' ? 'register' : 'login');
    return;
  }
  if (!state.curriculum) return;

  ensureShell();
  const hash = location.hash.replace(/^#\/?/, '');
  const main = document.getElementById('conteudo');
  document.getElementById('rail').classList.remove('is-open');
  document.getElementById('menu-toggle')?.setAttribute('aria-expanded', 'false');

  if (hash === 'entrar' || hash === 'cadastro') {
    location.hash = '#/';
    return;
  }

  const examMatch = hash.match(/^m\/([\d.]+)\/prova$/);
  if (examMatch) {
    renderRail(examMatch[1]);
    renderExam(examMatch[1]);
    window.scrollTo({ top: 0 });
    return;
  }

  const moduleMatch = hash.match(/^m\/([\d.]+)$/);
  if (moduleMatch) {
    renderRail(moduleMatch[1]);
    renderModule(moduleMatch[1]);
    window.scrollTo({ top: 0 });
    return;
  }

  renderRail(null);
  renderHome();
  if (hash === 'trilha') {
    document.getElementById('trilha')?.scrollIntoView({ block: 'start' });
  } else {
    window.scrollTo({ top: 0 });
  }
}

/* ------------------------------------------------------------------ */
/* Início                                                              */
/* ------------------------------------------------------------------ */

async function loadCurriculum() {
  state.curriculum = await api('/api/curriculum');
}

function renderApp() {
  ensureShell();
  route();
}

async function boot() {
  // O ouvinte é registrado antes do carregamento para não perder
  // mudanças de rota que aconteçam durante o boot (link direto com #).
  window.addEventListener('hashchange', route);
  try {
    const data = await api('/api/auth/me');
    state.user = data.user;
    state.progress = data.progress ?? {};
    state.unlocks = data.unlocks ?? {};
    await loadCurriculum();
    renderApp();
  } catch {
    renderAuth(location.hash.replace(/^#\/?/, '') === 'cadastro' ? 'register' : 'login');
  }
}

boot();
