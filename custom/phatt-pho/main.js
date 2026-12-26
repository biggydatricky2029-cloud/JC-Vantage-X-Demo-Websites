// On every Phatt Pho page: is it open, and the menu of all pages on a phone
import {$, aspen} from './kit.js';

{ const o = $('.open'); if (o) { const m = aspen(), on = m >= 660 && m < 1260; o.hidden = false; o.style.setProperty('--dot', on ? '#1f9a3f' : '#e5341f'); o.textContent = on ? 'Usually open now, until 9 PM' : m < 660 ? 'Closed right now. Usually opens at 11 AM' : 'Closed right now. Usually opens tomorrow at 11 AM'; } }
{ const box = $('#pages'), btn = $('.more'); btn.addEventListener('click', () => { box.showModal(); btn.setAttribute('aria-expanded', 'true'); }); box.addEventListener('close', () => btn.setAttribute('aria-expanded', 'false')); box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-shut]')) box.close(); }); }
