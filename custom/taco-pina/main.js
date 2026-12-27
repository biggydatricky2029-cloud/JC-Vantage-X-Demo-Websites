// On every Taco Piña page: opening hours, today's prices, the phone menu and Spanish
import {$, $$, aspen, clock, hoursOn} from './kit.js';
import './live.js';

/* ---- Open right now? ---- */
const open = $('.hello .open'), hours = $$('.hrs [data-d]'), tick = () => {
  const n = aspen(), t = hoursOn(n.day), on = t && n.min >= t[1] && n.min < t[2], next = hoursOn((n.day + 1) % 7); hours.forEach(p => p.classList.toggle('on', p.dataset.d.split(' ').map(Number).includes(n.day))); if (!open) return;
  open.hidden = false; open.style.setProperty('--dot', on ? '#35a861' : '#c2493f'); open.textContent = on ? `Open now, until ${clock(t[2])}` : t && n.min < t[1] ? `Closed now. Opens at ${clock(t[1])}` : `Closed now. Opens tomorrow at ${clock(next[1])}`;
}; tick(); setInterval(tick, 60000);

/* ---- All pages, on a phone ---- */
{ const box = $('#pages'), btn = $('.more'), shut = () => box.close(); btn.addEventListener('click', () => { box.showModal(); btn.setAttribute('aria-expanded', 'true'); }); box.addEventListener('close', () => btn.setAttribute('aria-expanded', 'false')); box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-shut]')) shut(); }); }

/* ---- Español: loaded the first time someone asks for it ---- */
{ const b = $('.lang'), KEY = 'taco-pina-lang'; let es = null; const set = async on => { es ??= await import('./es.js'); es.speak(on); document.documentElement.lang = on ? 'es' : 'en'; b.textContent = on ? 'English' : 'Español'; b.lang = on ? 'en' : 'es'; try { localStorage.setItem(KEY, on ? 'es' : 'en'); } catch { /* It just won't be remembered. */ } }; b.addEventListener('click', () => set(document.documentElement.lang !== 'es')); let saved = ''; try { saved = localStorage.getItem(KEY) ?? ''; } catch { saved = ''; } if (saved === 'es') set(true); }
