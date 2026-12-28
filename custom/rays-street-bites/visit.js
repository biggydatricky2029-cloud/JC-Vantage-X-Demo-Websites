// Visit: slide the moon to any hour of any night. The eyes on the wall are open when the truck is.
import {$, $$, D, austin, filled, form, hour, mapButton, ready, reachable} from '../kit/kit.js';
import {wall} from './wall.js';
const c = $('#wall'), moon = $('#moon'), sky = $('.sky'), DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']; let day = 5, on = true;
// A night runs from noon to 4 AM, so 1 AM on Friday night is really Saturday
const open = (d, m) => { const [dd, mm] = m >= 1440 ? [(d + 1) % 7, m - 1440] : [d, m]; return D.times.find(([k, a, b]) => k === dd && mm >= a && mm < b); };
const until = (d, m) => { let q = m; while (q < 1800 && open(d, q)) q += 15; return q; };
const next = (d, m) => { for (let i = 0; i < 8; i++) for (let q = i ? 720 : m; q < 1440; q += 15) if (open((d + i) % 7, q) && !(q > 720 && open((d + i) % 7, q - 15))) return [(d + i) % 7, q, i]; };
const wide = () => innerWidth < 821 ? 116 : Math.min(236, innerWidth / 6.8), k = () => (moon.value - 720) / 960, W = wall(c, {tile: wide, drowsy: () => on ? 0 : 2, where: () => ({x: k() * c.clientWidth - 34, y: -c.clientHeight * .16, w: 68, h: 60}), idle: () => [k() * c.clientWidth, c.clientHeight * .5]});
W?.done.then(() => { c.dataset.on = ''; }).catch(() => {}); if (!W) c.parentNode.dataset.still = '';
const tell = () => {
  const m = +moon.value, late = m >= 1440, at = hour(m % 1440), who = `${DAYS[day]}${late || m >= 1080 ? ' night' : ''} at ${at}?`; on = !!open(day, m); sky.style.setProperty('--k', k()); sky.style.setProperty('--y', 1 - (2 * k() - 1) ** 2); document.body.dataset.open = on;
  let text; if (on) { const left = until(day, m) - m, h = Math.floor(left / 60), q = left % 60; text = `We’re up, until ${hour((m + left) % 1440)}. ${left <= 60 ? 'Hurry, though.' : `That’s ${h}${q ? { 15: '¼', 30: '½', 45: '¾' }[q] : ''} more hour${h > 1 || q ? 's' : ''}.`}`; } else { const n = next(day, m); text = `Fast asleep. We’re up again ${n[2] ? DAYS[n[0]] : 'later that day'} at ${hour(n[1])}.`; }
  $('#answer').replaceChildren(Object.assign(document.createElement('b'), {textContent: who}), ' ' + text); moon.setAttribute('aria-valuetext', `${at}, ${on ? 'open' : 'closed'}`); $$('[data-day]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.day === day)); W?.wake();
};
$$('[data-day]').forEach(b => b.addEventListener('click', () => { day = +b.dataset.day; tell(); })); moon.addEventListener('input', tell);
{ const a = austin(), early = a.min < 240; day = early ? (a.day + 6) % 7 : a.day; $(`.week [data-d='${day}']`).dataset.today = ''; const m = early ? a.min + 1440 : a.min; moon.value = m >= 720 && m <= 1680 ? Math.round(m / 15) * 15 : 1320; tell(); }
mapButton($('#show-map'), D.place); form($('#ask'), [['name', filled, 'What’s your name?'], ['reach', reachable, 'How do we reach you? A phone number or an email is fine.'], ['words', filled, 'Tell us what you need, even if it’s rough.']], v => [`Got it, ${v.name.split(' ')[0]}.`, 'This is a demo, so nothing was sent. On the real site, this would land in Ray’s inbox.']);
window.WALL = W; ready();
