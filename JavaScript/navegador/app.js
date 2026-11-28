import { api, applySession, loadCurriculum, state } from './lib/core.js';
import { closeRail, ensureShell, renderRail } from './views/chrome.js';
import { renderAuth } from './views/auth.js';
import { renderHome } from './views/home.js';
import { renderModule } from './views/lesson.js';
import { renderExam } from './views/exam.js';
import { renderAdmin } from './views/admin.js';

/* Roteador por hash: #/ (home), #/m/<id> (aula), #/m/<id>/prova (prova),
   #/admin (painel). O endereço /admin, digitado sem hash, também abre o painel. */

function path() {
  const hash = location.hash.replace(/^#\/?/, '');
  if (hash) return hash;
  return location.pathname.replace(/\/+$/, '') === '/admin' ? 'admin' : '';
}

function route() {
  const current = path();

  // O painel (/admin) usa tema próprio: fundo preto com letras verdes.
  // A classe no <body> troca os tokens de cor de todo o painel de uma vez.
  document.body.classList.toggle('is-admin', current === 'admin');

  // O painel tem senha própria: abre sem (e independente de) login de aluno.
  if (current === 'admin') {
    renderAdmin();
    return;
  }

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
    // Sem sessão de aluno ainda dá para abrir o painel (ele pede a senha).
    if (path() === 'admin') route();
    else renderAuth(path() === 'cadastro' ? 'register' : 'login');
  }
}

boot();
