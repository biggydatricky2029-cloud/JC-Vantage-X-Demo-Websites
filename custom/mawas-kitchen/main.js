// Mawa's Kitchen, on every page: the phone menu, today's hours, events that take themselves down, and a table in one sentence.
import {$, $$, make, aspen, iso, long, clock, served, low, DAY, two, ready} from './kit.js';
// What passes across the screen between pages. It's fetched early, so it's there when someone leaves.
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) addEventListener('load', () => { new Image().src = '/photos/mawas-kitchen/velvet.webp'; }, {once: true});

/* ---- Phone menu ---- */
{ const b = $('.more'), panel = $('#panel'), set = on => { panel.hidden = !on; b.setAttribute('aria-expanded', String(on)); b.textContent = on ? 'Close' : 'Menu'; document.documentElement.style.overflow = on ? 'hidden' : ''; }; b.addEventListener('click', () => set(panel.hidden)); addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { set(false); b.focus(); } }); matchMedia('(min-width:1161px)').addEventListener('change', () => set(false)); addEventListener('pageshow', () => set(false)); }

/* ---- Today, and events that take themselves down ---- */
{
  const say = () => { const {min, date} = aspen(), all = served(date), on = all.find(([, a, b]) => min >= a && min < b), next = all.find(([, a]) => a > min), later = new Date(+date + DAY), [n, a] = served(later)[0]; const t = on ? `Open now: ${low(on[0])} until ${clock(on[2])}.${next ? ` ${next[0]} from ${clock(next[1])}.` : ''}` : next ? `Next today: ${low(next[0])}, from ${clock(next[1])} to ${clock(next[2])}.` : `Closed for today. ${n} tomorrow from ${clock(a)}.`; $$('.today').forEach(p => { p.textContent = t; }); $$('tr[data-day]').forEach(r => r.classList.toggle('now', +r.dataset.day === date.getUTCDay())); };
  say(); setInterval(say, 60000); const today = iso(aspen().date); $$('[data-until]').forEach(x => { if (x.dataset.until < today) x.remove(); }); if ($('#soon') && !$('#soon li')) $('#soon').hidden = true;
}

/* ---- A table for two, on Friday, at 7 PM ---- */
{
  const WORD = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'], forms = $$('[data-table]'), dialog = $('#book'), now = aspen(), days = Array.from({length: 75}, (_, i) => new Date(+now.date + i * DAY));
  // Seatings on the half hour, ending half an hour before the kitchen does
  const slots = d => served(d).map(([n, a, b]) => [n, Array.from({length: Math.floor((b - a) / 30)}, (_, i) => a + i * 30).filter(m => iso(d) !== iso(now.date) || m > now.min + 20)]).filter(([, l]) => l.length), open = days.filter(d => slots(d).length), first = open.find(d => slots(d).some(([n]) => n === 'Dinner')), state = {covers: 2, day: iso(first), time: 1140};
  const ruler = make('span', {'aria-hidden': 'true', style: 'position:absolute;visibility:hidden;white-space:pre;left:0;top:0'}); document.body.append(ruler);
  const fit = s => { if (!s.offsetParent) return; const c = getComputedStyle(s); ruler.style.font = c.font; ruler.style.letterSpacing = c.letterSpacing; ruler.textContent = s.selectedOptions[0]?.text ?? ''; s.style.width = `${Math.ceil(ruler.offsetWidth + parseFloat(c.fontSize) * .1) + 2}px`; };
  const draw = () => { const d = new Date(state.day + 'T00:00:00Z'), here = slots(d), all = here.flatMap(([, l]) => l); if (!all.includes(state.time)) state.time = all.reduce((a, b) => Math.abs(b - state.time) < Math.abs(a - state.time) ? b : a); const kind = here.find(([, l]) => l.includes(state.time))[0], url = `https://www.opentable.com/r/mawas-kitchen-aspen?covers=${state.covers}&dateTime=${state.day}T${two(Math.floor(state.time / 60))}:${two(state.time % 60)}`;
    for (const f of forms) { const {covers, day, time} = f.elements; covers.value = String(state.covers); day.value = state.day; time.replaceChildren(...here.map(([n, l]) => make('optgroup', {label: n}, ...l.map(m => make('option', {value: String(m)}, clock(m)))))); time.value = String(state.time); [covers, day, time].forEach(fit); $('[data-find]', f).href = url; $('.hint', f).textContent = state.day === '2026-12-31' && kind === 'Dinner' ? 'Our New Year’s Eve dinner.' : state.day === '2027-01-01' && kind === 'Brunch' ? 'Our New Year’s Day brunch.' : kind === 'Dinner' ? 'Two, three or four courses, from $98.' : `That’s ${low(kind)}, served until ${clock(served(d).find(([n]) => n === kind)[2])}.`; } };
  for (const f of forms) { f.elements.covers.append(...WORD.map((w, i) => make('option', {value: String(i + 1)}, w))); f.elements.day.append(...open.map(d => make('option', {value: iso(d)}, long(d)))); f.addEventListener('change', e => { state[e.target.name] = e.target.name === 'day' ? e.target.value : +e.target.value; draw(); }); f.addEventListener('submit', e => e.preventDefault()); }
  draw(); document.fonts.ready.then(draw); addEventListener('resize', () => forms.forEach(f => $$('select', f).forEach(fit)));
  const show = at => { if (at) { const [d, t] = at.split('T'), [h, m] = t.split(':'); if (open.some(x => iso(x) === d)) { state.day = d; state.time = +h * 60 + +m; } } dialog.showModal(); draw(); };
  $$('[data-reserve]').forEach(b => b.addEventListener('click', () => show(b.dataset.reserve))); $('[data-close]', dialog).addEventListener('click', () => dialog.close()); dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  $('#reserve-this')?.addEventListener('click', () => show(`${slots(new Date(state.day + 'T00:00:00Z')).some(([n]) => n === 'Dinner') ? state.day : iso(first)}T19:00`));
}
if (!document.querySelector('script[src*="mawas-kitchen/"]:not([src$="main.js"])')) ready();
