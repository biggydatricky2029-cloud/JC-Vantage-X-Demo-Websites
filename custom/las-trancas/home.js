// The gate. Scrolling slides the poles out, and so does pushing one, or the button.
import {$, $$, clamp, ease, calm, ready} from '../kit/kit.js';
const gate = $('.gate'), poles = $$('.pole'), btn = $('#slide'), inside = $('#inside'), S = poles.map((el, i) => ({el, side: i % 2 ? 1 : -1, at: 0, to: 0, held: false})); let on = false, last = 0, open = false;
const scrolled = () => { const room = gate.offsetHeight - innerHeight; return room < 20 ? 0 : clamp(scrollY / (room * .9)); };
const draw = t => {
  const dt = Math.min(.05, (t - last) / 1000 || .016), p = scrolled(); last = t; let busy = false;
  S.forEach((s, i) => { if (!s.held) { const d = s.to - s.at; s.at = Math.abs(d) < .0015 || calm ? s.to : s.at + d * (1 - Math.exp(-dt * 6.5)); if (s.at !== s.to) busy = true; } const k = Math.max(s.at, ease(clamp((p - i * .06) / .68))); s.now = k; s.el.style.transform = `translate3d(${(s.side * k * 122).toFixed(2)}vw,${(k * k * 1.2).toFixed(2)}vh,0) rotate(${(s.side * k * (i % 2 ? 1.1 : -1.4)).toFixed(2)}deg)`; s.el.style.visibility = k > .995 ? 'hidden' : ''; });
  const was = open; open = S.filter(s => s.now > .62).length > 3; if (open !== was) { gate.classList.toggle('slid', open); inside.inert = !open; btn.textContent = open ? 'Close the gate' : 'Open the gate'; btn.setAttribute('aria-expanded', open); }
  on = busy; if (busy) requestAnimationFrame(draw);
};
const wake = () => { if (!on) { on = true; last = performance.now(); requestAnimationFrame(draw); } };
// Opened by hand, the gate doesn't need the extra scrolling room under it
const slide = go => { if (!scrollY) gate.classList.toggle('held', go); S.forEach((s, i) => setTimeout(() => { s.to = go ? 1 : 0; wake(); }, calm ? 0 : i * 85)); };
btn.addEventListener('click', () => { const go = !open; if (!go && scrollY > 4) scrollTo({top: 0, behavior: calm ? 'auto' : 'smooth'}); slide(go); });
S.forEach(s => { let x0 = 0, from = 0, moved = 0, v = 0, lx = 0, lt = 0; const W = () => innerWidth * 1.22;
  s.el.addEventListener('pointerdown', e => { if (e.button) return; s.held = true; x0 = lx = e.clientX; lt = e.timeStamp; from = s.at * s.side * W(); moved = v = 0; s.el.setPointerCapture(e.pointerId); });
  s.el.addEventListener('pointermove', e => { if (!s.held) return; const x = from + e.clientX - x0; moved = Math.max(moved, Math.abs(e.clientX - x0)); v = (e.clientX - lx) / Math.max(1, e.timeStamp - lt); lx = e.clientX; lt = e.timeStamp; if (Math.abs(x) > 3) s.side = Math.sign(x); s.at = clamp(Math.abs(x) / W()); wake(); });
  const drop = () => { if (!s.held) return; s.held = false; const go = moved < 7 || s.at > .2 || Math.abs(v) > .5; if (Math.abs(v) > .5) s.side = Math.sign(v); s.to = go ? 1 : 0; wake(); if (S.every(q => q.to)) gate.classList.toggle('held', !scrollY); }; s.el.addEventListener('pointerup', drop); s.el.addEventListener('pointercancel', () => { s.held = false; s.to = 0; wake(); }); });
addEventListener('scroll', wake, {passive: true}); addEventListener('resize', wake); if (calm) gate.classList.add('held');
wake(); ready();
