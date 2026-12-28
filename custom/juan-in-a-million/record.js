// How many could you do? And a clock to race the women's record: five in 51 minutes and 43 seconds.
import {$, $$, D, calm, ready, store} from '../kit/kit.js';
import {desk, id} from '../desk/apply.js';
import {pile} from './pile.js';
const {women: FIVE, pace: ALL} = D.record, EACH = ALL / FIVE, KEY = 'juan-race', W = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'], tell = $('#tell'), bill = $('#bill'), plates = $$('.plates button');
const SAY = ['Some people split it four ways.', 'You can cancel lunch.', 'One more and you’ve tied Adam Richman.', 'That’s Adam Richman’s number, from Man v. Food.', 'That ties the women’s record.', 'That’s past the women’s record. Three to go for the men’s.', 'Two to go for the men’s record.', 'So close.', 'That ties the men’s record.', 'That would be a new record.'];
const cost = () => parseFloat(desk.dish[id(D.dj[0])]?.p) || D.dj[1]; let n = 0;
const show = k => { n = k; plates.forEach((b, i) => { b.setAttribute('aria-checked', i + 1 === k); b.tabIndex = i + 1 === k || (!k && !i) ? 0 : -1; b.toggleAttribute('data-full', i < k); }); if (k) { tell.textContent = `${W[k - 1]}. ${SAY[k - 1]}`; bill.textContent = `${k} × $${cost().toFixed(2)} = $${(k * cost()).toFixed(2)}`; } };
plates.forEach((b, i) => b.addEventListener('click', () => show(i + 1))); $('.plates').addEventListener('keydown', e => { const k = {ArrowRight: n + 1, ArrowDown: n + 1, ArrowLeft: n - 1, ArrowUp: n - 1, Home: 1, End: 10}[e.key]; if (k === undefined) return; e.preventDefault(); show((Math.max(k, k < 1 ? 10 : 1) - 1) % 10 + 1); plates[n - 1].focus(); }); addEventListener('desk', () => n && show(n));

plates[0].toggleAttribute('data-full', true);

/* ---- The race ---- */
const says = $('#race-says'), clock = $('#clock'), start = $('#start'), going = $('#going'), rows = $('#rows'), you = $('#you'), theirs = $$('i', rows.firstElementChild), mine = $$('i', you), FIRST = says.textContent; let mode = null, t0 = 0, splits = [], tick = 0, at = -1, lock = null;
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, fill = (L, x) => L.forEach((i, k) => i.style.setProperty('--f', Math.max(0, Math.min(1, x - k))));
const P = await pile($('#eaten'), {place: (w, h) => { const r = Math.min(w * .32, h * .36); return {x: w / 2, y: h - r * .62, r}; }, seed: 21}); P.set(4);
const stay = async on => { try { if (on) lock = await navigator.wakeLock?.request('screen'); else { await lock?.release(); lock = null; } } catch { /* the screen may dim, that's all */ } };
const eat = s => { const k = Math.min(FIVE, Math.floor(s / EACH)), f = k >= FIVE ? 1 : s % EACH / EACH; if (k !== at && k < FIVE) { at = k; P.set(4); } P.eat(f); clock.textContent = mmss(Math.min(s, 35999)); fill(theirs, s / EACH); };
const finish = words => { mode = null; cancelAnimationFrame(tick); clearInterval(tick); store.set(KEY, null); stay(false); says.textContent = words; start.hidden = false; going.hidden = true; $('button', start).focus({preventScroll: true}); };
const frame = () => { if (mode !== 'watch') return; const s = (performance.now() - t0) / 1000 * (calm ? 600 : 60); if (s >= ALL) { eat(ALL); finish('Five, in 51 minutes and 43 seconds. That’s the women’s record.'); return; } eat(s); tick = requestAnimationFrame(frame); };
$('#watch').addEventListener('click', () => { mode = 'watch'; at = -1; rows.hidden = false; you.hidden = true; says.textContent = 'Every second here is a minute at the table.'; start.hidden = true; going.hidden = false; $('#ate').hidden = true; t0 = performance.now(); $('#stop').focus({preventScroll: true}); frame(); });
// The real thing runs on the wall clock, so a phone that goes to sleep doesn't stop it
const beat = () => { if (mode !== 'race') return; const s = (Date.now() - t0) / 1000; eat(s); fill(mine, splits.length); }, go = () => { mode = 'race'; at = -1; rows.hidden = false; you.hidden = false; start.hidden = true; going.hidden = false; $('#ate').hidden = false; stay(true); clearInterval(tick); beat(); tick = setInterval(beat, 500); };
$('#race').addEventListener('click', () => { t0 = Date.now(); splits = []; store.set(KEY, {t0, splits}); says.textContent = 'Go! Tap the red button every time you finish one.'; go(); $('#ate').focus({preventScroll: true}); });
$('#ate').addEventListener('click', () => { const s = (Date.now() - t0) / 1000; splits.push(Math.round(s)); store.set(KEY, {t0, splits}); fill(mine, splits.length); const ahead = splits.length * EACH - s; if (splits.length >= FIVE) { finish(`Five in ${mmss(s)}. ${s < ALL ? 'That’s faster than the women’s record. Tell somebody.' : 'The record’s still 51:43, but that’s five Don Juans.'}`); return; } says.textContent = `${W[splits.length - 1]} down in ${mmss(s)}. ${ahead > 0 ? `You’re ${mmss(ahead)} ahead of the record.` : `The record’s ${mmss(-ahead)} ahead of you.`}`; });
$('#stop').addEventListener('click', () => { const was = mode, k = splits.length; finish(was === 'race' && k ? `You did ${k === 1 ? 'one' : W[k - 1].toLowerCase()}. There’s no shame in a to-go box.` : FIRST); if (was === 'watch') { P.set(4); clock.textContent = '0:00'; rows.hidden = true; } });
{ const old = store.get(KEY); if (old && Date.now() - old.t0 < 3 * 3600e3 && Array.isArray(old.splits)) { t0 = old.t0; splits = old.splits; says.textContent = 'Still going. Tap the red button every time you finish one.'; go(); } }
document.addEventListener('visibilitychange', () => { if (!document.hidden && mode === 'race') stay(true); }); ready();
