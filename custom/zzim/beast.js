// Brings a tiger to life: his eyes follow you, he blinks, and he can open his mouth and chew
import {$$, calm, clamp, mix} from '../kit/kit.js';
import {mouth} from './mouth.mjs';
export const beast = svg => { const P = $$('.pupil', svg), parts = ['chin', 'jaw', 'tongue', 'low'].map(k => [k, $$('.' + k, svg)[0]]), clip = $$('.jawclip', svg)[0]; let k = 0, w = 1, moving = 0;
  const set = (a, b = 1) => { k = a; w = b; const m = mouth(a, b); for (const [n, el] of parts) el.setAttribute('d', m[n]); clip.setAttribute('d', m.jaw); };
  const look = (x, y) => { const r = svg.getBoundingClientRect(); if (!r.width) return; [240, 400].forEach((cx, i) => { const dx = x - r.left - cx / 660 * r.width, dy = y - r.top - 194 / 690 * r.height, d = Math.hypot(dx, dy) || 1, q = clamp(d / (r.width * .32)) * 15; P[i].setAttribute('transform', `translate(${(dx / d * q).toFixed(1)} ${(dy / d * q).toFixed(1)})`); }); };
  addEventListener('pointermove', e => look(e.clientX, e.clientY), {passive: true});
  // Go from one mouth to another
  const to = (a, b = 1, ms = 220) => new Promise(done => { const k0 = k, w0 = w, id = ++moving, t0 = performance.now(); if (calm) { set(a, b); done(); return; } const go = t => { if (id !== moving) { done(); return; } const q = clamp((t - t0) / ms), z = q * q * (3 - 2 * q); set(mix(k0, a, z), mix(w0, b, z)); if (q < 1) requestAnimationFrame(go); else done(); }; requestAnimationFrame(go); });
  const chew = async n => { svg.classList.add('glad'); for (let i = 0; i < n; i++) { await to(.16, i % 2 ? .82 : .92, 150); await to(0, i % 2 ? .92 : .84, 150); } svg.classList.remove('glad'); await to(0, 1, 160); };
  const blink = () => { svg.classList.add('blink'); setTimeout(() => svg.classList.remove('blink'), 130); setTimeout(blink, 2400 + Math.random() * 3600); }; if (!calm) setTimeout(blink, 1800);
  return {look, to, chew, set}; };
