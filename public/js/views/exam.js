import { api, esc, isUnlocked, moduleById, neighbours, partOf, state } from '../lib/core.js';
import { renderLocked, renderNotFound, renderRail, setTopbar, updateProgressBar } from './chrome.js';

/* Prova do módulo: 10 questões corrigidas no servidor. */

export function renderExam(moduleId) {
  const module = moduleById(moduleId);
  if (!module) return renderNotFound();
  if (!isUnlocked(moduleId)) return renderLocked(moduleId);

  const part = partOf(module);
  const { questions, passScore, total } = module.exam;
  const answers = {};
  let submitted = false;

  document.getElementById('conteudo').innerHTML = `
    <article>
      <header class="module-head">
        <p class="kicker">Parte ${esc(part.id)} · <span>${esc(part.title)}</span></p>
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
  setTopbar(`Prova ${module.id}`);

  const form = document.getElementById('exam-form');
  const progressText = document.getElementById('exam-progress');

  form.addEventListener('click', (event) => {
    const button = event.target.closest('.exam-option');
    if (!button || submitted) return;

    answers[button.dataset.question] = Number(button.dataset.index);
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

    const submitButton = document.getElementById('exam-submit');
    submitButton.disabled = true;
    submitButton.textContent = 'Corrigindo…';
    submitted = true;

    try {
      const result = await api('/api/exam/submit', {
        method: 'POST',
        body: JSON.stringify({ moduleId: module.id, answers }),
      });
      state.progress = result.progress;
      state.unlocks = result.unlocks;
      renderRail(module.id);
      updateProgressBar();
      showExamResult(module, result, answers);
    } catch (error) {
      submitted = false;
      submitButton.disabled = false;
      submitButton.textContent = 'Enviar prova';
      progressText.textContent = error.message;
    }
  });
}

function showExamResult(module, result, answers) {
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

  const next = neighbours(module.id).next;
  const outcome = document.getElementById('exam-outcome');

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
