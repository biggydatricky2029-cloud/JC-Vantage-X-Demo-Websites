// When the kitchen can have an order ready. The order page and the server both use this, so they always agree.
export const ZONE = 'America/Denver', PREP = 25, STEP = 15;
// Pickup hours by weekday (0 is Sunday), in minutes after midnight. Breakfast is weekdays only, and the all-day menu starts at 11.
const week = d => d > 0 && d < 6, SERVED = {breakfast: d => week(d) ? [540, 720] : null, day: d => week(d) ? [660, 1260] : [720, 1260]}, DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const format = new Intl.DateTimeFormat('en-US', {timeZone: ZONE, weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'});
// The clock in Aspen: {date: '2026-12-27', day: 0, min: 1005}
export const local = (t = Date.now()) => { const p = Object.fromEntries(format.formatToParts(new Date(t)).map(x => [x.type, x.value])); return {date: `${p.year}-${p.month}-${p.day}`, day: DAYS.indexOf(p.weekday), min: +p.hour * 60 + +p.minute}; };
// Aspen time to world time, whatever the season
export const world = (date, min) => { const [y, m, d] = date.split('-').map(Number), want = Date.UTC(y, m - 1, d, 0, min); let t = want; for (let i = 0; i < 2; i++) { const l = local(t), [a, b, c] = l.date.split('-').map(Number); t += want - Date.UTC(a, b - 1, c, 0, l.min); } return new Date(t); };
// The hours every one of these kinds of dish is served on that day
export const served = (kinds, day) => { let from = 0, to = 1440; for (const k of kinds.length ? kinds : ['day']) { const s = SERVED[k]?.(day); if (!s) return null; from = Math.max(from, s[0]); to = Math.min(to, s[1]); } return from < to ? [from, to] : null; };
// The next day there's time to make all of it: {date, day, ahead: days from now, soon: ready as soon as possible, times: [minutes]}
export const slots = (kinds, now = Date.now()) => {
  for (let ahead = 0; ahead < 8; ahead++) {
    const l = local(now + ahead * 864e5), s = served(kinds, l.day); if (!s) continue; const start = ahead ? 0 : l.min, first = Math.ceil((Math.max(s[0], start) + PREP) / STEP) * STEP, last = s[1] - STEP, times = []; for (let m = first; m <= last; m += STEP) times.push(m);
    if (times.length) return {date: l.date, day: l.day, ahead, soon: !ahead && l.min >= s[0], times};
  } return null;
};
// Can this be picked up then? A few minutes' grace, for people who read slowly.
export const fits = (kinds, date, min, now = Date.now()) => { const l = local(world(date, min).getTime()), s = served(kinds, l.day); return !!s && min >= s[0] + STEP && min <= s[1] && world(date, min).getTime() >= now + (PREP - 12) * 6e4 && world(date, min).getTime() < now + 8 * 864e5; };
