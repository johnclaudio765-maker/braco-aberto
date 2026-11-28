import modules from './modules/index.js';
import parts from './parts.js';

const order = modules.map((module) => module.id);
const passScore = (module) => Math.ceil(module.exam.length * 0.7);

function publicExercise(exercise) {
  const base = {
    id: exercise.id,
    type: exercise.type,
    prompt: exercise.prompt,
    hint: exercise.hint ?? null,
    visual: exercise.visual ?? null,
  };
  if (exercise.type === 'quiz') return { ...base, options: exercise.options };
  if (exercise.type === 'input') return { ...base, placeholder: exercise.placeholder ?? null };
  if (exercise.type === 'fret') return { ...base, fretRange: exercise.fretRange ?? [0, 12] };
  return base;
}

function publicModule(module, part) {
  return {
    id: module.id,
    part: part.id,
    partTitle: part.title,
    title: module.title,
    tagline: module.tagline,
    reference: module.reference ?? null,
    minutes: module.minutes,
    image: module.image,
    imageAlt: module.imageAlt,
    goals: module.goals,
    sections: module.sections,
    guitar: module.guitar,
    exercises: module.exercises.map(publicExercise),
    exam: {
      total: module.exam.length,
      passScore: passScore(module),
      questions: module.exam.map((question) => ({
        id: question.id,
        prompt: question.prompt,
        options: question.options,
      })),
    },
  };
}

export function getCurriculum() {
  return {
    parts: parts.map((part) => ({
      id: part.id,
      title: part.title,
      subtitle: part.subtitle,
      modules: modules.filter((module) => module.part === part.id).map((module) => publicModule(module, part)),
    })),
    totals: {
      modules: modules.length,
      exercises: modules.reduce((sum, module) => sum + module.exercises.length, 0),
      examQuestions: modules.reduce((sum, module) => sum + module.exam.length, 0),
    },
  };
}

export function findModule(moduleId) {
  return modules.find((module) => module.id === moduleId) ?? null;
}

export function findExercise(moduleId, exerciseId) {
  return findModule(moduleId)?.exercises.find((item) => item.id === exerciseId) ?? null;
}

export function findExam(moduleId) {
  return findModule(moduleId)?.exam ?? null;
}

export function moduleIds() {
  return order;
}

export function previousModuleId(moduleId) {
  const index = order.indexOf(moduleId);
  return index > 0 ? order[index - 1] : null;
}

// Um módulo só abre quando o anterior foi aprovado na prova.
export function isUnlocked(moduleId, progress) {
  const previous = previousModuleId(moduleId);
  if (!previous) return true;
  return Boolean(progress?.[previous]?.passed);
}

// `fullAccess` abre todos os módulos de uma vez (conta do dono do curso): o
// mapa continua existindo, só não depende da aprovação no módulo anterior.
export function unlockMap(progress, { fullAccess = false } = {}) {
  const map = {};
  for (const id of order) map[id] = fullAccess || isUnlocked(id, progress);
  return map;
}
