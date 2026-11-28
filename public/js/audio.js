// Som do violão: corda dedilhada sintetizada (Karplus–Strong) no navegador.
// Nenhum arquivo de áudio é necessário — a nota é calculada na hora.

const OPEN_MIDI = { 6: 40, 5: 45, 4: 50, 3: 55, 2: 59, 1: 64 };

let context = null;
const buffers = new Map();

export function midiFor(stringNumber, fret) {
  return (OPEN_MIDI[stringNumber] ?? 40) + Number(fret ?? 0);
}

export function frequencyFor(stringNumber, fret) {
  return 440 * 2 ** ((midiFor(stringNumber, fret) - 69) / 12);
}

function getContext() {
  if (!context) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  }
  return context;
}

export async function unlockAudio() {
  const ctx = getContext();
  if (ctx && ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      /* o navegador decide quando liberar */
    }
  }
  return Boolean(ctx);
}

// Karplus–Strong: ruído curto filtrado em laço, como uma corda real.
function buildBuffer(midi) {
  const ctx = getContext();
  if (!ctx) return null;
  const cached = buffers.get(midi);
  if (cached) return cached;

  const frequency = 440 * 2 ** ((midi - 69) / 12);
  const sampleRate = ctx.sampleRate;
  const delayLength = Math.max(2, Math.round(sampleRate / frequency));
  const duration = 2.6;
  const total = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(1, total, sampleRate);
  const data = buffer.getChannelData(0);

  const ring = new Float32Array(delayLength);
  for (let i = 0; i < delayLength; i += 1) ring[i] = Math.random() * 2 - 1;

  const isBass = midi < 50;
  const damping = isBass ? 0.9975 : 0.996;
  let index = 0;
  for (let i = 0; i < total; i += 1) {
    const current = ring[index];
    const next = ring[(index + 1) % delayLength];
    ring[index] = (current + next) * 0.5 * damping;
    // envelope suave para não estalar no início e no fim
    const fade = i < 60 ? i / 60 : Math.min(1, (total - i) / (sampleRate * 0.25));
    data[i] = current * 0.55 * fade;
    index = (index + 1) % delayLength;
  }

  buffers.set(midi, buffer);
  return buffer;
}

export function playNote(stringNumber, fret, { gain = 0.9 } = {}) {
  const ctx = getContext();
  if (!ctx) return false;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});

  const buffer = buildBuffer(midiFor(stringNumber, fret));
  if (!buffer) return false;

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 4200;

  const amp = ctx.createGain();
  amp.gain.value = gain;

  source.connect(filter).connect(amp).connect(ctx.destination);
  source.start();
  return true;
}

export function isAudioReady() {
  return Boolean(getContext());
}
