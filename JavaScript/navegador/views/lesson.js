import { esc, isUnlocked, moduleById, neighbours, partOf, state } from '../lib/core.js';
import { renderLocked, renderNotFound, setTopbar } from './chrome.js';
import { mountExercises } from './exercises.js';
import { noteAt, renderFretboard, renderVisual } from '../lib/visuals.js';
import { playNote, unlockAudio } from '../lib/audio.js';

/* Aula do módulo: texto, imagem, violão interativo, prática e exercícios. */

export function renderModule(moduleId) {
  const module = moduleById(moduleId);
  if (!module) return renderNotFound();
  if (!isUnlocked(moduleId)) return renderLocked(moduleId);

  const part = partOf(module);
  const record = state.progress[moduleId];

  document.getElementById('conteudo').innerHTML = `
    <article>
      <header class="module-head">
        <p class="kicker">Parte ${part.id} · <span>${esc(part.title)}</span></p>
        <h1>${esc(module.title)}</h1>
        <p class="module-head__tag">${esc(module.tagline)}</p>
        ${module.reference ? `<p class="section__badge"><span class="tag">${esc(module.reference)}</span></p>` : ''}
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
            <p>${module.exam.total} questões sobre todo o conteúdo. Acertando ${module.exam.passScore} ou mais, o módulo seguinte é liberado.</p>
          </div>
          ${record?.passed
            ? `<a class="btn btn--ghost" href="#/m/${module.id}/prova">Refazer a prova (${record.examScore}/${record.examTotal})</a>`
            : `<a class="btn" href="#/m/${module.id}/prova">Fazer a prova</a>`}
        </div>
      </section>

      <nav class="module-nav" aria-label="Navegação entre módulos" id="module-nav"></nav>
    </article>`;

  const sections = document.getElementById('sections');
  for (const section of module.sections) sections.append(buildSection(section));

  document.getElementById('guitar-slot').append(buildGuitar(module));
  mountExercises(module);
  buildModuleNav(module);

  document.title = `${module.id} ${module.title} — Braço Aberto`;
  setTopbar(`${module.id} · ${module.title}`);
}

// O currículo marca termos técnicos e cifras com **negrito**; o texto é
// escapado antes, então só os marcadores viram <strong>.
function rich(text) {
  return esc(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function buildSection(section) {
  const block = document.createElement('section');
  block.className = 'section';
  if (section.badge) {
    const badge = document.createElement('p');
    badge.className = 'section__badge';
    badge.innerHTML = `<span class="tag">${esc(section.badge)}</span>`;
    block.append(badge);
  }
  block.append(Object.assign(document.createElement('h2'), { textContent: section.h }));

  for (const paragraph of section.p ?? []) {
    const p = document.createElement('p');
    p.innerHTML = rich(paragraph);
    block.append(p);
  }

  if (section.list?.length) {
    const list = document.createElement('ul');
    for (const item of section.list) {
      const li = document.createElement('li');
      li.innerHTML = rich(item);
      list.append(li);
    }
    block.append(list);
  }

  const visual = renderVisual(section.visual);
  if (visual) block.append(visual);
  return block;
}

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
  const describe = (string, fret) => {
    const note = noteAt(string, fret);
    return `corda ${string}${fret ? ` · casa ${fret}` : ' solta'} → <strong>${note.solfege}</strong> <span>(${note.label})</span>`;
  };

  const ring = (cell) => {
    cell.classList.add('is-ring');
    setTimeout(() => cell.classList.remove('is-ring'), 620);
  };

  const board = renderFretboard({ fretCount: 12, marks: focus }, {
    onPick: ({ string, fret }, cell) => {
      unlockAudio();
      playNote(string, fret);
      readout.innerHTML = describe(string, fret);
      ring(cell);
    },
  });

  const cellAt = (string, fret) => board.querySelector(`.fboard__cell[data-string="${string}"][data-fret="${fret}"]`);

  wrap.querySelector('[data-action="open"]').addEventListener('click', async () => {
    await unlockAudio();
    for (let string = 6; string >= 1; string -= 1) {
      playNote(string, 0);
      readout.innerHTML = describe(string, 0);
      await new Promise((resolve) => setTimeout(resolve, 420));
    }
  });

  wrap.querySelector('[data-action="focus"]').addEventListener('click', async () => {
    await unlockAudio();
    if (!focus.length) return;
    readout.innerHTML = '<span>ouvindo as notas destacadas…</span>';

    const badges = board.querySelectorAll('.fmark');
    badges.forEach((badge) => badge.classList.add('is-active'));

    focus.forEach((item, i) => {
      setTimeout(() => {
        playNote(item.string, item.fret, { gain: 0.95 });
        const cell = cellAt(item.string, item.fret);
        if (cell) ring(cell);
      }, i * 260);
    });

    setTimeout(() => badges.forEach((badge) => badge.classList.remove('is-active')), focus.length * 260 + 400);
  });

  wrap.append(board);
  return wrap;
}

function buildModuleNav(module) {
  const { previous, next } = neighbours(module.id);
  const nav = document.getElementById('module-nav');
  if (!nav) return;

  const nextBlock = !next
    ? ''
    : isUnlocked(next.id)
      ? `<a href="#/m/${next.id}"><small>Módulo ${next.id}</small><span>${esc(next.title)}</span></a>`
      : `<span><small>Módulo ${next.id}</small><span class="module-nav__blocked">${esc(next.title)} · bloqueado</span></span>`;

  nav.innerHTML = `
    <div>${previous
      ? `<a href="#/m/${previous.id}"><small>Módulo ${previous.id}</small><span>${esc(previous.title)}</span></a>`
      : ''}</div>
    <div class="module-nav__next">${nextBlock}</div>`;
}
