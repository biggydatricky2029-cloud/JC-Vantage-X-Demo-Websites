// On every Taco Piña page: opening hours, the list of things you want, the phone menu, sound and Spanish
import {sound} from './sound.js';
import {$, $$, aspen, clock, hoursOn, wants, setWant, store} from './kit.js';

/* ---- Open right now? ---- */
const open = $('.hello .open'), hours = $$('.hrs p'), tick = () => {
  const n = aspen(), t = hoursOn(n.day), on = t && n.min >= t[1] && n.min < t[2], next = hoursOn((n.day + 1) % 7); hours.forEach(p => p.classList.toggle('on', p.dataset.d.split(' ').map(Number).includes(n.day))); if (!open) return;
  open.hidden = false; open.style.setProperty('--dot', on ? '#4dff8b' : '#ff7b7b'); open.textContent = on ? `Usually open now, until ${clock(t[2])}` : t && n.min < t[1] ? `Closed right now. Usually opens at ${clock(t[1])}` : `Closed right now. Usually opens tomorrow at ${clock(next[1])}`;
}; tick(); setInterval(tick, 60000);

/* ---- Things you want ---- */
document.addEventListener('click', e => { const b = e.target.closest('[data-want]'); if (!b) return; const on = !wants.has(b.dataset.want); setWant(b.dataset.want, on); if (on) { sound.note(5); sound.note(7, .09); sound.note(9, .18); } }); wants.forEach(n => setWant(n)); setWant('');

/* ---- All pages, on a phone ---- */
{ const box = $('#stops'), btn = $('.more'), shut = () => box.close(); btn.addEventListener('click', () => { box.showModal(); btn.setAttribute('aria-expanded', 'true'); }); box.addEventListener('close', () => btn.setAttribute('aria-expanded', 'false')); box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-shut]')) shut(); }); }

/* ---- Sound: off until someone asks for it, and remembered from page to page ---- */
{ const b = $('.snd'), show = () => b.setAttribute('aria-pressed', String(sound.on)); if (store.get('sound')) { sound.arm(); show(); } b.addEventListener('click', () => { sound.toggle(); show(); store.set('sound', sound.on); }); }

/* ---- Español: loaded the first time someone asks for it ---- */
{ const b = $('.lang'), KEY = 'taco-pina-lang'; let es = null; const set = async on => { es ??= await import('./es.js'); es.speak(on); document.documentElement.lang = on ? 'es' : 'en'; b.textContent = on ? 'English' : 'Español'; b.lang = on ? 'en' : 'es'; try { localStorage.setItem(KEY, on ? 'es' : 'en'); } catch { /* It just won't be remembered. */ } }; b.addEventListener('click', () => set(document.documentElement.lang !== 'es')); let saved = ''; try { saved = localStorage.getItem(KEY) ?? ''; } catch { saved = ''; } if (saved === 'es') set(true); }
