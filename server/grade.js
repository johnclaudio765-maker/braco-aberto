// Validação das respostas. As respostas corretas vivem apenas aqui, no servidor:
// o cliente recebe o currículo sem gabarito e pergunta a cada exercício.

function normalize(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9#b\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Aceita "F#", "Fá sustenido", "fa sustenido", "F♯" etc.
const EQUIVALENTS = [
  ['c', 'do', 'dó'],
  ['d', 're', 'ré'],
  ['e', 'mi'],
  ['f', 'fa', 'fá'],
  ['g', 'sol'],
  ['a', 'la', 'lá'],
  ['b', 'si'],
];

function noteCandidates(raw) {
  const base = normalize(raw).replace(/♯/g, '#').replace(/♭/g, 'b');
  const spelled = base
    .replace(/\bsustenido\b/g, '#')
    .replace(/\bbemol\b/g, 'b')
    .replace(/\bmaior\b/g, '')
    .replace(/\bmenor\b/g, 'm')
    .replace(/\s+/g, '');
  const candidates = new Set([base, spelled, spelled.replace(/#/g, ' sustenido').trim()]);
  // troca sílaba por cifra: "fá#4" -> "f#4"
  let syllable = base;
  for (const group of EQUIVALENTS) {
    for (const form of group) {
      syllable = syllable.replace(new RegExp(`\\b${form}\\b`, 'g'), group[0]);
    }
  }
  candidates.add(syllable.replace(/\s+/g, ''));
  candidates.add(syllable.replace(/#/g, ' sustenido').replace(/\s+/g, ' ').trim());
  return [...candidates];
}

function gradeInput(exercise, response) {
  const given = normalize(response);
  if (!given) return false;
  const accepted = [exercise.answer, ...(exercise.accept ?? [])].flat();
  const pool = new Set();
  for (const item of accepted) {
    for (const candidate of noteCandidates(item)) pool.add(candidate);
  }
  return pool.has(given) || noteCandidates(response).some((candidate) => pool.has(candidate));
}

function gradeFret(exercise, response) {
  const string = Number(response?.string);
  const fret = Number(response?.fret);
  if (!Number.isInteger(string) || !Number.isInteger(fret)) return false;
  return exercise.targets.some((target) => target.string === string && target.fret === fret);
}

export function gradeExercise(exercise, response) {
  switch (exercise.type) {
    case 'quiz':
      return Number(response) === exercise.answer;
    case 'input':
      return gradeInput(exercise, response);
    case 'fret':
      return gradeFret(exercise, response);
    default:
      return false;
  }
}
