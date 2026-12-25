// Robert Flowers: eight strings, most of them out. Two strings a little apart make a wobble you can hear. Close the gap and the flower opens.
import {make, slider, status, clamp, still, messageButton} from './kit.js';
import {bloom, COLORS, NAMES} from './blooms.js';

const NOTE = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'], HZ = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25];
const ODE = [2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 2, 1, 1], BEAT = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, .5, 2];

export default root => {
  let ac = null, off = [], now = 2, voice = null, raf = 0, last = 0, phase = 0, loud = 0, playing = false; const out = status(), garden = make('div', {class: 'garden', role: 'group', 'aria-label': 'Notes'}), cv = make('canvas', {class: 'wave', width: 900, height: 160, 'aria-hidden': 'true'}), g = cv.getContext('2d');
  const near = c => Math.abs(c) <= 2, open = c => clamp(1 - Math.abs(c) / 52, .04, 1) ** 1.3, left = () => off.filter(c => !near(c)).length;
  const paint = i => { const h = plants[i].querySelector('.head2'); h.innerHTML = ''; h.innerHTML = bloom(NAMES[i % 3], ...COLORS[i], near(off[i]) ? 1 : open(off[i]) * .8); };
  // Move the petals that are there, so they glide instead of jumping
  const move = i => { const o = near(off[i]) ? 1 : open(off[i]) * .8, ps = [...plants[i].querySelectorAll('.pt')], n = ps.length; ps.forEach((p, k) => { p.style.transform = `rotate(${((k / n * 360 - 180 + 180 / n) * o).toFixed(1)}deg) scale(${(.62 + o * .38).toFixed(2)})`; }); plants[i].querySelector('.ct').style.transform = `scale(${o})`; plants[i].setAttribute('aria-label', `${NOTE[i]}, ${near(off[i]) ? 'in tune' : 'out of tune'}`); };
  // One key: two strings, each with a few overtones, and a hammer's decay
  const strike = (i, t = 0, long = 3.2, vol = .2) => {
    ac ??= new AudioContext(); ac.resume(); const at = ac.currentTime + t, amp = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(3600, at); lp.frequency.exponentialRampToValueAtTime(900, at + long); amp.gain.setValueAtTime(0, at); amp.gain.linearRampToValueAtTime(vol, at + .008); amp.gain.exponentialRampToValueAtTime(.0005, at + long); lp.connect(amp).connect(ac.destination);
    const strings = [0, off[i]].map(c => [1, 2, 3].map(m => { const o = ac.createOscillator(), k = ac.createGain(); o.type = m === 1 ? 'triangle' : 'sine'; o.frequency.value = HZ[i] * m * 2 ** (c / 1200); k.gain.value = [.5, .16, .07][m - 1]; o.connect(k).connect(lp); o.start(at); o.stop(at + long + .1); return [o, m]; })); return {amp, second: strings[1], i, end: at + long};
  };
  const hit = i => { const p = plants[i]; p.classList.remove('hit'); void p.offsetWidth; p.classList.add('hit'); setTimeout(() => p.classList.remove('hit'), 360); };
  const wake = () => { last = performance.now(); raf ||= requestAnimationFrame(draw); };
  const draw = t => {
    const dt = Math.min(.05, (t - last) / 1000); last = t; const w = 900, h = 160, gap = HZ[now] * (2 ** (off[now] / 1200) - 1); phase += dt; loud = Math.max(0, loud - dt * .32); g.clearRect(0, 0, w, h); const [c] = COLORS[now]; g.strokeStyle = c; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath();
    for (let x = 0; x <= w; x += 3) { const s = x / w * 1.1, env = Math.abs(Math.cos(Math.PI * gap * (s + (still ? 0 : phase * .35)))), y = h / 2 + Math.sin(x * .16 * (1 + now * .05)) * env * (12 + loud * 58); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); raf = loud > 0 && !still ? requestAnimationFrame(draw) : 0;
  };
  const tell = () => { const c = off[now], n = left(); out.textContent = near(c) ? n ? `${NOTE[now]} is in tune. ${n} ${n === 1 ? 'note' : 'notes'} to go.` : 'The whole octave’s in tune. Play something.' : Math.abs(c) < 9 ? 'So close. The wobble’s slow now.' : `${NOTE[now]} is ${c > 0 ? 'sharp' : 'flat'}. Hear it wobble?`; };
  const select = (i, sound = true) => { now = i; plants.forEach((p, k) => p.setAttribute('aria-pressed', String(k === i))); lever.querySelector('input').value = off[i]; if (sound) { voice = strike(i); loud = 1; hit(i); } wake(); tell(); };
  const plants = NOTE.map((n, i) => { const b = make('button', {class: 'plant', type: 'button', onclick: () => select(i)}); const tall = 96 + (i * 37) % 44; b.innerHTML = `<svg viewBox="0 0 100 200" aria-hidden="true"><path d="M50 200Q${i % 2 ? 62 : 38} ${200 - tall / 2} 50 ${200 - tall}" stroke="#2f7d4f" stroke-width="6" fill="none"/><path d="M50 176q-26-4-32-28 26 0 32 28zM52 160q24-6 28-28-24 4-28 28z" fill="#2f7d4f"/><g transform="translate(50 ${200 - tall})"><g class="head2"></g></g></svg><span class="key">${n}</span>`; return b; });
  const lever = slider('Tuning lever', {min: -60, max: 60, step: 1, value: 0}, v => {
    if (!off.length) return; const was = near(off[now]); off[now] = near(v) ? 0 : v; move(now); if (!voice || voice.i !== now || ac.currentTime > voice.end - 1.2) { voice = strike(now, 0, 4, .17); } else voice.second.forEach(([o, m]) => { o.frequency.value = HZ[now] * m * 2 ** (off[now] / 1200); }); loud = 1; wake(); if (!was && near(v)) hit(now); tell();
  });
  const song = make('button', {class: 'btn', type: 'button', onclick() { if (playing) return; playing = true; song.disabled = true; let t = 0; const bad = left(); ODE.forEach((i, k) => { strike(i, t, 1.3 * BEAT[k], .24); setTimeout(() => hit(i), t * 1000); t += .42 * BEAT[k]; }); out.textContent = bad ? 'Oof. Beethoven deserved better.' : 'There it is. Lovely.'; setTimeout(() => { playing = false; song.disabled = false; }, t * 1000); }}, 'Play Ode to Joy');
  const upset = () => { off = NOTE.map((_, i) => [1, 4].includes(i) ? 0 : (Math.random() < .5 ? -1 : 1) * (18 + Math.floor(Math.random() * 36))); plants.forEach((_, i) => { paint(i); move(i); }); select(2, false); };
  garden.append(...plants); root.append(garden, make('div', {class: 'bench2'}, make('div', {class: 'side'}, lever, cv), make('div', {class: 'side'}, out, make('div', {class: 'btns'}, song, messageButton('Book a tuning', () => 'My piano could use a tuning. It’s an upright or a grand (delete one), and it was last tuned about ___ ago. When could you come by?'), make('button', {class: 'link', type: 'button', onclick: upset}, 'Knock it out of tune'))))); upset(); out.textContent = 'Six of these eight are out. Tap a note to hear it.';
};
