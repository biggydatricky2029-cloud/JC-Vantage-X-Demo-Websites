// Tony's: five dishes, five parts of a reggae rhythm, made live in the browser. Nothing plays until it's tapped.
import {make, list, money, still} from './kit.js';

const PARTS = [['Jerk chicken meal', 'Jerk chicken', 'drums'], ['Curry goat meal', 'Curry goat', 'bass'], ['Oxtail meal', 'Oxtail', 'organ'], ['Rice and peas', 'Rice and peas', 'guitar'], ['Fried plantains', 'Fried plantains', 'melodica']];
const STEP = 60 / 74 / 2, hz = n => 440 * 2 ** ((n - 69) / 12);
// Two bars each, in eighth notes. Numbers are MIDI notes, 0 is a rest.
const BASS = [45, 0, 45, 48, 0, 52, 50, 48, 43, 0, 43, 47, 0, 50, 48, 47], CHORDS = [[57, 60, 64], [55, 59, 62]];
const TUNE = [0, 0, 76, 74, 72, 0, 69, 0, 0, 67, 69, 71, 0, 0, 0, 0, 0, 0, 72, 74, 76, 0, 79, 0, 76, 74, 71, 0, 67, 0, 0, 0];

const band = () => {
  const ctx = new (window.AudioContext ?? window.webkitAudioContext)(), out = ctx.createGain(), echo = ctx.createDelay(1), back = ctx.createGain(), soft = ctx.createBiquadFilter();
  out.gain.value = .55; echo.delayTime.value = STEP * 1.5; back.gain.value = .36; soft.type = 'lowpass'; soft.frequency.value = 1900;
  echo.connect(soft).connect(back).connect(echo); soft.connect(out); out.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
  const hiss = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate); hiss.getChannelData(0).forEach((_, i, a) => { a[i] = Math.random() * 2 - 1; });
  const voice = (t, len, level, filter, freq, wet) => {
    const g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = filter; f.frequency.value = freq; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(level, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    f.connect(g).connect(out); if (wet) g.connect(echo);
    return f;
  };
  const tone = (into, type, freq, t, len, bend) => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t); if (bend) o.frequency.exponentialRampToValueAtTime(bend, t + .13); o.connect(into); o.start(t); o.stop(t + len + .02); return o; };
  const noise = (into, t, len) => { const n = ctx.createBufferSource(); n.buffer = hiss; n.connect(into); n.start(t, Math.random() * .2, len); };
  const play = [
    (s, t) => { noise(voice(t, .045, s % 2 ? .1 : .055, 'highpass', 7600), t, .05); if (s % 8 === 4) { tone(voice(t, .26, .95, 'lowpass', 900), 'sine', 128, t, .26, 44); noise(voice(t, .15, .34, 'bandpass', 1700, true), t, .16); } if (s % 16 === 15) noise(voice(t, .08, .16, 'bandpass', 2300, true), t, .09); },
    (s, t) => { const n = BASS[s % 16]; if (n) { const v = voice(t, STEP * 1.25, .62, 'lowpass', 380); tone(v, 'triangle', hz(n - 12), t, STEP * 1.3); tone(v, 'sine', hz(n - 12), t, STEP * 1.3); } },
    (s, t) => { const c = CHORDS[Math.floor(s / 8) % 2]; if (s % 2 === 0) { const u = t + STEP / 2, v = voice(u, .1, .085, 'lowpass', 1500); c.forEach(n => tone(v, 'square', hz(n), u, .1)); } },
    (s, t) => { if (s % 4 === 2) { const c = CHORDS[Math.floor(s / 8) % 2], v = voice(t, .11, .17, 'highpass', 620, s % 8 === 6); c.forEach(n => tone(v, 'sawtooth', hz(n + 12), t, .11)); } },
    (s, t) => { const n = TUNE[s % 32]; if (n) { const v = voice(t, STEP * 1.5, .11, 'lowpass', 2100, true); tone(v, 'sawtooth', hz(n), t, STEP * 1.5).detune.setValueAtTime(5, t); tone(v, 'sawtooth', hz(n), t, STEP * 1.5).detune.setValueAtTime(-6, t); } }
  ];
  return {ctx, play};
};

export default (root, {menu, cart, options}) => {
  const on = new Set(), rack = make('div', {class: 'rack'}), out = make('p', {class: 'say', role: 'status'}), buy = make('button', {class: 'btn', type: 'button'}), hush = make('button', {class: 'btn alt', type: 'button'}, 'Stop the music');
  const at = k => menu.findIndex(m => m.name === PARTS[k][0]), price = k => options(menu[at(k)])[0][1];
  let set, timer, step = 0, next = 0;
  const beat = (k, wait) => { if (!still) setTimeout(() => rack.children[k].firstChild.animate([{scale: 1.09}, {scale: 1}], {duration: 260, easing: 'ease-out'}), wait); };
  const loop = () => {
    while (next < set.ctx.currentTime + .22) {
      on.forEach(k => { set.play[k](step, next); if (step % 2 === 0) beat(k, (next - set.ctx.currentTime) * 1000); });
      step = (step + 1) % 32; next += STEP;
    }
  };
  const stop = () => { clearInterval(timer); timer = 0; set?.ctx.suspend(); };
  const start = () => { set ??= band(); set.ctx.resume(); if (timer) return; next = set.ctx.currentTime + .06; step = 0; timer = setInterval(loop, 60); loop(); };
  const total = () => [...on].reduce((a, k) => a + price(k), 0);
  const draw = () => {
    [...rack.children].forEach((b, k) => b.setAttribute('aria-pressed', String(on.has(k))));
    out.textContent = on.size ? `${list([...on].map((k, i) => i ? PARTS[k][1].toLowerCase() : PARTS[k][1]))} on ${list([...on].map(k => PARTS[k][2]))}.` : 'Tap a speaker to start. Your sound comes on.';
    buy.hidden = hush.hidden = !on.size; buy.textContent = `Order this, ${money(total())}`;
  };
  PARTS.forEach(([dish, name, part], k) => rack.append(make('button', {type: 'button', 'aria-pressed': 'false', onclick() { on.has(k) ? on.delete(k) : on.add(k); on.size ? start() : stop(); draw(); }}, make('i', {}, make('img', {src: menu[at(k)].small, alt: '', loading: 'lazy'})), make('b', {}, name), make('span', {}, part[0].toUpperCase() + part.slice(1)))));
  hush.onclick = () => { on.clear(); stop(); draw(); };
  buy.onclick = () => { on.forEach(k => cart.add(`${at(k)}-0`, {name: menu[at(k)].name, option: options(menu[at(k)])[0][0], price: price(k), src: menu[at(k)].small})); buy.textContent = 'Added'; setTimeout(draw, 1100); };
  // Silence when the section scrolls away or the tab is hidden
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && timer) hush.onclick(); }).observe(root);
  document.addEventListener('visibilitychange', () => { if (document.hidden && timer) hush.onclick(); });
  root.append(rack, make('div', {class: 'row'}, out, make('div', {class: 'btns'}, buy, hush))); draw();
};
