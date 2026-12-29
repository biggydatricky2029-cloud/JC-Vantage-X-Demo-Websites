// The glass, and every deadline from the day both sides signed
import {$, $$, make, ready} from '../kit/kit.js';
import {lens} from './lens.js';
lens($('[data-lens]'));
const DAY = 864e5, day = (y, m, d) => new Date(Date.UTC(y, m, d)), plus = (d, n) => new Date(+d + n * DAY), wk = d => d.getUTCDay(), same = (a, b) => +a === +b, nth = (y, m, w, n) => { const f = day(y, m, 1); return plus(f, (w - wk(f) + 7) % 7 + 7 * (n - 1)); }, last = (y, m, w) => { const e = day(y, m + 1, 0); return plus(e, -((wk(e) - w + 7) % 7)); };
// Federal holidays, and the weekday they're kept on when they fall on a weekend
const holidays = y => [day(y, 0, 1), nth(y, 0, 1, 3), nth(y, 1, 1, 3), last(y, 4, 1), day(y, 5, 19), day(y, 6, 4), nth(y, 8, 1, 1), nth(y, 9, 1, 2), day(y, 10, 11), nth(y, 10, 4, 4), day(y, 11, 25)].flatMap(d => wk(d) === 6 ? [d, plus(d, -1)] : wk(d) === 0 ? [d, plus(d, 1)] : [d]), off = d => [d.getUTCFullYear(), d.getUTCFullYear() + 1].some(y => holidays(y).some(h => same(h, d))), rest = d => wk(d) % 6 === 0 || off(d);
export const working = d => { while (rest(d)) d = plus(d, 1); return d; };
// The lender's rule counts every day but Sundays and federal holidays
export const back3 = d => { let n = 3; while (n) { d = plus(d, -1); if (wk(d) && !off(d)) n--; } return d; };
const f = $('.dates form'), v = n => +f.elements[n].value, list = $('.days'), long = d => d.toLocaleDateString('en-US', {timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric'}), t0 = new Date(); let L = [];
f.elements.day.value = `${t0.getFullYear()}-${String(t0.getMonth() + 1).padStart(2, '0')}-${String(t0.getDate()).padStart(2, '0')}`;
const lay = () => { $$('output', f).forEach(o => { const n = v(o.dataset.o); o.textContent = `${n} day${n === 1 ? '' : 's'}`; }); const m = f.elements.day.value.match(/^(\d{4})-(\d\d)-(\d\d)$/); if (!m) return; const d0 = day(+m[1], m[2] - 1, +m[3]), due = working(plus(d0, 3)), close = plus(d0, v('close')), opt = v('option'), loan = v('loan');
  L = [[d0, 'Both sides sign', 'This is your effective date. Everything counts from here.'], [due, 'Deposit and option fee due', same(due, plus(d0, 3)) ? 'Get both to the title company by the end of the day.' : `Day three is a ${rest(plus(d0, 3)) && off(plus(d0, 3)) ? 'holiday' : 'weekend'}, so it moves to here.`],
    ...(opt ? [[plus(d0, opt), 'Option period ends at 5:00 p.m.', `Your last chance to back out for any reason.${rest(plus(d0, opt)) ? ' It doesn’t move for weekends or holidays.' : ''}`, 17]] : []), ...(loan ? [[plus(d0, loan), 'Loan approval', 'If you don’t have it, give notice in writing by today.']] : []),
    [plus(d0, 20), 'Title papers arrive', 'About now. Then the clock starts on your objections.'], [back3(close), 'Closing disclosure', 'Your lender has to get you the final numbers by now.'], [close, 'Closing', rest(close) ? 'That’s a weekend or a holiday. Pick another day.' : 'Sign, and get your keys.']].sort((a, b) => a[0] - b[0]);
  list.replaceChildren(...L.map(([d, t, s]) => make('li', {class: /Option period|Closing$/.test(t) ? 'key' : ''}, make('time', {datetime: d.toISOString().slice(0, 10)}, long(d)), make('b', {}, t), make('span', {}, s)))); };
f.addEventListener('input', lay); f.addEventListener('submit', e => e.preventDefault()); lay();
$('.save').addEventListener('click', () => { const c = d => d.toISOString().slice(0, 10).replace(/-/g, ''), x = s => s.replace(/([,;\\])/g, '\\$1'), body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Floyd Real Estate demo//Deadlines//EN', ...L.flatMap(([d, t, s, h], i) => ['BEGIN:VEVENT', `UID:${c(d)}-${i}@floyd-demo`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, ...(h ? [`DTSTART:${c(d)}T${h - 1}0000`, `DTEND:${c(d)}T${h}0000`] : [`DTSTART;VALUE=DATE:${c(d)}`, `DTEND;VALUE=DATE:${c(plus(d, 1))}`]), `SUMMARY:${x(t)}`, `DESCRIPTION:${x(s)}`, 'END:VEVENT']), 'END:VCALENDAR'].join('\r\n'), a = make('a', {href: URL.createObjectURL(new Blob([body], {type: 'text/calendar'})), download: 'contract-deadlines.ics'}); document.body.append(a); a.click(); a.remove(); });
$('.print').addEventListener('click', () => print());
if (new URLSearchParams(location.search).get('go') === 'dates') $('#dates').scrollIntoView();
ready();
