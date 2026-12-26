// On every Big Wrap page: the order, the dialogs and the opening hours
import {$, $$, aspen} from './kit.js';
import './order.js';
// What passes across the screen between pages. It's fetched early, so it's there when someone leaves.
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) addEventListener('load', () => { new Image().src = '/photos/big-wrap/roll.webp'; }, {once: true});

$$('dialog').forEach(d => { $('[data-close]', d).addEventListener('click', () => d.close()); d.addEventListener('click', e => { if (e.target === d) d.close(); }); });
{ const box = $('#pages'), btn = $('.burger'); btn.addEventListener('click', () => { box.showModal(); btn.setAttribute('aria-expanded', 'true'); }); box.addEventListener('close', () => btn.setAttribute('aria-expanded', 'false')); }
{ const say = () => { const {min, date} = aspen(), d = date.getUTCDay(), on = d && min >= 600 && min < 1080, t = on ? d === 6 ? 'Open until 6. Between seasons, call first on Saturdays.' : 'Open now, until 6.' : d && min < 600 ? 'Opens at 10 this morning.' : d === 6 ? 'Closed until Monday at 10.' : 'Closed. Back at 10 tomorrow.', a = $('.hero .open'), n = $('.neon'); if (a) a.textContent = t; if (n) { n.textContent = on ? 'Open' : t; n.classList.toggle('on', !!on); } }; say(); setInterval(say, 60000); }
