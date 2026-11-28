import { api, esc, state } from '../lib/core.js';
import { playNote, unlockAudio } from '../lib/audio.js';
import { renderFretboard, renderVisual } from '../lib/visuals.js';

/* Exercícios de fixação de um módulo: quiz, resposta escrita e casa do violão. */

export function mountExercises(module) {
  const slot = document.getElementById('exercise-slot');
  const dots = document.querySelector('.dots');
  const exercises = module.exercises;

  let index = 0;
  let selection = null;
  let checked = false;
  let feedback = null;
  let results = [];
  let busy = false;

  function drawDots() {
    dots.innerHTML = exercises
      .map((_, i) => `<li class="${results[i] === true ? 'is-done' : i === index ? 'is-current' : ''}"></li>`)
      .join('');
  }

  function draw() {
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
      box.append(
        Object.assign(document.createElement('strong'), { textContent: feedback.correct ? 'Correto' : 'Ainda não' }),
        document.createTextNode(feedback.explanation ?? ''),
      );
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
        slot.querySelectorAll('.is-picked').forEach((picked) => picked.classList.remove('is-picked'));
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
      feedback = await api('/api/check', {
        method: 'POST',
        body: JSON.stringify({ moduleId: module.id, exerciseId: exercise.id, response: selection }),
      });
      results[index] = Boolean(feedback.correct);
    } catch (error) {
      feedback = { correct: false, explanation: error.message };
    } finally {
      busy = false;
      checked = true;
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
    const correct = results.filter(Boolean).length;
    const total = exercises.length;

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
      draw();
    });

    slot.replaceChildren(card);
    drawDots();
  }

  draw();
}
