// Set the table: say how many of you there are, and real plates land on it. Tap one to swap it, then add the whole spread to the order.
import {add, dollars, menu, one} from './bag.js';
import {$, $$, BASE, D, still, make, track, ready} from './kit.js';

const tbl = $('.top'), chairs = $('.seats'), form = $('#feed'), bill = $('.slip'), told = $('.swapped'), {sin, cos, max, min, ceil, round, hypot, sqrt} = Math, SIZE = {start: .2, main: .235, sweet: .15};
// Each plate: its price in cents, however many of the dish it takes. What Square doesn't have today stays off the table.
const pool = () => D.pool.map(([name, was, role, src, own, veg, dish, picks, qty]) => { const c = one({dish, picks}); return {name, role, src, own, veg, dish, picks, qty, cents: c === null ? menu.on ? null : was * 100 : c * qty}; }).filter(x => x.cents !== null); let n = 4, on = [], uid = 0, deck = [];
const shuffle = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), deal = () => { deck = shuffle(pool()); }, hungry = () => +$('[name=how]:checked', form).value, veg = () => form.elements.veg.checked;
// How much of each thing, for this many people and this kind of hunger
const need = () => { const h = hungry(); return {start: max(1, [ceil(n / 2.5), ceil(n / 3), ceil(n / 2.5)][h]), main: max(1, round(n * [.5, .8, 1][h])), sweet: h ? max(1, ceil(n / 3)) : n > 2 ? ceil(n / 5) : 0}; };
const next = (role, ok = () => true) => { const have = new Set(on.map(p => p.item.name)), l = deck.filter(x => x.role === role && ok(x)), x = l.find(y => !have.has(y.name)) ?? l[Math.random() * l.length | 0]; if (x) deck = [...deck.filter(y => y !== x), x]; return x; }, put = item => on.push({id: ++uid, item, r: SIZE[item.role]});
const plan = () => {
  const want = need(); for (const role of ['start', 'main', 'sweet']) { const here = on.filter(p => p.item.role === role); here.slice(want[role]).forEach(p => on.splice(on.indexOf(p), 1)); for (let i = here.length; i < want[role]; i++) { const x = next(role); if (x) put(x); } }
  // Someone's vegetarian, so at least a quarter of the big plates have no meat on them
  if (veg()) { const mains = on.filter(p => p.item.role === 'main'); let short = max(1, ceil(n / 4)) - mains.filter(p => p.item.veg).length; for (const p of [...mains].reverse()) { if (short <= 0) break; if (p.item.veg) continue; const x = next('main', y => y.veg && !on.some(q => q.item.name === y.name)); if (!x) break; p.item = x; p.id = ++uid; short--; } if (!on.some(p => p.item.role === 'start' && p.item.veg)) { const p = on.find(q => q.item.role === 'start'), x = next('start', y => y.veg); if (p && x) { p.item = x; p.id = ++uid; } } }
};
/* ---- Room for everything: plates push each other apart, and shrink a little if they still touch ---- */
const settle = (k = min(1.42, sqrt(.6 / on.reduce((a, p) => a + p.r ** 2, 0))), left = 9) => {
  on.forEach((p, i) => { p.R = p.r * k; if (p.x === undefined) { const a = i * 2.4; p.x = cos(a) * .5; p.y = sin(a) * .5; } });
  for (let t = 0; t < 260; t++) { for (const a of on) for (const b of on) { if (a === b) continue; let dx = a.x - b.x, dy = a.y - b.y, d = hypot(dx, dy); if (!d) { dx = .01; d = .01; } const m = a.R + b.R + .02; if (d < m) { const f = (m - d) / d * .5; a.x += dx * f; a.y += dy * f; b.x -= dx * f; b.y -= dy * f; } } for (const p of on) { p.x *= .996; p.y *= .996; const d = hypot(p.x, p.y), most = .92 - p.R; if (d > most) { p.x *= most / d; p.y *= most / d; } } }
  if (left && on.some((a, i) => on.some((b, j) => j > i && hypot(a.x - b.x, a.y - b.y) < (a.R + b.R) * .985))) settle(k * .955, left - 1);
};
const seat = () => { const have = $$('i', chairs); for (let i = have.length; i < n; i++) chairs.append(make('i')); have.slice(n).forEach(c => c.remove()); requestAnimationFrame(() => $$('i', chairs).forEach((c, i) => c.style.setProperty('--a', `${i / n * 360}deg`))); };
const plates = () => {
  const live = new Map($$('.pl', tbl).map(b => [b.dataset.id, b])); let k = 0; for (const p of on) { let b = live.get(String(p.id)); const {item} = p; if (!b) { b = make('button', {type: 'button', class: `pl${item.own ? ' own' : ''}`, 'data-id': String(p.id), 'aria-label': `Swap ${item.name}`, onclick: () => swap(p.id)}, make('img', {src: item.src, alt: '', draggable: false})); tbl.append(b); if (!still) b.animate([{transform: 'translate(-50%,-50%) scale(1.25)', opacity: 0}, {transform: 'translate(-50%,-50%)', opacity: 1}], {duration: 420, delay: k++ * 45, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards'}); } live.delete(String(p.id)); b.style.cssText = `left:${50 + p.x * 50}%;top:${50 + p.y * 50}%;width:${p.R * 100}%`; } live.forEach(b => { b.dataset.id = ''; if (still) b.remove(); else b.animate([{opacity: 1}, {opacity: 0}], {duration: 200, fill: 'forwards'}).finished.then(() => b.remove(), () => b.remove()); });
};
const lines = () => { const m = new Map(); for (const {item} of on) { const l = m.get(item.name) ?? {n: 0, sum: 0, item}; l.n++; l.sum += item.cents; m.set(item.name, l); } return m; };
const show = () => { settle(); seat(); plates(); const m = lines(), all = on.reduce((a, p) => a + p.item.cents, 0); $('ul', bill).replaceChildren(...[...m].map(([k, l]) => make('li', {}, make('span', {}, k), l.n > 1 && make('small', {}, `× ${l.n}`), make('b', {}, dollars(l.sum))))); $('.all b').textContent = dollars(all); $('.all span').textContent = `About $${round(all / 100 / n)} each, before tax and tip.`; $('output', form).textContent = n; };
const swap = id => { const p = on.find(q => q.id === id); if (!p) return; const was = p.item.name, x = next(p.item.role, y => y.name !== was && (!veg() || !p.item.veg || y.veg)); if (!x) return; p.item = x; p.id = ++uid; told.replaceChildren(make('span', {}, was), ' ', make('span', {}, 'is out.'), ' ', make('span', {}, x.name), ' ', make('span', {}, 'is in.')); show(); };
const redo = () => { plan(); show(); }, again = () => { deal(); on = []; told.textContent = ''; redo(); };

form.addEventListener('input', e => { if (e.target.name === 'many') n = +e.target.value; told.textContent = ''; redo(); }); form.addEventListener('submit', e => e.preventDefault()); track(form.elements.many);
$('#again').addEventListener('click', again); $('#take').addEventListener('click', () => { for (const {item, n: k} of lines().values()) add({dish: item.dish, picks: item.picks, qty: item.qty * k}, true); location.href = `${BASE}order/`; });
addEventListener('menu', () => { if (menu.on) again(); }); again(); window.feed = {get on() { return on.map(p => [p.item.name, p.item.role, p.item.cents, p.x, p.y, p.R]); }, get n() { return n; }}; ready();
