// Estado compartilhado, acesso à API e leitores do currículo.

export const app = document.getElementById('app');

export const state = {
  user: null,
  curriculum: null,
  progress: {},
  unlocks: {},
  authDraft: null,
};

export const INSTRUMENTS = ['Violão', 'Guitarra', 'Violão e guitarra', 'Teclado', 'Baixo', 'Outro'];

// Atendimento pelo WhatsApp: o link é montado aqui para as telas usarem o mesmo
// número e o mesmo formato de mensagem.
export const WHATSAPP_NUMBER = '5581973207240';

export function whatsAppUrl(texto) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
}

export async function api(path, options = {}) {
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

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

// Erros por campo dos formulários: cada form marca o lugar com
// <span data-error-for="campo"></span> e estas funções preenchem/limpam.
export function clearFieldErrors(root) {
  root.querySelectorAll('[data-error-for]').forEach((slot) => { slot.textContent = ''; });
}

export function showFieldErrors(root, errors = {}) {
  for (const [name, message] of Object.entries(errors)) {
    const slot = root.querySelector(`[data-error-for="${name}"]`);
    if (slot) slot.textContent = message;
  }
}

export function allModules() {
  return state.curriculum?.parts.flatMap((part) => part.modules) ?? [];
}

export function moduleById(id) {
  return allModules().find((module) => module.id === id) ?? null;
}

export function partOf(module) {
  return state.curriculum?.parts.find((part) => part.id === module.part) ?? null;
}

export function neighbours(moduleId) {
  const list = allModules();
  const index = list.findIndex((module) => module.id === moduleId);
  return { index, previous: list[index - 1] ?? null, next: list[index + 1] ?? null };
}

export const isPassed = (id) => Boolean(state.progress[id]?.passed);
export const isUnlocked = (id) => Boolean(state.unlocks[id]);

export function progressSummary() {
  const total = allModules().length;
  const done = allModules().filter((module) => isPassed(module.id)).length;
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
}

// Primeiro módulo aberto ainda não aprovado; se a trilha acabou, volta ao começo.
export function nextModule() {
  const list = allModules();
  return list.find((module) => isUnlocked(module.id) && !isPassed(module.id)) ?? list[0] ?? null;
}

export async function loadCurriculum() {
  state.curriculum = await api('/api/curriculum');
}

export function applySession(payload) {
  state.user = payload.user ?? null;
  state.progress = payload.progress ?? {};
  state.unlocks = payload.unlocks ?? {};
}
