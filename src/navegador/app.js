import { api, applySession, loadCurriculum, state } from './lib/core.js';
import { closeRail, ensureShell, renderRail } from './views/chrome.js';
import { renderAuth } from './views/auth.js';
import { renderHome } from './views/home.js';
import { renderModule } from './views/lesson.js';
import { renderExam } from './views/exam.js';

/* Roteador por hash: #/ (home), #/m/<id> (aula), #/m/<id>/prova (prova). */

const path = () => location.hash.replace(/^#\/?/, '');

function route() {
  const current = path();

  if (!state.user) return renderAuth(current === 'cadastro' ? 'register' : 'login');
  if (!state.curriculum) return;

  ensureShell();
  closeRail();

  if (current === 'entrar' || current === 'cadastro') {
    location.hash = '#/';
    return;
  }

  const exam = current.match(/^m\/([\d.]+)\/prova$/);
  if (exam) {
    renderRail(exam[1]);
    renderExam(exam[1]);
    window.scrollTo({ top: 0 });
    return;
  }

  const lesson = current.match(/^m\/([\d.]+)$/);
  if (lesson) {
    renderRail(lesson[1]);
    renderModule(lesson[1]);
    window.scrollTo({ top: 0 });
    return;
  }

  renderRail(null);
  renderHome();
  if (current === 'trilha') document.getElementById('trilha')?.scrollIntoView({ block: 'start' });
  else window.scrollTo({ top: 0 });
}

async function boot() {
  // O ouvinte entra antes do carregamento para não perder uma rota
  // escolhida enquanto a sessão ainda está sendo conferida.
  window.addEventListener('hashchange', route);
  try {
    applySession(await api('/api/auth/me'));
    await loadCurriculum();
    route();
  } catch {
    renderAuth(path() === 'cadastro' ? 'register' : 'login');
  }
}

boot();
