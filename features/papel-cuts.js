// The papel picado sheet and its cuts. Shared by the feature and by the flags drawn at build time.
export const SHAPE = {
  circle: '<circle r="9"/>', diamond: '<path d="M0-12L8 0 0 12-8 0z"/>', petal: '<path d="M0-15Q10 0 0 13-10 0 0-15z"/>',
  heart: '<path d="M0 12C-14 1-12-11-5-11-2-11 0-8 0-6 0-8 2-11 5-11 12-11 14 1 0 12z"/>', star: '<path d="M0-12L3-4 11-4 5 2 7 10 0 5-7 10-5 2-11-4-3-4z"/>',
  bird: '<path d="M-14-3Q-8-9-3-5L1-14Q8-11 6-4 12-7 15-4L11-1Q10 7 1 8L-6 13-5 6Q-12 4-14-3z"/>', moon: '<path d="M4-12A12 12 0 1 0 4 12 15 15 0 0 1 4-12z"/>'
};
const f = n => +n.toFixed(1);
// A cut at (x, y) from the center shows up once for every layer of folded paper
export const copies = ({s, x, y, k}, fold) => {
  const all = [[x, y], [-x, y], ...(fold > 2 ? [[x, -y], [-x, -y]] : []), ...(fold > 4 ? [[y, x], [-y, x], [y, -x], [-y, -x]] : [])];
  return [...new Map(all.map(([a, b]) => [`${f(a)},${f(b)}`, [a, b]])).values()].map(([a, b]) => `<g transform="translate(${f(150 + a)} ${f(158 + b)}) rotate(${f(Math.hypot(a, b) < 4 ? 0 : Math.atan2(b, a) * 180 / Math.PI + 90)}) scale(${a < 0 ? -k : k} ${k})">${SHAPE[s]}</g>`).join('');
};
export const SHEET = `<path fill="#fff" d="M0 0h300v300q0 28-25 28t-25-28q0 28-25 28t-25-28q0 28-25 28t-25-28q0 28-25 28t-25-28q0 28-25 28T50 300q0 28-25 28T0 300z"/>`;
const trim = Array.from({length: 12}, (_, i) => `<rect x="${12.5 + i * 23.5}" y="10" width="14" height="6" rx="3"/>`).join('') + Array.from({length: 6}, (_, i) => `<circle cx="${25 + i * 50}" cy="304" r="8"/>`).join('');
export const sheet = (cuts, fold) => `${SHEET}<g fill="#000">${trim}${cuts.map(c => copies(c, c.f ?? fold)).join('')}</g>`;
export const FIRST = [{s: 'circle', x: 0, y: 0, k: 1.1}, {s: 'petal', x: 0, y: 34, k: 1.15}, {s: 'petal', x: 24, y: 24, k: 1.15}, {s: 'diamond', x: 22, y: 56, k: 1}, {s: 'heart', x: 0, y: 84, k: 1.5}, {s: 'petal', x: 62, y: 62, k: 1.6}, {s: 'circle', x: 38, y: 88, k: .9}, {s: 'bird', x: 104, y: 104, k: 1.5}, {s: 'diamond', x: 70, y: 112, k: 1}, {s: 'moon', x: 0, y: 116, k: .9}];
