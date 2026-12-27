// The menu: one jeepney drives off, the next one pulls in, and shouting "para po" stops it at a dish
import {$, $$, calm, phone, tabs, ready} from '../kit/kit.js';
import {soldOut} from '../desk/apply.js';
const street = $('.street'), say = $('.para p'), btn = $('#para'), first = say.textContent; let last = null, spin = 0;
const show = tabs($('.tabs'), (panel, by) => {
  $$('li', street).forEach(l => l.classList.remove('look', 'picked')); clearTimeout(spin); btn.disabled = false; const bus = $('.bus', panel), track = $('.track', panel); track.scrollLeft = 0;
  if (last && last !== panel && by === 'user' && !calm) { const g = last.cloneNode(true); g.hidden = false; g.removeAttribute('id'); g.classList.add('gone'); g.setAttribute('aria-hidden', 'true'); g.removeAttribute('role'); street.append(g); setTimeout(() => g.remove(), 760); }
  if (!calm && (by === 'user' || by === 'load')) { bus.classList.remove('in'); void bus.offsetWidth; bus.classList.add('in'); setTimeout(() => bus.classList.remove('in'), 1200); } last = panel; if (by === 'user') say.textContent = first;
});
// On a phone the jeepney is wider than the screen, so its wheels turn as you slide along it
$$('.track').forEach(t => t.addEventListener('scroll', () => { const r = `rotate(${(t.scrollLeft * 1.05).toFixed(1)}deg)`; $$('.wheel', t).forEach(w => { w.style.transform = r; }); }, {passive: true}));
const reach = () => $$('.track').forEach(t => { if (t.scrollWidth > t.clientWidth + 2 || phone()) { t.tabIndex = 0; t.setAttribute('role', 'group'); t.setAttribute('aria-label', 'Slide along the jeepney'); } else { t.removeAttribute('tabindex'); t.removeAttribute('role'); t.removeAttribute('aria-label'); } }); addEventListener('resize', reach); reach();
btn.addEventListener('click', () => {
  const L = $$('li', last).filter(l => !soldOut(l.dataset.dish) && !l.hasAttribute('data-sold')); if (!L.length) return; btn.disabled = true; $$('li', street).forEach(l => l.classList.remove('picked')); say.textContent = 'Going… going…'; const goal = Math.floor(Math.random() * L.length), laps = calm ? 0 : L.length * 2 + goal; let i = calm ? goal : 0;
  const step = () => { L.forEach((l, k) => l.classList.toggle('look', k === i % L.length)); const l = L[i % L.length]; if (phone()) l.parentNode.closest('.track').scrollTo({left: l.offsetLeft + 14 - (innerWidth - l.offsetWidth) / 2, behavior: 'smooth'}); if (i >= laps) { l.classList.remove('look'); l.classList.add('picked'); say.textContent = `Stop! You’re having the ${$('h2', l).textContent.toLowerCase()}.`; btn.disabled = false; return; } i++; spin = setTimeout(step, (phone() ? 190 : 75) + 260 * (i / laps) ** 3); }; step();
});
ready();
