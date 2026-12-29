// When you'd get to each stop on a work day. The build and the browser both use it.
// A stop is {open: [[from, to], …] for each weekday, or null when nobody lists its hours, drive: minutes from the stop before}. Times are minutes after midnight.
export const PARK = 3, EARLY = 540;
const last = (w, stay) => w[1] - Math.min(stay, 15);
export const schedule = (stops, day, stay = 20, start = null) => {
  const go = stops.map((s, i) => ({i, w: s.open ? s.open[day] : [[660, 1200]], sure: !!s.open})).filter(x => x.w.length), hop = (a, b) => { let m = 0; for (let k = a.i + 1; k <= b.i; k++) m += stops[k].drive; return m + PARK; };
  // Leave a stop out if you couldn't get there before it closes. Then the rest of the day doesn't wait for it.
  const run = from => { const at = new Map(), missed = []; let t = null, p = null; for (const x of go) { const reach = t === null ? from ?? Math.max(EARLY, x.w[0][0]) : t + stay + hop(p, x), w = x.w.find(w => Math.max(reach, w[0]) <= last(w, stay)); if (!w) { missed.push(x.i); continue; } t = Math.max(reach, w[0]); at.set(x.i, {t, wait: p ? t - reach : Math.max(0, t - reach), w}); p = x; } return {at, missed}; };
  let r = run(start);
  // With no start time chosen, begin as late as you can without finishing any later, so nobody waits outside a door
  if (start === null && r.at.size) { const ids = [...r.at.keys()]; let L = r.at.get(ids.at(-1)).t; for (let k = ids.length - 2; k >= 0; k--) { const a = r.at.get(ids[k]), want = L - stay - hop({i: ids[k]}, {i: ids[k + 1]}); const s = stops[ids[k]], w = (s.open ? s.open[day] : [a.w]).findLast(w => w[0] <= want && Math.min(want, last(w, stay)) >= a.t); L = w ? Math.min(want, last(w, stay)) : a.t; a.t = L; } L = null; for (const [k, i] of ids.entries()) { const a = r.at.get(i); if (k) a.wait = Math.max(0, a.t - (L + stay + hop({i: ids[k - 1]}, {i}))); else a.wait = 0; L = a.t; } }
  const T = [...r.at.values()].map(a => a.t); return {at: r.at, missed: r.missed, closed: stops.map((s, i) => i).filter(i => stops[i].open && !stops[i].open[day].length), from: T[0] ?? null, to: T.length ? T.at(-1) + stay : null, wait: [...r.at.values()].reduce((s, a) => s + a.wait, 0)};
};
// The weekdays when you'd catch every stop open, in calendar order from Monday, and the one with the least waiting around
export const goodDays = (stops, stay = 20) => { const r = [1, 2, 3, 4, 5, 6, 0].map(d => [d, schedule(stops, d, stay)]).filter(([, r]) => r.at.size === stops.length); return {days: r.map(([d]) => d), best: [...r].sort((a, b) => Math.round(a[1].wait / 15) - Math.round(b[1].wait / 15))[0]?.[0] ?? null}; };
