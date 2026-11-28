// Desenho dos três gráficos do site: braço, diagrama de acorde e tablatura.

export const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];

const SOLFEGE = { C: 'Dó', D: 'Ré', E: 'Mi', F: 'Fá', G: 'Sol', A: 'Lá', B: 'Si' };

const STRING_DATA = {
  1: { name: 'e', pc: 4, octave: 4 },
  2: { name: 'B', pc: 11, octave: 3 },
  3: { name: 'G', pc: 7, octave: 3 },
  4: { name: 'D', pc: 2, octave: 3 },
  5: { name: 'A', pc: 9, octave: 2 },
  6: { name: 'E', pc: 4, octave: 2 },
};

const GAUGE = { 1: 0.8, 2: 1.1, 3: 1.5, 4: 2, 5: 2.5, 6: 3.1 };

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

export function noteAt(stringNumber, fret) {
  const data = STRING_DATA[stringNumber];
  if (!data) return null;
  const total = data.pc + fret;
  const name = NOTE_NAMES[total % 12];
  const octave = data.octave + Math.floor(total / 12);
  const solfege = `${SOLFEGE[name[0]]}${name.slice(1)}`;
  return {
    name,
    solfege,
    octave,
    label: `${name}${octave}`,
    ptLabel: `${solfege}${octave}`,
  };
}

export function renderFretboard(spec = {}, options = {}) {
  const fretCount = spec.fretCount ?? 12;
  const interactive = Boolean(options.onPick);
  const board = el('div', `fboard${interactive ? ' fboard--interactive' : ''}`);
  board.style.setProperty('--frets', String(fretCount + 1));

  const corner = el('div', 'fboard__num fboard__spacer');
  board.append(corner);
  for (let fret = 0; fret <= fretCount; fret += 1) {
    const number = el('div', `fboard__num${[3, 5, 7, 9, 12].includes(fret) ? ' fboard__num--mark' : ''}`);
    number.textContent = String(fret);
    board.append(number);
  }

  const marks = spec.marks ?? [];
  const markAt = (stringNumber, fret) => marks.find((mark) => mark.string === stringNumber && mark.fret === fret);

  for (const stringNumber of [1, 2, 3, 4, 5, 6]) {
    const label = el('div', 'fboard__string');
    const number = el('span', null, String(stringNumber));
    const name = el('b', null, STRING_DATA[stringNumber].name);
    label.append(number, name);
    board.append(label);

    for (let fret = 0; fret <= fretCount; fret += 1) {
      const cell = document.createElement(interactive ? 'button' : 'div');
      cell.className = `fboard__cell${fret === 1 ? ' fboard__cell--first' : ''}`;
      if (fret > 0) cell.style.setProperty('--gauge', `${GAUGE[stringNumber]}px`);
      else cell.style.setProperty('--gauge', '0px');

      if (interactive) {
        cell.type = 'button';
        cell.dataset.string = String(stringNumber);
        cell.dataset.fret = String(fret);
        const note = noteAt(stringNumber, fret);
        cell.setAttribute('aria-label', `Corda ${stringNumber}, casa ${fret}${note ? `, ${note.label}` : ''}`);
        cell.addEventListener('click', () => options.onPick({ string: stringNumber, fret }, cell));
      }

      const mark = markAt(stringNumber, fret);
      if (mark) {
        const badge = el('span', 'fmark', mark.label ?? '');
        cell.append(badge);
      }
      board.append(cell);
    }
  }

  return board;
}

function parseFrets(value) {
  if (Array.isArray(value)) return value.map((item) => (item === 'x' || item === 'X' ? 'x' : Number(item)));
  return [...String(value ?? '')].map((char) => {
    if (char === 'x' || char === 'X') return 'x';
    return Number(char);
  });
}

export function renderChordCard(item) {
  const frets = parseFrets(item.frets);
  const fingers = item.fingers ? parseFrets(item.fingers) : null;

  const wrap = el('div', 'chord');
  const name = el('p', 'chord__name', item.name ?? '');
  wrap.append(name);

  const status = el('div', 'chord__status');
  for (const fret of frets) {
    const mark = el('span', null, fret === 'x' ? '×' : fret === 0 ? '○' : '');
    status.append(mark);
  }
  wrap.append(status);

  const played = frets.filter((fret) => typeof fret === 'number' && fret > 0);
  const lowest = played.length ? Math.min(...played) : 1;
  const highest = played.length ? Math.max(...played) : 1;
  const start = item.baseFret ?? (highest > 4 ? lowest : 1);
  const rows = 5;

  const grid = el('div', `chord__grid${start > 1 ? ' chord__grid--moved' : ''}`);
  if (start > 1) {
    const fretMark = el('div', 'chord__fretmarks', `${start}ª`);
    grid.append(fretMark);
  }

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < 6; column += 1) {
      const cell = el('div', 'chord__cell');
      const fret = frets[column];
      const absoluteFret = start + row;
      if (typeof fret === 'number' && fret === absoluteFret) {
        const dot = el('span', 'chord__dot');
        const finger = fingers?.[column];
        dot.textContent = typeof finger === 'number' && finger > 0 && finger <= 4 ? String(finger) : '';
        cell.append(dot);
      }
      grid.append(cell);
    }
  }

  wrap.append(grid);
  return wrap;
}

export function renderChords(spec) {
  const wrap = el('div', 'chords');
  for (const item of spec.chords ?? []) wrap.append(renderChordCard(item));
  return wrap;
}

export function renderTab(spec) {
  const block = el('div', 'tab');
  for (const row of spec.rows ?? []) {
    const line = el('div', 'tab__row');
    line.append(el('span', 'tab__label', row.label ?? ''), el('span', 'tab__text', row.text ?? ''));
    block.append(line);
  }
  return block;
}

export function renderVisual(spec) {
  if (!spec) return null;
  let body = null;
  if (spec.type === 'fretboard') body = renderFretboard(spec);
  else if (spec.type === 'chords') body = renderChords(spec);
  else if (spec.type === 'tab') body = renderTab(spec);
  if (!body) return null;

  const figure = el('figure', 'figure');
  figure.append(body);
  if (spec.caption) figure.append(el('figcaption', 'figure__caption', spec.caption));
  return figure;
}
