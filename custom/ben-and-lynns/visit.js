// Are we open? Right now, or whenever you slide the nugget to
import {$, $$, D, austin, filled, form, hour, mapButton, reachable, ready} from '../kit/kit.js';
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], yes = $('#yes'), until = $('#until'), asked = $('#asked'), at = $('#at'), week = $$('.week button'), back = $('#now'), fry = $('.fry'), MIN = +at.min, MAX = +at.max; let day = 0, live = true;
// When a day starts and stops, in minutes. A night that runs past midnight counts as the same day.
const span = d => { const [, a, b] = D.times.find(([x, a]) => x === d && a > 0), over = D.times.find(([x, a]) => x === (d + 1) % 7 && a === 0); return [a, b === 1440 && over ? 1440 + over[2] : b]; };
// About when the sun goes down in Austin this month. After that, so do the lights on this page.
const DARK = [1070, 1100, 1180, 1200, 1220, 1236, 1234, 1205, 1165, 1130, 1060, 1055][austin().date.getUTCMonth()];
const show = m => {
  const [a, b] = span(day), [word, no] = m < a ? ['Not yet.', 1] : m >= b ? ['Nope.', 1] : b - m <= 30 ? ['Hurry.', 0] : ['Yes.', 0]; yes.textContent = word; yes.dataset.is = no ? 'no' : 'yes'; yes.style.setProperty('--n', {'Yes.': 1.62, 'Nope.': 2.13, 'Hurry.': 2.6}[word] ?? 3); until.textContent = m < a ? `We open at ${hour(a)}, and we’re here until ${hour(b)}.` : m >= b ? `We close at ${hour(b)}. Tomorrow starts at ${hour(span((day + 1) % 7)[0])}.` : b - m <= 30 ? `We close at ${hour(b)}, and it’s ${hour(m)}.` : `We’re here until ${hour(b)}.`;
  asked.textContent = live ? 'right now' : `${m >= 1440 ? `${DAY[day]} night` : DAY[day]} at ${hour(m)}`; back.hidden = live; document.body.toggleAttribute('data-night', m < 420 || m >= DARK); at.setAttribute('aria-valuetext', `${DAY[day]}, ${hour(m)}`); fry.style.setProperty('--from', (a - MIN) / (MAX - MIN)); fry.style.setProperty('--to', (b - MIN) / (MAX - MIN)); week.forEach((x, i) => { x.setAttribute('aria-checked', i === day); x.tabIndex = i === day ? 0 : -1; });
};
const now = () => { if (!live) return; let {day: d, min: m} = austin(); if (m < 240) { d = (d + 6) % 7; m += 1440; } day = d; at.value = Math.max(MIN, Math.min(MAX, m)); show(m); };
at.addEventListener('input', () => { live = false; show(+at.value); }); week.forEach((b, i) => b.addEventListener('click', () => { live = false; day = i; show(+at.value); })); $('.week').addEventListener('keydown', e => { const n = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (!n) return; e.preventDefault(); live = false; day = (day + n + 7) % 7; show(+at.value); week[day].focus(); });
back.addEventListener('click', () => { live = true; now(); at.focus({preventScroll: true}); }); setInterval(now, 30000); now();
mapButton($('#map'), 'Ben & Lynn’s, 2600 E Cesar Chavez St, Austin, TX 78702');
form($('#hello'), [['name', filled, 'Who’s this?'], ['reach', reachable, 'We need an email or a phone number to answer you.'], ['note', filled, 'You left out the good part.']], v => [`Thanks, ${v.name}.`, 'This is a demo, so your note didn’t go anywhere.']); ready();
