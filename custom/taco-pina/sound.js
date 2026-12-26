// Everything you hear is made on the spot: a marimba, a stick hitting papier-mâché, and paper flying. Silent until someone turns it on.
let ctx = null, out = null, on = false;
const SCALE = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
const start = () => { if (ctx) return; ctx = new (window.AudioContext || window.webkitAudioContext)(); const c = ctx.createDynamicsCompressor(); out = ctx.createGain(); out.gain.value = .5; out.connect(c); c.connect(ctx.destination); };
const ping = (f, at, level, fade) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(level, at + .004); g.gain.exponentialRampToValueAtTime(.0001, at + fade); o.connect(g); g.connect(out); o.start(at); o.stop(at + fade + .02); };
const hiss = (at, long, type, f, q, level) => { const n = Math.ceil(ctx.sampleRate * long), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = ctx.createBufferSource(), w = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; w.type = type; w.frequency.value = f; w.Q.value = q; g.gain.value = level; s.connect(w); w.connect(g); g.connect(out); s.start(at); };
const ready = () => on && ctx?.state === 'running';
export const sound = {
  get on() { return on; },
  // Turned on earlier, on another page: browsers wait for the first tap or key before they let it play
  arm() { on = true; const go = () => { start(); ctx.resume(); ['pointerdown', 'keydown'].forEach(k => removeEventListener(k, go)); }; ['pointerdown', 'keydown'].forEach(k => addEventListener(k, go)); },
  toggle() { on = !on; if (on) { start(); ctx.resume().then(() => { [4, 6, 7, 9].forEach((n, i) => sound.note(n, i * .085)); }); } return on; },
  // A wooden bar: the note, a quick overtone two octaves up, and the click of the mallet
  note(n, wait = 0, level = .5) { if (!ready()) return; const f = SCALE[Math.max(0, Math.min(SCALE.length - 1, n))], t = ctx.currentTime + wait; ping(f, t, level, .9); ping(f * 3.93, t, level * .22, .16); ping(f * 9.2, t, level * .07, .05); hiss(t, .012, 'bandpass', 2400, 1, level * .3); },
  plop() { if (!ready()) return; const t = ctx.currentTime; for (let i = 0; i < 5; i++) hiss(t + i * .055 + Math.random() * .02, .045, 'bandpass', 500 + Math.random() * 700, 1.1, 1.3); },
  whack(k) { if (!ready()) return; const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(170 - k * 8, t); o.frequency.exponentialRampToValueAtTime(55, t + .16); g.gain.setValueAtTime(.9, t); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g); g.connect(out); o.start(t); o.stop(t + .22); hiss(t, .09, 'bandpass', 900, .7, .9); hiss(t + .02, .22, 'highpass', 3000, .5, .14); },
  burst() { if (!ready()) return; const t = ctx.currentTime; hiss(t, .5, 'bandpass', 700, .5, .9); hiss(t + .05, 1.1, 'highpass', 3600, .4, .22); [0, 2, 4, 5, 7, 9, 10, 9, 10, 11].forEach((n, i) => sound.note(n, .12 + i * .075, .42)); }
};
