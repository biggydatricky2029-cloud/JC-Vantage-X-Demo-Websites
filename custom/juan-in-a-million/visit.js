// The sun crosses the sky from seven to three. It's where the real one would be right now, unless you move it.
import {$, $$, D, austin, clamp, filled, form, hour, make, mapButton, mix, ready} from '../kit/kit.js';
const OPEN = 420, SHUT = 900, sky = $('#sky'), place = $('#place'), sun = $('#sun'), at = $('#at'), now = $('#now'), back = $('#live'), no = $('#hour'), day = $$('.week li'); let live = true, held = null, V = {x: 500, y: 330, s: 1.5}, was = null;
// The street always fits across the card. Whatever's left over is sky, and the sun uses all of it.
const fit = () => { const w = place.clientWidth, h = place.clientHeight; if (!w || !h) return; const small = w < 700, W = small ? 960 : Math.min(1500, Math.max(1200, 585 * w / h)), H = Math.max(430, W * h / w), top = (small ? 634 : 560) - H; V = {x: W / 2 - (small ? 150 : 100), s: small ? 2.5 : 1.5}; V.y = 452 - top - 62 * V.s - (small ? 90 : 12); place.setAttribute('viewBox', `${600 - W / 2} ${top} ${W} ${H}`); if (was) show(...was); };
const long = m => { const h = Math.floor(m / 60), n = Math.round(m % 60), a = h && `${h} ${h === 1 ? 'hour' : 'hours'}`, b = n && `${n} ${n === 1 ? 'minute' : 'minutes'}`; return [a, b].filter(Boolean).join(' and ') || 'less than a minute'; };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), blend = (a, b, k) => { const [x, y] = [hex(a), hex(b)]; return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], k))).join()})`; };
// The sky at each time of day: [minute, sky, rays]
const SKY = [[300, '#17404a', '#1c4a55'], [390, '#17404a', '#1c4a55'], [425, '#f2a35e', '#f6b174'], [500, '#8ad8d0', '#78cdc4'], [850, '#8ad8d0', '#78cdc4'], [905, '#ef8a4a', '#f39a5f'], [945, '#17404a', '#1c4a55'], [1000, '#17404a', '#1c4a55']];
const show = (m, d) => {
  was = [m, d];
  const t = (m - OPEN) / (SHUT - OPEN), a = Math.PI * (1 - t), x = 600 + Math.cos(a) * V.x, y = 452 - Math.sin(a) * V.y; sun.setAttribute('transform', `translate(${(x - 60 * V.s).toFixed(1)} ${(y - 66 * V.s).toFixed(1)}) scale(${V.s})`);
  const i = Math.max(0, SKY.findLastIndex ? SKY.findLastIndex(s => s[0] <= m) : SKY.filter(s => s[0] <= m).length - 1), p = SKY[i], q = SKY[Math.min(SKY.length - 1, i + 1)], k = q === p ? 0 : clamp((m - p[0]) / (q[0] - p[0])); sky.style.setProperty('--r1', blend(p[1], q[1], k)); sky.style.setProperty('--r2', blend(p[2], q[2], k)); const on = m >= OPEN && m < SHUT, dark = m < 405 || m >= 925; sky.toggleAttribute('data-dark', dark); sky.toggleAttribute('data-lit', on);
  no.textContent = hour(Math.floor(m / 5) * 5).replace(/ ?[AP]M/, ''); const sp = D.specials[d], lead = live ? '' : `At ${hour(m)}: `, low = s => lead ? s[0].toLowerCase() + s.slice(1) : s;
  now.textContent = lead + low(m < OPEN ? `Breakfast starts in ${long(OPEN - m)}.` : m >= SHUT ? `Closed for the day. Breakfast is back in ${long(1440 - m + OPEN)}.` : SHUT - m <= 45 ? `Breakfast is on for another ${long(SHUT - m)}.` : m >= 660 && sp ? `Breakfast is on, and so is the lunch special: ${sp[0].toLowerCase()}, with tea.` : 'Breakfast is on. Come on in.'); at.setAttribute('aria-valuetext', hour(m)); back.hidden = live;
};
const tick = () => { if (!live) return; const {day: d, min} = austin(); at.value = clamp(min, 360, 960); show(min, d); };
at.addEventListener('input', () => { live = false; show(+at.value, austin().day); }); back.addEventListener('click', () => { live = true; tick(); at.focus({preventScroll: true}); });
// Drag the sun itself
const minute = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(place.getScreenCTM().inverse()); return clamp(OPEN + (1 - Math.acos(clamp((p.x - 600) / V.x, -1, 1)) / Math.PI) * (SHUT - OPEN) + (Math.abs(p.x - 600) > V.x ? (p.x - 600 - Math.sign(p.x - 600) * V.x) * .6 : 0), 360, 960); };
sun.addEventListener('pointerdown', e => { held = e.pointerId; sun.setPointerCapture(held); e.preventDefault(); sky.dataset.held = ''; }); sun.addEventListener('pointermove', e => { if (held !== e.pointerId) return; live = false; const m = Math.round(minute(e) / 5) * 5; at.value = m; show(m, austin().day); });
for (const t of ['pointerup', 'pointercancel']) sun.addEventListener(t, () => { held = null; delete sky.dataset.held; }); sun.addEventListener('touchstart', e => e.preventDefault(), {passive: false});
{ const d = austin().day; day.forEach(li => { if (+li.dataset.d === d) { li.dataset.today = ''; li.firstElementChild.append(make('img', {class: 'bean', src: '/photos/juan-in-a-million/bean2.webp', alt: 'Today'})); } }); }
new ResizeObserver(fit).observe(sky); fit(); tick(); setInterval(tick, 20000); mapButton($('#map'), 'Juan in a Million, 2300 E Cesar Chavez St, Austin, TX 78702');
form($('#ask-us'), [['name', filled, 'Who should we ask for?'], ['reach', x => /(@.+\.)|(\d.*){7,}/.test(x), 'We need a phone number or an email to answer you.'], ['note', filled, 'How many people, and when?']], v => [`Thanks, ${v.name}.`, 'This is a demo, so your note didn’t go anywhere.']); ready();
