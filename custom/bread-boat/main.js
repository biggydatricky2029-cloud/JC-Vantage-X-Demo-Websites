// On every page: whether they're open, with the days that don't follow the usual hours
import {$$, D, austin, openNow} from '../kit/kit.js';
const stamp = d => d.toISOString().slice(0, 10);
export const hours = () => { const {date, day} = austin(), week = []; for (let i = 0; i < 7; i++) { const d = new Date(date); d.setUTCDate(d.getUTCDate() + i); const own = D.special[stamp(d)], w = (day + i) % 7; if (own === undefined) week.push(...D.times.filter(t => t[0] === w)); else if (own) week.push([w, ...own]); } return week; };
const go = () => { const {on, text} = openNow(hours()); $$('.open').forEach(o => { o.textContent = text; o.hidden = !text; o.dataset.on = on; }); }; go(); setInterval(go, 60000);
// The holiday note takes itself down once the last of those days is over
{ const last = Object.keys(D.special).sort().pop(), {date} = austin(), first = new Date(Object.keys(D.special).sort()[0] + 'T00:00:00Z'); first.setUTCDate(first.getUTCDate() - 21); if (stamp(date) <= last && date >= first) $$('.holiday').forEach(h => { h.hidden = false; }); }
