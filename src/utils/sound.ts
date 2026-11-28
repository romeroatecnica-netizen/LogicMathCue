let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playCueTone(type: 'correct' | 'wrong' | 'hint' | 'finish', enabled: boolean) {
  if (!enabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const playNote = (freq: number, start: number, duration: number, gainPeak: number, wave: OscillatorType = 'sine') => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  if (type === 'correct') {
    playNote(587.33, now, 0.11, 0.06, 'triangle');
    playNote(880, now + 0.07, 0.16, 0.06, 'triangle');
  } else if (type === 'wrong') {
    playNote(240, now, 0.14, 0.05, 'sine');
    playNote(190, now + 0.09, 0.18, 0.045, 'sine');
  } else if (type === 'hint') {
    playNote(659.25, now, 0.12, 0.04, 'sine');
  } else if (type === 'finish') {
    playNote(523.25, now, 0.12, 0.055, 'triangle');
    playNote(659.25, now + 0.09, 0.12, 0.055, 'triangle');
    playNote(783.99, now + 0.18, 0.22, 0.06, 'triangle');
  }
}
