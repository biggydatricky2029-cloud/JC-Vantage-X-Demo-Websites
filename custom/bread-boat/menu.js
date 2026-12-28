// The menu: put dishes on the cloth, see them there, and see what they come to
import {$, $$, D, make, money, ready, tabs} from '../kit/kit.js';
import {change, empty, known, lines, out, price, total} from './order.js';
import {border, field} from './print.js';
const laid = $('#laid'), canvas = $('canvas', laid), table = $('#table'), list = $('ol', table), tab = $('.tab'), SIZE = {boat: 1.3, plate: 1, glass: .5}, on = new Map(); let W = 0, H = 0;
const named = k => { const f = D.food[k]; return f.n + (f.only ? ', bottle' : f.bottle ? ', glass' : ''); };
const cloth = () => { W = laid.clientWidth; H = laid.clientHeight; if (!W || !H) return; const r = Math.min(2, devicePixelRatio || 1), x = canvas.getContext('2d'), e = Math.max(26, W * .074); canvas.width = Math.round(W * r); canvas.height = Math.round(H * r); x.setTransform(r, 0, 0, r, 0, 0); border(x, W, H, e); field(x, W, H, e * 1.2, Math.max(62, W * .17)); };
// Finds everything a place: round things push each other apart until nobody's touching
const settle = () => {
  if (!W) return; const P = [...on.values()], sum = P.reduce((s, p) => s + p.size ** 2, 0), unit = Math.min(W * .235, Math.sqrt(W * H * .56 / (sum * Math.PI))), m = W * .035;
  for (let n = 0; n < 220; n++) { for (const p of P) { p.x += (W / 2 - p.x) * .012; p.y += (H / 2 - p.y) * .016; } for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], dx = b.x - a.x || .1, dy = b.y - a.y || .1, d = Math.hypot(dx, dy), need = (a.size + b.size) * unit * .95; if (d < need) { const k = (need - d) / d * .5; a.x -= dx * k; a.y -= dy * k; b.x += dx * k; b.y += dy * k; } } for (const p of P) { const r = p.size * unit * .86; p.x = Math.max(m + r, Math.min(W - m - r, p.x)); p.y = Math.max(m + r, Math.min(H - m - r, p.y)); } }
  for (const p of P) { p.el.style.width = p.size * unit * 2 + 'px'; p.el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-50%) rotate(${p.turn}deg)`; }
};
const paint = () => {
  const L = lines(), n = L.reduce((s, [, c]) => s + c, 0), sum = total(L), want = L.flatMap(([k, c]) => Array.from({length: Math.min(c, 6)}, (_, i) => `${k}.${i}`)).slice(0, 20);
  for (const [id, p] of on) if (!want.includes(id)) { p.el.remove(); on.delete(id); }
  want.forEach(id => { if (on.has(id)) return; const k = id.split('.')[0], f = D.food[k], el = make('span', {class: `on ${f.look}`}), q = on.size, a = q * 2.4; el.append(f.pic ? make('img', {src: f.pic, alt: ''}) : make('i')); laid.append(el); on.set(id, {el, size: SIZE[f.look], x: W / 2 + Math.cos(a) * W * .22, y: H / 2 + Math.sin(a) * H * .22, turn: f.look === 'boat' ? [-24, 18, -8, 32, -38, 8][q % 6] : [0, -14, 10, 22][q % 4]}); }); settle();
  list.replaceChildren(...L.map(([k, c]) => make('li', {}, make('b', {}, String(c)), make('span', {}, named(k)), make('span', {}, money(Math.round(price(k) * c * 100) / 100)), make('button', {type: 'button', 'data-less': k, 'aria-label': `Take one off: ${named(k)}`}, '−'))));
  $('.none', laid).hidden = n > 0; $$('.sum,.btns,.fineprint', table).forEach(x => { x.hidden = !n; }); $('#sum').textContent = money(sum); tab.hidden = !n; $('span', tab).textContent = `Your table (${n})`; $('b', tab).textContent = money(sum); $$('[data-add]').forEach(b => { const c = L.find(([k]) => k === b.dataset.add)?.[1]; b.toggleAttribute('data-on', !!c); b.firstElementChild.textContent = c ?? '+'; });
};
$('.list').addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { change(b.dataset.add, 1); paint(); } });
table.addEventListener('click', e => { const b = e.target.closest('[data-less]'); if (!b) return; const i = $$('[data-less]', table).indexOf(b); change(b.dataset.less, -1); paint(); ($$('[data-less]', table)[Math.min(i, lines().length - 1)] ?? $('[data-add]:not([hidden])')).focus({preventScroll: true}); });
$('#clear').addEventListener('click', () => { empty(); paint(); $('[role=tab][aria-selected=true]').focus({preventScroll: true}); });
tab.addEventListener('click', e => { e.preventDefault(); table.scrollIntoView({behavior: 'smooth', block: 'start'}); }); new IntersectionObserver(([e]) => tab.classList.toggle('away', e.isIntersecting), {rootMargin: '0px 0px -60px'}).observe(table);
const show = tabs($('.tabs'));
// Another page can send dishes over: menu/?add=beef,kubdari. An address ending in a dish's name opens its part of the menu.
{ const q = new URLSearchParams(location.search).get('add'); if (q) { q.split(',').filter(k => known(k) && !out(k)).slice(0, 14).forEach(k => change(k, 1)); history.replaceState(null, '', location.pathname + location.hash); } const aim = () => { const li = $(`li.dish[id="${CSS.escape(location.hash.slice(1))}"]`), p = li?.closest('[role=tabpanel]'); if (p) { show($(`[aria-controls=${p.id}]`), 'link'); li.scrollIntoView({block: 'center'}); } }; aim(); addEventListener('hashchange', aim); }
new ResizeObserver(() => { cloth(); settle(); }).observe(laid); addEventListener('desk', paint); addEventListener('storage', paint); cloth(); paint(); ready();
