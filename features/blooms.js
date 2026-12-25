// Flowers that open from a bud (0) to full bloom (1). Shared by the tuning game and the artwork drawn at build time.
const KIND = {
  daisy: {n: 13, p: (c) => `<path d="M0 0C-9-12-9-36 0-44 9-36 9-12 0 0z" fill="${c}"/>`, mid: 11, face: '#ffc93c'},
  poppy: {n: 6, p: (c, d) => `<path d="M0 0C-24-8-27-38-9-42-3-44 3-44 9-42 27-38 24-8 0 0z" fill="${c}"/><path d="M0-8V-24" stroke="${d}" stroke-width="4" stroke-linecap="round"/>`, mid: 9, face: '#2a0a1c'},
  star: {n: 8, p: (c, d) => `<path d="M0 0C-12-14-10-30 0-46 10-30 12-14 0 0z" fill="${c}"/><path d="M0-4V-34" stroke="${d}" stroke-width="2.4"/>`, mid: 10, face: '#fff3c4'}
};
export const NAMES = Object.keys(KIND);
export const bloom = (kind, color, dark, open = 1) => { const k = KIND[kind]; return Array.from({length: k.n}, (_, i) => `<g class="pt" style="transform:rotate(${(((i / k.n) * 360 - 180 + 180 / k.n) * open).toFixed(1)}deg) scale(${(.62 + open * .38).toFixed(2)})">${k.p(i % 2 ? color : color, dark)}</g>`).join('') + `<circle class="ct" r="${k.mid}" fill="${k.face}" style="transform:scale(${open.toFixed(2)})"/>`; };
export const COLORS = [['#ff6b5a', '#b8291a'], ['#ffc93c', '#c98a00'], ['#ff9ecb', '#d1488a'], ['#8f5bea', '#5526a8'], ['#ffffff', '#c9b8e8'], ['#ff8f3c', '#c04f08'], ['#e0418f', '#8f1257'], ['#5fa8ff', '#1f5fb8']];
