// Build a taco: pick a filling, pile things on, and get a rating like a ski run. The taco itself is in taco.js.
import {FILL, makeTaco} from './taco.js';
import {sound} from './sound.js';
import {$, $$, P, still, clamp, make, drag, watch, sized, attempt, now, setWant, ready} from './kit.js';

const box = $('#maker'), form = $('form', box), canvas = $('canvas', box), named = $('.named', box), btn = $('.want', box), taco = attempt(() => makeTaco(canvas)), fit = taco && sized(canvas, taco);
const SAY = {birria: 'Slow-cooked beef. You’ll want napkins.', barbacoa: 'Rich, tender, and gone in about three bites.', carnitas: 'Pork with crispy bits. Fight over those.', pastor: 'Pork, with a very good friend in pineapple.', steak: 'For whoever always orders the steak.', chicken: 'A safe bet that isn’t boring.', 'ground beef': 'Taco night at home, but better. Sorry, home.', 'mushroom + veggie': 'No meat, no apology.', shrimp: 'The sea, at 8,000 feet.'};
// Every taco gets a rating, the way a ski run does
const RUN = [['green', 'Green circle', 'Easy does it.'], ['blue', 'Blue square', 'You’ve done this before.'], ['black', 'Black diamond', 'Keep your weight forward.'], ['double', 'Double black', 'Experts only. Bring napkins.']], run = $('.run', box), level = n => n < 2 ? 0 : n < 4 ? 1 : n < 6 ? 2 : 3, rate = n => { const [k, a, t] = RUN[level(n)]; if (run.dataset.run !== k) { run.dataset.run = k; $('b', run).textContent = a; $('span', run).textContent = t; } };
let fill = '', tops = new Set(), turn = 0, spin = 0, tip = 0, held = false, last = [0, 0], squash = 0, vs = 0; const timers = [];
const draw = (t, dt) => { if (!taco || !fit(dt)) return; if (!held) { spin *= Math.exp(-dt * 2.2); turn += spin * dt; tip *= Math.exp(-dt * 1.6); } vs += (-140 * squash - 10 * vs) * dt; squash = clamp(squash + vs * dt, -.22, .22); const wide = canvas.clientWidth / canvas.clientHeight, s = Math.min(1.42, wide * 1.24); taco.draw({s, y: -.72 * s + (still ? 0 : Math.sin(t * 1.3) * .02), rx: clamp(.44 + tip, -.1, 1.3), ry: .5 + turn + (still ? 0 : Math.sin(t * .45) * .22), sy: 1 + squash, settled: still}, t); };
const wake = taco ? watch(canvas, draw) : () => {}; if (!taco) canvas.replaceWith(make('img', {src: `${P}taco.webp`, alt: ''})); addEventListener('resize', wake);
const bump = (ms, k) => timers.push(setTimeout(() => { vs -= k; wake(); }, ms));
const name = () => { const n = fill[0].toUpperCase() + fill.slice(1), list = [...tops]; return `${n} taco${list.length ? `, ${list.join(', ')}` : ''}`; };
const label = () => { const n = name(); btn.dataset.want = n; setWant(n); const [b, s] = named.children; b.textContent = fill[0].toUpperCase() + fill.slice(1); s.textContent = SAY[fill]; rate(tops.size); };
const choose = (next, list, quiet) => { const t = now(), change = next !== fill; timers.splice(0).forEach(clearTimeout); if (change) { if (fill) taco?.drop(fill, t); [...tops].forEach(k => taco?.drop(k, t)); if (!quiet) { vs += 2.2; sound.plop(); } fill = next; taco?.add(fill, t + (quiet ? 0 : .42)); bump(quiet ? 420 : 860, 2.4); bump(quiet ? 640 : 1080, 1.4); list.forEach((k, i) => taco?.add(k, t + (quiet ? .5 : .95) + i * .16)); } else { list.filter(k => !tops.has(k)).forEach(k => { taco?.add(k, t); bump(430, 1.1); sound.note(3 + [...'ocpqgs'].indexOf(k[0]) + 1); }); [...tops].filter(k => !list.includes(k)).forEach(k => taco?.drop(k, t)); } tops = new Set(list); label(); wake(); };
const read = () => choose(form.elements.fill.value, $$('.tops input:checked', form).map(x => x.value)); form.addEventListener('change', e => { if (e.target.name === 'fill') sound.note(Object.keys(FILL).indexOf(e.target.value)); read(); }); form.addEventListener('submit', e => e.preventDefault());
$('#shuffle').addEventListener('click', () => { const keys = Object.keys(FILL).filter(k => k !== fill), k = keys[Math.random() * keys.length | 0]; form.elements.fill.value = k; const all = $$('.tops input', form), pick = [...all].sort(() => Math.random() - .5).slice(0, 2 + (Math.random() * 2 | 0)); all.forEach(x => { x.checked = pick.includes(x); }); spin += 7; sound.note(2); sound.note(5, .09); read(); });
drag($('.taco3d', box), (e, first) => { if (!first) { turn += (e.clientX - last[0]) * .011; tip += (e.clientY - last[1]) * .006; spin = clamp((e.clientX - last[0]) * .5, -9, 9); } last = [e.clientX, e.clientY]; held = true; wake(); }, () => { held = false; wake(); });
choose('birria', ['onion', 'cilantro'], true);

/* ---- A picture of your taco, to keep or to send ---- */
$('#snap').addEventListener('click', async () => {
  const c = make('canvas', {width: 1080, height: 1350}), g = c.getContext('2d'), serif = '"Rosarivo", Georgia, serif', sans = '"Hanken Grotesk", system-ui, sans-serif', [, title] = RUN[level(tops.size)]; await document.fonts.ready;
  const sky = g.createLinearGradient(0, 0, 0, 900); sky.addColorStop(0, '#26398d'); sky.addColorStop(.55, '#9a559f'); sky.addColorStop(1, '#ffad63'); g.fillStyle = sky; g.fillRect(0, 0, 1080, 1350);
  const peak = (color, pts) => { g.fillStyle = color; g.beginPath(); g.moveTo(0, 1350); pts.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(1080, 1350); g.fill(); };
  peak('#7c4f97', [[0, 640], [150, 520], [260, 610], [420, 430], [560, 600], [720, 470], [900, 620], [1080, 500]]); peak('#382965', [[0, 820], [220, 660], [400, 780], [640, 640], [860, 790], [1080, 690]]); g.fillStyle = '#ffe9dc'; g.beginPath(); g.ellipse(540, 1240, 860, 330, 0, 0, 7); g.fill();
  if (taco) { draw(performance.now() / 1000, .016); const k = 980 / canvas.width, h = canvas.height * k; g.drawImage(canvas, 50, 1010 - h * .78, 980, h); }
  g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = `96px ${serif}`; g.fillText('taco piña', 540, 150); g.font = `600 34px ${sans}`; g.fillText('Aspen, Colorado', 540, 232);
  g.fillStyle = '#141c4a'; g.font = `84px ${serif}`; g.fillText(`${fill[0].toUpperCase() + fill.slice(1)} taco`, 540, 1130, 980); g.font = `600 33px ${sans}`; const list = [...tops]; g.fillText(list.length ? `with ${list.join(', ')}` : 'with nothing on it, and that’s fine', 540, 1200, 980);
  // The rating, drawn as the trail sign it is
  g.font = `750 38px ${sans}`; const w = g.measureText(title).width, x = 540 - w / 2 + 30, y = 1262, mark = (dx, color, turn, round) => { g.save(); g.translate(x - 44 + dx, y - 13); g.fillStyle = color; if (round) { g.beginPath(); g.arc(0, 0, 18, 0, 7); g.fill(); } else { if (turn) g.rotate(Math.PI / 4); g.fillRect(-15, -15, 30, 30); } g.restore(); }, n = level(tops.size); if (n === 0) mark(0, '#1f8a4c', false, true); if (n === 1) mark(0, '#1c59b0'); if (n > 1) mark(0, '#101010', true); if (n === 3) mark(-46, '#101010', true); g.fillText(title, 540 + 30, y);
  c.toBlob(blob => { const a = make('a', {href: URL.createObjectURL(blob), download: 'my-taco.png'}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
});
ready();
