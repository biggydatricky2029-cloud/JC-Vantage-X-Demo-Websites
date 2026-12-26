// On every Silvers page: the phone menu, the opening hours, and the skier who rides the snow at the bottom of the page
import {$, $$, aspen, state} from './kit.js';
import {slopes} from './run.js';

{ const b = $('.more'), panel = $('#panel'), set = on => { panel.hidden = !on; b.setAttribute('aria-expanded', String(on)); b.textContent = on ? 'Close' : 'Menu'; document.documentElement.style.overflow = on ? 'hidden' : ''; }; b.addEventListener('click', () => set(panel.hidden)); $$('a', panel).forEach(a => a.addEventListener('click', () => set(false))); addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { set(false); b.focus(); } }); matchMedia('(min-width:1181px)').addEventListener('change', () => set(false)); addEventListener('pageshow', () => set(false)); }
{ const say = () => { const {min, date} = aspen(), d = date.getUTCDay(), end = d === 0 || d > 4 ? 900 : 840, t = min < 420 ? 'First chair is at 7 this morning.' : min < end ? `Open now. Last chair at ${end / 60 - 12}.` : 'Closed for today. First chair at 7 tomorrow.'; $$('.now').forEach(p => { p.textContent = t; }); $$('[data-day]').forEach(r => r.classList.toggle('today', +r.dataset.day === d)); }; say(); setInterval(say, 60000); }
if ($('.slope')) state.slopes = slopes();
