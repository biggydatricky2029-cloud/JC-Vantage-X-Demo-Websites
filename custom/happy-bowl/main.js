// On every Bangkok Happy Bowl page: is it open, and the phone menu
import {$, OPEN, SHUT, aspen} from './kit.js';

{ const o = $('.open'); if (o) { const tick = () => { const {min} = aspen(), on = min >= OPEN && min < SHUT; o.hidden = false; o.style.setProperty('--dot', on ? '#1fa454' : '#e5341f'); o.textContent = on ? 'Usually open now, until 9 PM' : min < OPEN ? 'Closed right now. Usually opens at 11 AM' : 'Closed right now. Usually opens tomorrow at 11 AM'; }; tick(); setInterval(tick, 60000); } }
{ const box = $('#pages'), btn = $('.more'); btn.addEventListener('click', () => { box.showModal(); btn.setAttribute('aria-expanded', 'true'); }); box.addEventListener('close', () => btn.setAttribute('aria-expanded', 'false')); box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-shut]')) box.close(); }); }
