import { esc, isPassed, isUnlocked, nextModule, progressSummary, state } from '../lib/core.js';
import { setTopbar } from './chrome.js';

export function renderHome() {
  const { total, done, pct } = progressSummary();
  const totals = state.curriculum.totals;
  const next = nextModule();
  const practice = next ? state.progress[next.id] : null;
  const first = state.curriculum.parts[0]?.modules[0] ?? null;

  let actionLabel = 'Começar pelo primeiro módulo';
  if (next) {
    if (isPassed(next.id)) actionLabel = 'Revisar a trilha';
    else if (practice?.practiceCorrect > 0) actionLabel = `Continuar no módulo ${next.id}`;
    else actionLabel = `Começar pelo módulo ${next.id}`;
  }

  const closing = done === 0
    ? `Nenhum módulo concluído ainda. Comece pelo módulo ${first?.id ?? ''}: a prova libera o seguinte.`
    : `${done} de ${total} provas aprovadas. ${done === total ? 'Trilha completa — parabéns.' : `O próximo módulo aberto é o ${next?.id ?? ''}.`}`;

  document.getElementById('conteudo').innerHTML = `
    <section class="home-hero">
      <h1>Curso Completo de Teoria Musical e Violão: <em>Do Zero ao Avançado</em></h1>
      <p class="home-hero__lede">
        Metodologia estruturada com base na 5ª edição de <em>Teoria da Música</em> (Bohumil Med),
        unindo rigor teórico à prática progressiva no instrumento. São ${totals.modules} módulos,
        ${totals.exercises} exercícios e ${totals.examQuestions} questões de prova — cada módulo
        separa a fundamentação teórica da prática aplicada no violão, e só a aprovação na prova abre o seguinte.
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
        <div class="bar" role="progressbar" aria-label="Módulos concluídos" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}">
          <span class="bar__fill" style="width:${pct}%"></span>
        </div>
        <p>${closing}</p>
      </div>
    </section>

    <section class="trilha" id="trilha">
      ${state.curriculum.parts.map(renderPart).join('')}
    </section>`;

  document.title = 'Braço Aberto — teoria musical no violão';
  setTopbar('Braço Aberto');
}

function renderPart(part) {
  return `
    <div class="part-block">
      <div class="part-block__head"><h2>Parte ${part.id} — ${esc(part.title)}</h2></div>
      <p class="part-block__sub">${esc(part.subtitle)}</p>
      <div class="module-rows">${part.modules.map(renderRow).join('')}</div>
    </div>`;
}

function renderRow(module) {
  const locked = !isUnlocked(module.id);
  const record = state.progress[module.id];
  const stateLabel = record?.passed
    ? `aprovado ${record.examScore}/${record.examTotal}`
    : locked ? 'bloqueado' : `${module.exam.total} questões`;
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
}
