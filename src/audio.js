// Procedural Web Audio API sound effects
let audioCtx = null;

function getCtx() {
  if (!audioCtx && typeof window !== "undefined") {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  return audioCtx;
}

export function playTone(freq, duration = 0.12, type = "sine", volume = 0.08) {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === "suspended") ctx.resume();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

export function playSpottedSound() {
  playTone(523.25, 0.1, "triangle", 0.1);
  setTimeout(() => playTone(659.25, 0.16, "triangle", 0.1), 80);
}

export function playAlarmSound() {
  playTone(180, 0.25, "sawtooth", 0.1);
}

export function playVictorySound() {
  playTone(523.25, 0.12, "triangle", 0.1);
  setTimeout(() => playTone(659.25, 0.12, "triangle", 0.1), 110);
  setTimeout(() => playTone(783.99, 0.28, "triangle", 0.12), 220);
}
