// The front page: a cloth that moves like water with the name printed on it, three boats to push around, and one egg to stir. Under it, a table to look over.
import {$, $$, D, make, money, phone, ready} from '../kit/kit.js';
import {price} from './order.js';
import {border, field, words} from './print.js';
import {hands, mixed, swirl} from './hands.js';
import {load, sea} from './sea.js';
const box = $('#sea'), canvas = $('#cloth'), egg = $('#egg'), say = $('.say');
const print = (x, W, H) => { const small = W < 821, e = small ? 38 : Math.min(98, Math.max(58, W * .066)); box.style.setProperty('--e', e + 'px'); border(x, W, H, e);
  const name = small ? [e * 1.35, e * 1.45, W - e * 2.7, H * .34] : [e * 1.62, e * 1.75, W * .475, H * .50], s = words(x, ['Bread', 'Boat'], name, {at: small ? .5 : 0, down: 0, lead: .97}); const low = small ? 0 : H - e * 1.3 - say.offsetHeight - 26;
  field(x, W, H, e * 1.12, small ? 82 : Math.min(168, W * .115), [[name[0] - 14, name[1] - 24, small ? name[2] + 28 : s * 3.6, s * 1.9 + 34], ...(small ? [] : [[0, low, Math.max(W * .44, say.offsetWidth + e * 1.6), H]])]); };
let S, A;
const place = () => { const W = S.w, H = S.h, small = W < 821, [b, c] = S.boats.slice(1); const set = (o, wide, x, y, a) => { o.wide = wide; o.home = [x * W, y * H, a]; if (!o.set) { [o.x, o.y, o.a] = o.home; o.set = true; } }; if (small) { set(A, Math.min(W * 1.06, H * .74), .5, .665, -.06); set(b, W * .43, .14, .945, -.5); set(c, W * .43, .89, .95, .42); } else { const w = Math.min(W * .47, H * .92); set(A, w, .742, .455, -.07); set(b, w * .42, .555, .865, -.3); set(c, w * .42, .915, .855, .26); } S.wake(); };
const words1 = () => { const m = mixed(A); if ('done' in box.dataset) return; if (m >= 1) { box.dataset.done = ''; egg.textContent = 'Now tear an end off'; egg.classList.add('go'); } else if (m > .12 && !egg.disabled) egg.textContent = m > .6 ? 'Nearly there' : 'Keep going'; };
Promise.race([document.fonts.load('900 80px "Inknut Antiqua"').catch(() => {}), new Promise(r => setTimeout(r, 2500))]).then(() => Promise.all(['adjaruli', 'beef', 'bean'].map(n => load(`${D.P}sea-${n}.webp`)))).then(pics => {
  S = sea(canvas, print); if (!S) throw Error('flat'); window.S = S; A = S.float(pics[0], {cheese: [.4949, .5072, .2174, .272], z: 3}); pics.slice(1).forEach((p, i) => S.float(p, {z: 1 + i})); place(); hands(S, canvas, {told: k => { if (k === 'stir' || k === 'up') words1(); }}); let wait = 0; new ResizeObserver(() => { clearTimeout(wait); wait = setTimeout(() => { if (Math.abs(canvas.clientWidth - S.w) > 1 || Math.abs(canvas.clientHeight - S.h) > 90) { S.resize(); } place(); }, 120); }).observe(canvas);
  egg.addEventListener('click', () => { if ('done' in box.dataset) { location.href = D.eat + '?stirred'; return; } egg.disabled = true; egg.textContent = 'Stirring'; if (phone()) canvas.scrollIntoView({behavior: 'smooth', block: 'start'}); swirl(S, A, 3400, () => { egg.disabled = false; A.spun = 9; words1(); }); }); S.draw(); box.classList.add('live'); requestAnimationFrame(() => ready());
}).catch(() => { box.classList.add('flat'); egg.textContent = 'How to eat it'; egg.addEventListener('click', () => { location.href = D.eat; }); ready(); });

/* ---- What's on this table? ---- */
const card = $('#card'), pins = $$('#photo button'); let now = D.pins[0];
const show = k => { now = k; const f = D.food[k]; pins.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); card.replaceChildren(make('h2', {}, f.n), make('p', {}, f.t + '.'), make('b', {class: 'cost'}, money(price(k)) + (f.only ? ' a bottle' : f.bottle ? ' a glass' : '')), make('a', {class: 'btn', href: `${D.menu}?add=${k}`}, 'Put it on my table')); };
$('#photo').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.k); }); pins.forEach(b => b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(b.dataset.k); })); addEventListener('desk', () => show(now)); show(now);
