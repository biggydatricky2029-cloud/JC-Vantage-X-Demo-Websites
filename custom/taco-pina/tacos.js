// Build a taco: pick a filling, pile things on, and add it to the order. The taco itself is in taco.js.
import {FILL, makeTaco} from './taco.js';
import {add, dollars, menu, offer, one} from './bag.js';
import {$, $$, P, still, clamp, make, drag, watch, sized, attempt, now, ready} from './kit.js';

const box = $('#maker'), form = $('form', box), canvas = $('canvas', box), named = $('.named', box), out = $('output', form), btn = $('#add-taco'), taco = attempt(() => makeTaco(canvas)), fit = taco && sized(canvas, taco); let qty = 2;
const SAY = {birria: 'Slow-cooked beef. Good with onion and cilantro.', barbacoa: 'Slow-cooked and tender. Good with pickled onion.', carnitas: 'Slow-cooked pork. Good with salsa.', pastor: 'Marinated pork. Good with pineapple.', steak: 'Good with guacamole.', chicken: 'Good with queso fresco.', 'ground beef': 'Good with salsa and queso fresco.', 'mushroom + veggie': 'No meat. Good with guacamole.', shrimp: 'A dollar more. Good with pineapple.'};
// Every taco gets a rating, the way a ski run does
const RUN = [['green', 'Green circle', 'Simple and classic.'], ['blue', 'Blue square', 'Nicely balanced.'], ['black', 'Black diamond', 'Loaded.'], ['double', 'Double black diamond', 'Bring napkins.']], run = $('.run', box), level = n => n < 2 ? 0 : n < 4 ? 1 : n < 6 ? 2 : 3, rate = n => { const [k, a, t] = RUN[level(n)]; if (run.dataset.run !== k) { run.dataset.run = k; $('b', run).textContent = a; $('span', run).textContent = t; } };
let fill = '', tops = new Set(), turn = 0, spin = 0, tip = 0, held = false, last = [0, 0], squash = 0, vs = 0; const timers = [], big = s => s[0].toUpperCase() + s.slice(1);
const draw = (t, dt, whole) => { if (!taco || !fit(dt)) return; if (!held) { spin *= Math.exp(-dt * 2.2); turn += spin * dt; tip *= Math.exp(-dt * 1.6); } vs += (-140 * squash - 10 * vs) * dt; squash = clamp(squash + vs * dt, -.22, .22); const wide = canvas.clientWidth / canvas.clientHeight, s = Math.min(1.42, wide * 1.24); taco.draw({s, y: -.72 * s + (still ? 0 : Math.sin(t * 1.3) * .02), rx: clamp(.44 + tip, -.1, 1.3), ry: .5 + turn + (still ? 0 : Math.sin(t * .45) * .22), sy: whole ? 1 : 1 + squash, settled: still || whole}, t); };
const wake = taco ? watch(canvas, draw) : () => {}; if (!taco) canvas.replaceWith(make('img', {src: `${P}taco.webp`, alt: ''})); addEventListener('resize', wake);
const bump = (ms, k) => timers.push(setTimeout(() => { vs -= k; wake(); }, ms));
const line = () => { const f = form.elements.fill.value, t = $$('.tops input:checked', form).map(x => x.value); return {dish: 'tacos', picks: {Filling: [f], ...(t.length ? {'On top': t} : {})}, qty}; };
const label = () => { const [b, s] = named.children, c = one(line()); b.textContent = big(fill); s.textContent = SAY[fill]; rate(tops.size); out.textContent = qty; $('b', btn).textContent = c === null ? '' : dollars(c * qty); btn.disabled = c === null; };
const choose = (next, list, quiet) => { const t = now(), change = next !== fill; timers.splice(0).forEach(clearTimeout); if (change) { if (fill) taco?.drop(fill, t); [...tops].forEach(k => taco?.drop(k, t)); if (!quiet) vs += 2.2; fill = next; taco?.add(fill, t + (quiet ? 0 : .42)); bump(quiet ? 420 : 860, 2.4); bump(quiet ? 640 : 1080, 1.4); list.forEach((k, i) => taco?.add(k, t + (quiet ? .5 : .95) + i * .16)); } else { list.filter(k => !tops.has(k)).forEach(k => { taco?.add(k, t); bump(430, 1.1); }); [...tops].filter(k => !list.includes(k)).forEach(k => taco?.drop(k, t)); } tops = new Set(list); label(); wake(); };
const read = quiet => choose(form.elements.fill.value.toLowerCase(), $$('.tops input:checked', form).map(x => x.value.toLowerCase()), quiet); form.addEventListener('change', () => read());
form.addEventListener('submit', e => { e.preventDefault(); const l = line(); if (one(l) === null) return; add(l); spin += 6; wake(); });
$('.qty', form).addEventListener('click', e => { const d = +e.target.closest('[data-q]')?.dataset.q; if (!d) return; qty = clamp(qty + d, 1, 50); label(); });
$('#shuffle').addEventListener('click', () => { const can = $$('[name=fill]:not(:disabled)', form).filter(x => !x.checked), all = $$('.tops input:not(:disabled)', form), pick = [...all].sort(() => Math.random() - .5).slice(0, 2 + (Math.random() * 2 | 0)); can[Math.random() * can.length | 0].checked = true; all.forEach(x => { x.checked = pick.includes(x); }); spin += 7; read(); });
drag($('.taco3d', box), (e, first) => { if (!first) { turn += (e.clientX - last[0]) * .011; tip += (e.clientY - last[1]) * .006; spin = clamp((e.clientX - last[0]) * .5, -9, 9); } last = [e.clientX, e.clientY]; held = true; wake(); }, () => { held = false; wake(); });
read(true);
// With Square connected, only the fillings the kitchen has today can be picked
addEventListener('menu', () => { if (!menu.on) return; const o = offer('tacos'), f = o?.asks.find(a => a.name === 'Filling'); $$('[name=fill]', form).forEach(x => { const has = f?.options.find(q => q.name === x.value); x.disabled = !has || !!has.out; }); const now = $('[name=fill]:checked', form); if (now?.disabled) { const next = $('[name=fill]:not(:disabled)', form); if (next) next.checked = true; } read(); });

/* ---- A picture of your taco, to keep or to send ---- */
$('#snap').addEventListener('click', async () => {
  const c = make('canvas', {width: 1080, height: 1350}), g = c.getContext('2d'), serif = '"Rosarivo", Georgia, serif', sans = '"Hanken Grotesk", system-ui, sans-serif', [, title] = RUN[level(tops.size)]; await document.fonts.ready;
  // White brick, a band of the bar's tile, and the taco in front of it
  const pic = async src => { const i = new Image(); i.src = src; await i.decode(); return i; }; try { const [w, t] = await Promise.all([pic(`${P}wall-s.webp`), pic('/custom/taco-pina/tile.svg')]); g.drawImage(w, 0, 0, 1080, 1488); for (let x = 0; x < 1080; x += 90) g.drawImage(t, x, 0, 90, 90); } catch { g.fillStyle = '#eceef3'; g.fillRect(0, 0, 1080, 1350); } g.fillStyle = '#fff'; g.fillRect(0, 1040, 1080, 310);
  if (taco) { draw(performance.now() / 1000, .016, true); const k = 980 / canvas.width, h = canvas.height * k; g.drawImage(canvas, 50, 1000 - h * .8, 980, h); }
  g.textAlign = 'center'; g.fillStyle = '#16244f'; g.font = `104px ${serif}`; g.fillText('taco piña', 540, 220); g.font = `500 34px ${sans}`; g.fillText('Aspen, Colorado', 540, 326);
  g.font = `80px ${serif}`; g.fillText(`${big(fill)} taco`, 540, 1145, 980); g.font = `500 33px ${sans}`; const list = [...tops]; g.fillText(list.length ? `with ${list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list.at(-1)}` : list[0]}` : 'plain', 540, 1206, 980);
  // The rating, drawn as the trail sign it is
  g.font = `750 38px ${sans}`; const w = g.measureText(title).width, x = 540 - w / 2 + 30, y = 1262, mark = (dx, color, turn, round) => { g.save(); g.translate(x - 44 + dx, y - 13); g.fillStyle = color; if (round) { g.beginPath(); g.arc(0, 0, 18, 0, 7); g.fill(); } else { if (turn) g.rotate(Math.PI / 4); g.fillRect(-15, -15, 30, 30); } g.restore(); }, n = level(tops.size); if (n === 0) mark(0, '#1f8a4c', false, true); if (n === 1) mark(0, '#1c59b0'); if (n > 1) mark(0, '#101010', true); if (n === 3) mark(-46, '#101010', true); g.fillText(title, 540 + 30, y);
  c.toBlob(blob => { const a = make('a', {href: URL.createObjectURL(blob), download: 'my-taco.png'}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
});
ready();
