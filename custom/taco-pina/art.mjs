// What's drawn on the Taco Piña site: the pineapple from the sign. The tile from the bar is in tile.svg.
import {readFileSync} from 'node:fs';
export const P = '/photos/taco-pina/';
// Width and height of a webp, so the page saves room for each photo before it loads
const dims = name => { const b = readFileSync(`photos/taco-pina/${name}.webp`), kind = b.toString('latin1', 12, 16); if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 16383) + 1, (n >> 14 & 16383) + 1]; } return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; };
export const box = name => { const [w, h] = dims(name); return `width="${w}" height="${h}"`; };

/* ---- Drawings ---- */
// Every diamond in a pineapple shape: [x, y, row]. Used by the logo and by the neon on the reviews page.
export const diamonds = (cx, cy, rx, ry, w, h, round = 2.4) => {
  const out = [];
  for (let r = -20; r <= 20; r++) for (let c = -10; c <= 10; c++) {
    const x = cx + (c + (r % 2 ? .5 : 0)) * w, y = cy + r * h / 2, u = (x - cx) / rx, v = (y - cy) / ry;
    if (Math.abs(u) ** round + Math.abs(v) ** round <= 1) out.push([x, y, r]);
  }
  return out;
};
const LEAF = [[0, 74, 10], [-24, 62, 9], [24, 62, 9], [-47, 56, 8.5], [47, 56, 8.5], [-69, 48, 7.5], [69, 48, 7.5], [-88, 36, 6], [88, 36, 6]];
export const leaves = (x, y, k) => LEAF.map(([a, l, w]) => `<path d="M0 0C${-w * 1.3} ${-l * .3} ${-w} ${-l * .7} 0 ${-l} ${w} ${-l * .7} ${w * 1.3} ${-l * .3} 0 0z" transform="translate(${x} ${y}) rotate(${a}) scale(${k})"/>`);
export const mark = `<symbol id="pina" viewBox="0 0 100 190" fill="currentColor">${leaves(50, 78, 1).join('')}${diamonds(50, 132, 42, 55, 15.5, 19).map(([x, y]) => `<path d="M${x} ${y - 8}L${x + 6.3} ${y} ${x} ${y + 8} ${x - 6.3} ${y}z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`).join('')}</symbol>`;
