// Build a bowl: choose what's in it, dress it, stir it, and see what eight hours does to a broth
import {bowl, picture} from './soup.js';
import {$, $$, D, clamp, list, ready} from './kit.js';
import {priceOf} from '../desk/apply.js';
// The owner's prices, when they've changed any
for (const [n, b] of Object.entries(D.bases)) b.cost = priceOf(n, b.cost);

const el = $('.mine'), base = () => $('input[name=base]:checked').value, START = [['onion', 9], ['scallion', 20]], fill = k => [...D.bases[k].bits, ...START], m = bowl(el, {list: fill(base()), seed: 8, size: 1.18}), had = {}, said = $('.said'), fresh = $('#fresh'), copy = $('#copy'); if (!m) picture(el);
const drop = k => { if (!m) return; if (k === 'hoisin' || k === 'sriracha') m.b.sauce(k, .34 + Math.random() * .32, .34 + Math.random() * .32); else for (let q = {sprout: 4, cilantro: 3, basil: 2, jalapeno: 2}[k] ?? 1; q--;) m.b.add(k); m.wake(); };
const order = () => { const k = Object.keys(had).filter(x => had[x]), words = list(k.map(x => had[x] > 1 ? `${D.names[x].toLowerCase()} × ${had[x]}` : D.names[x].toLowerCase())); return `${base()}${words ? ` with ${words}` : ''}`; };
const tell = () => { const k = Object.keys(had).filter(x => had[x]), n = k.reduce((s, x) => s + had[x], 0); fresh.hidden = !n; const verdict = !n ? 'Nothing on top yet. That’s fine too, but come on.' : k.length === 7 ? 'The works. That’s the right answer.' : had.sriracha > 2 ? 'Bold. Keep some water close.' : had.hoisin > 2 ? 'Sweet tooth. Save room for a cookie.' : n > 9 ? 'That’s a garden, and we respect it.' : k.length > 3 ? 'Now we’re talking.' : 'Good start.'; said.innerHTML = '<b></b><i></i><span></span>'; const [a, c, v] = said.children; a.textContent = order(); c.textContent = D.bases[base()].cost; v.textContent = verdict; copy.textContent = 'Copy my order'; };
$$('.picks button').forEach(b => b.addEventListener('click', () => { const k = b.dataset.k; had[k] = (had[k] || 0) + 1; const i = $('i', b); i.hidden = false; i.textContent = had[k]; drop(k); tell(); }));
// A new base keeps whatever you've already thrown in
$$('input[name=base]').forEach(r => r.addEventListener('change', () => { if (m) { m.b.fresh(fill(base())); Object.entries(had).forEach(([k, n]) => { for (let i = 0; i < Math.min(n, 6); i++) drop(k); }); m.b.ripple(.5, .5, 1.4); m.wake(); } tell(); }));
fresh.addEventListener('click', () => { for (const k in had) had[k] = 0; $$('.picks i').forEach(i => { i.hidden = true; }); m?.b.fresh(fill(base())); m?.wake(); tell(); });
copy.addEventListener('click', async () => { const t = `Hi! One ${order()}, please.`; try { await navigator.clipboard.writeText(t); copy.textContent = 'Copied. Paste it anywhere'; } catch { copy.textContent = 'Your browser said no. Screenshot it?'; } }); tell();

/* ---- Eight hours. The broth gets darker, and the number fills out. ---- */
const s = $('.simmer'), dial = $('input', s), num = $('.num', s), hrs = $('.hrs', s), why = $('.why', s), WHY = [[.6, 'That’s hot water. Nobody wants hot water.'], [2.5, 'Tea, maybe. Keep going.'], [5, 'Smells like something now.'], [7.6, 'So close. Don’t you dare.'], [9, 'That’s how long our broth simmers. Good things fill out when you give them time.']];
const cook = first => { const h = +dial.value, p = clamp(h / 8), n = Math.floor(h + .05); num.textContent = n; hrs.textContent = n === 1 ? 'hour' : 'hours'; s.style.setProperty('--year', (2050 - 71 * p).toFixed(1)); s.style.setProperty('--p', p.toFixed(3)); if (!first) why.textContent = WHY.find(x => h <= x[0])[1]; if (m) { m.b.cook = p ** .8; m.wake(); } else $('.still', el)?.style.setProperty('filter', `saturate(${.15 + p * .85}) brightness(${1.35 - p * .35})`); }; dial.addEventListener('input', () => cook()); cook(true);
ready();
