// The floating market: pick a boat to see what it sells, then pick a dish and the bowl fills with it
import {host} from './host.js';
import {water} from './water.js';
import {$, $$, D, LUNCH, OPEN, aspen, clamp, ready, small, still, watch, words} from './kit.js';

const boats = $$('.skiff'), panels = $$('.deck [role=tabpanel]'), KEYS = panels.map(p => p.id), dishes = $$('.dish'), plate = $('.plate'), say = $('#say'), CHILI = '<svg class="chili" viewBox="0 0 24 24" role="img" aria-label="Spicy"><path d="M5 5c1 9 6 14 15 14-3 3-10 3-14-1S2 9 5 5z" fill="#e5341f"/><path d="M4 6q0-3 3-4" fill="none" stroke="#2f8a3c" stroke-width="2.500" stroke-linecap="round"/></svg>'; let on = -1, active = null;
const bowl = host($('.n-menu'), {mood: d => ({hot: D.dishes[d]?.t.includes('hot') ? .5 : 0})}), fleet = $('.fleet'), cw = $('.water', fleet), canal = water(cw); watch(cw, (t, dt) => canal.draw(still ? 1 : t, dt, null));

/* ---- A dish ---- */
const voice = () => window.speechSynthesis?.getVoices().find(v => v.lang.toLowerCase().startsWith('th')), hear = () => { say.hidden = !(voice() && D.dishes[active?.dataset.dish]?.th); }; window.speechSynthesis?.addEventListener?.('voiceschanged', hear);
const pick = (b, quiet) => {
  if (b === active) return; active = b; dishes.forEach(d => d.classList.toggle('on', d === b)); const d = D.dishes[b.dataset.dish]; bowl.serve(b.dataset.dish);
  $('h2', plate).textContent = b.dataset.name; $('.d', plate).textContent = d.d; $('.tags', plate).innerHTML = d.t.map(t => t === 'hot' ? CHILI : `<small>${t[0].toUpperCase()}${t.slice(1)}</small>`).join(''); $('.thai b', plate).textContent = d.th ?? ''; hear();
  // On a phone the bowl sits above the dishes, so bring it into view if it has scrolled away
  if (!quiet && small()) { const r = $('.stage').getBoundingClientRect(); if (r.top < 40) scrollTo({top: scrollY + r.top - 66, behavior: still ? 'auto' : 'smooth'}); }
};
dishes.forEach(b => b.addEventListener('click', () => pick(b)));
say.addEventListener('click', () => { const u = new SpeechSynthesisUtterance(D.dishes[active.dataset.dish].th); u.voice = voice(); u.lang = 'th-TH'; u.rate = .8; speechSynthesis.cancel(); speechSynthesis.speak(u); });

/* ---- A boat ---- */
const board = (i, {user, name} = {}) => {
  if (i === on && !name) return; const list = $$('.dish', panels[i]); if (i !== on) { on = i; boats.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; }); panels.forEach((p, k) => { p.hidden = k !== i; }); }
  const row = boats[i].parentElement, c = cw.getBoundingClientRect(), r = boats[i].getBoundingClientRect(); if (row.scrollWidth > row.clientWidth) row.scrollTo({left: boats[i].offsetLeft - row.clientWidth / 2 + r.width / 2, behavior: user && !still ? 'smooth' : 'auto'}); if (user) canal.splash(r.left + r.width / 2 - c.left, clamp(r.bottom - c.top - 14, 10, c.height), 1.1);
  if (user) history.replaceState(null, '', '#' + KEYS[i]); pick(list.find(b => b.dataset.name === name) ?? list.find(b => !b.classList.contains('no')) ?? list[0], true);
};
boats.forEach((b, i) => { b.addEventListener('click', () => board(i, {user: true})); b.addEventListener('keydown', e => { const n = boats.length, d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key], k = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : d ? (i + d + n) % n : -1; if (k < 0) return; e.preventDefault(); board(k, {user: true}); boats[k].focus(); }); });

/* ---- Only what you eat ---- */
{
  const want = new Set(), out = $('.fits output'), ok = t => [...want].every(w => w === 'mild' ? !t.includes('hot') : w === 'vegan' ? t.includes('vegan') || t.includes('vegan option') : t.includes(w));
  const sift = () => { let n = 0; panels.forEach((p, i) => { let left = 0; $$('.dish', p).forEach(b => { const yes = ok(b.dataset.tags.split(',')); b.classList.toggle('no', !yes); b.disabled = !yes; if (yes) left++; }); boats[i].classList.toggle('empty', !left); if (i && i < panels.length - 1) n += left; }); out.textContent = want.size ? n ? `${n} of 40 dishes. ${want.has('vegan') ? 'Some are made vegan when you ask.' : ''}` : 'Nothing fits all of that. Ask us, we’ll cook something.' : ''; if (active?.classList.contains('no')) { const b = $('.dish:not(.no)', panels[on]); if (b) pick(b, true); } };
  $$('[data-fit]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.fit; if (want.has(k)) want.delete(k); else want.add(k); b.setAttribute('aria-pressed', String(want.has(k))); sift(); }));
}

/* ---- Lunch: on from 11 to 3 ---- */
const noon = $('.noon'), tick = () => { const m = aspen().min; noon.textContent = m >= OPEN && m < LUNCH ? `It’s on now, for another ${words(LUNCH - m)}.` : `The next one starts in ${words(m < OPEN ? OPEN - m : OPEN + 1440 - m)}.`; }; tick(); setInterval(tick, 30000);

/* ---- Where to start: the dish or the boat in the address, or lunch at lunchtime, or the noodles ---- */
{
  const dish = new URLSearchParams(location.search).get('dish'), i = dish ? panels.findIndex((p, k) => k && $$('.dish', p).some(b => b.dataset.dish === dish)) : KEYS.indexOf(location.hash.slice(1)), m = aspen().min; board(i >= 0 ? i : m >= OPEN && m < LUNCH - 15 ? 0 : KEYS.indexOf('noodles-rice'), {name: dish ?? ''}); if (location.hash) { const top = () => scrollTo({top: 0, behavior: 'instant'}); top(); addEventListener('load', () => setTimeout(top), {once: true}); }
  addEventListener('hashchange', () => { const k = KEYS.indexOf(location.hash.slice(1)); if (k >= 0) board(k); });
}
// When the owner's desk asks for a dish, call its boat over
addEventListener('desk-show', e => { const i = panels.indexOf(e.target.closest('[role=tabpanel]')); if (i >= 0) board(i, {name: e.target.dataset.name}); });
ready();
