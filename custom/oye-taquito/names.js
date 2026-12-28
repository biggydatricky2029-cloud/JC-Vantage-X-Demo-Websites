// Say what you want on it, and this says what it's called. It works backwards, too.
import {$, $$, calm, clamp, money, ready} from '../kit/kit.js';
import {change, out, price} from './phrase.js';
const f = $('#mix'), plate = $('#plate'), big = $('#called'), what = $('#what'), cost = $('#cost'), add = $('#add'), fix = $('#fix'), L = Object.fromEntries($$('img', plate).map(i => [i.dataset.l, i]));
// [tortilla, meat, cheese]
const WHAT = {mini: ['corn', '', 0], quesa: ['corn', '', 1], pirata: ['flour', 'beef', 1], gringa: ['flour', 'pastor', 1], campechano: ['flour', 'both', 0]};
const NAMES = {mini: ['Taquito', 'The one we’re named after. Corn tortilla, cilantro, onion, avocado and queso fresco.'], quesa: ['Quesa taco', 'A corn tortilla with melted cheese and your choice of meat.'], pirata: ['Pirata', 'Beef and melted cheese on flour, with onion, cilantro and avocado.'], gringa: ['Gringa', 'Al pastor and melted cheese, folded in a flour tortilla.'], campechano: ['Campechano', 'Can’t choose? Neither could we. Beef and al pastor together on flour.']};
const read = () => ({t: f.elements.t.value, m: f.elements.m.value, c: +f.elements.c.value}), set = (t, m, c) => { f.elements.t.value = t; f.elements.m.value = m; f.elements.c.value = String(c); go(); };
const find = ({t, m, c}) => t === 'corn' ? m === 'both' ? null : c ? 'quesa' : 'mini' : m === 'both' ? c ? null : 'campechano' : c ? m === 'beef' ? 'pirata' : 'gringa' : null;
// The closest thing that does have a name
const near = ({t, m, c}) => t === 'corn' ? ['On corn, pick one meat.', 'Just the beef', ['corn', 'beef', c]] : m === 'both' ? ['Both meats on flour is a Campechano. Want cheese on it? Ask at the window.', 'Make it a Campechano', ['flour', 'both', 0]] : [`Add melted cheese and it’s a ${m === 'beef' ? 'Pirata' : 'Gringa'}.`, 'Add the cheese', ['flour', m, 1]];
let wasOn = {}, key = null;
// The name fills the line: first by getting wider, then by getting bigger
const fit = (at = 1) => { const W = big.parentElement.clientWidth, most = Math.min(innerWidth < 821 ? innerHeight * .16 : innerHeight * .31, 340), put = (s, w, g) => { big.style.fontSize = `${s}px`; big.style.fontStretch = `${w}%`; big.style.fontWeight = g; }; put(most, 25, 1000); const a = big.scrollWidth; put(most, 151, 1000); const b = big.scrollWidth, w = clamp(25 + 126 * (W - a) / (b - a), 25, 151); let s = most; put(s, w, 1000); const now = big.scrollWidth; if (now > W) s = most * W / now; put(s, at < 1 ? 25 + (w - 25) * at : w, at < 1 ? 100 + 900 * at : 1000); };
const voice = () => { if (calm) { fit(); return; } const t0 = performance.now(), me = key; const go = t => { if (me !== key) return; const k = clamp((t - t0) / 420), e = 1 - (1 - k) ** 3; fit(k < 1 ? e : 1); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); };
const layer = (n, show) => { const i = L[n]; if (!!wasOn[n] === show) return; wasOn[n] = show; i.toggleAttribute('data-on', show); };
const go = () => {
  const v = read(), k = find(v); layer('corn', v.t === 'corn'); layer('flour', v.t === 'flour'); layer('melt', !!v.c); for (const m of ['beef', 'pastor', 'both']) layer(m, v.m === m); layer('avocado', k === 'mini' || k === 'pirata'); layer('queso', k === 'mini');
  const same = k ?? 'none' + v.t + v.m + v.c; if (same !== key) { key = same; big.textContent = k ? NAMES[k][0] : '¿Mande?'; voice(); } $$('[data-name]').forEach(b => b.setAttribute('aria-pressed', b.dataset.name === k)); plate.toggleAttribute('data-none', !k); fix.hidden = !!k;
  if (k) { const code = ['mini', 'quesa'].includes(k) ? `${k}.${v.m}` : k, gone = out(code); what.textContent = NAMES[k][1]; cost.textContent = gone ? 'Sold out' : `${money(price(code))}${k === 'mini' ? ' each' : ''}`; cost.hidden = false; add.hidden = gone; add.dataset.k = code; add.textContent = 'Put it in my order'; add.classList.remove('went'); } else { const [t, b, to] = near(v); what.textContent = `That one isn’t on our menu. ${t}`; cost.hidden = true; add.hidden = true; fix.textContent = b; fix.onclick = () => { set(...to); f.elements[to[2] === v.c ? 'm' : 'c'][0]?.focus?.({preventScroll: true}); }; }
};
f.addEventListener('input', go); f.addEventListener('submit', e => e.preventDefault()); $$('[data-name]').forEach(b => b.addEventListener('click', () => { const [t, m, c] = WHAT[b.dataset.name]; set(t, m || (read().m === 'both' ? 'beef' : read().m), c); }));
add.addEventListener('click', () => { if (add.classList.contains('went')) { location.href = add.dataset.to; return; } change(add.dataset.k, 1); add.textContent = 'It’s in there. See my order'; add.classList.add('went'); });
let ask = 0; addEventListener('resize', () => { ask ||= requestAnimationFrame(() => { ask = 0; fit(); }); }); document.fonts?.ready.then(() => fit()); addEventListener('desk', go);
{ const h = location.hash.slice(1); if (WHAT[h]) { const [t, m, c] = WHAT[h]; f.elements.t.value = t; f.elements.m.value = m || 'beef'; f.elements.c.value = String(c); } } go(); ready();
