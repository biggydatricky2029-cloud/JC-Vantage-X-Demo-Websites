// The menu: pick a tab and its bowls roll in along the noodles. They turn exactly as far as they travel.
import {$, $$, ready, still} from './kit.js';

const tabs = $$('[role=tab]'), panels = tabs.map(t => $('#' + t.getAttribute('aria-controls'))), KEYS = panels.map(p => p.id); let on = -1, busy = 0;
const roll = (w, from, to, opts) => { const r = w.offsetWidth / 2; return w.animate([from, to].map(x => ({transform: `translateX(${x}px) rotate(${x / r}rad)`})), {easing: 'cubic-bezier(.16,.72,.28,1)', fill: 'backwards', ...opts}); };
const arrive = (p, way) => { if (still) return; $$('.row', p).forEach((row, q) => { const l = $$('.wheel', row), n = l.length; l.forEach((w, i) => roll(w, way * (innerWidth * 1.02 + 60 + (way > 0 ? i : n - 1 - i) * 30), 0, {duration: 950 + (way > 0 ? i : n - 1 - i) * 110 + q * 160})); $$('.words', row).forEach((t, i) => t.animate([{opacity: 0, transform: 'translateY(14px)'}, {opacity: 1, transform: 'none'}], {duration: 350, delay: 620 + i * 70 + q * 120, fill: 'backwards', easing: 'ease-out'})); }); };
const pick = (i, {quiet} = {}) => {
  if (i === on) return; const old = panels[on], next = panels[i], way = i > on ? 1 : -1, id = ++busy; on = i; tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; }); if (!quiet) history.replaceState(null, '', '#' + KEYS[i]);
  const show = () => { if (id !== busy) return; panels.forEach(p => { p.hidden = p !== next; }); arrive(next, way); };
  // What's on the noodles rolls off first
  if (!old || still || quiet) { show(); return; } $$('.words', old).forEach(t => t.animate([{opacity: 1}, {opacity: 0}], {duration: 160, fill: 'forwards'})); $$('.wheel', old).forEach((w, k) => roll(w, 0, -way * innerWidth * 1.1, {duration: 420 + k * 20, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'forwards'})); setTimeout(() => { show(); $$('.wheel,.words', old).forEach(x => x.getAnimations().forEach(a => a.cancel())); }, 400);
};
tabs.forEach((t, i) => { t.addEventListener('click', () => pick(i)); t.addEventListener('keydown', e => { const n = tabs.length, d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key], k = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : d ? (i + d + n) % n : -1; if (k < 0) return; e.preventDefault(); pick(k); tabs[k].focus(); }); });
// Nudge a bowl and it rocks
if (!still) $$('.wheel').forEach(w => w.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse' || w.getAnimations().length) return; const r = w.offsetWidth / 2, a = x => `translateX(${x}px) rotate(${x / r}rad)`; w.animate([a(0), a(r * .22), a(-r * .12), a(r * .05), a(0)].map(transform => ({transform})), {duration: 900, easing: 'ease-in-out'}); }));
const wanted = () => KEYS.indexOf(location.hash.slice(1)); addEventListener('hashchange', () => { const i = wanted(); if (i >= 0) pick(i); });
{ const i = wanted(); pick(Math.max(0, i), {quiet: true}); if (i >= 0) { const top = () => scrollTo({top: 0, behavior: 'instant'}); top(); addEventListener('load', () => setTimeout(top), {once: true}); } }
// When the owner's desk asks for a dish, its bowls are simply there
addEventListener('desk-show', e => { const i = panels.indexOf(e.target.closest('[role=tabpanel]')); if (i >= 0) pick(i, {quiet: true}); });
ready();
