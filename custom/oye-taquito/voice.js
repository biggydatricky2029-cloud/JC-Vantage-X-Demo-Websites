// Letters that go from a whisper to a shout. Each one is a mix of four outlines: narrow or wide, thin or heavy.
import {CAP, GLYPHS} from './glyphs.js';
const mix4 = (a, b, c, d, w, g) => (a * (1 - w) + b * w) * (1 - g) + (c * (1 - w) + d * w) * g;
// How wide a letter is, in font units. w and g go from 0 to 1.
export const wide = (ch, w, g) => { const a = GLYPHS[ch].a; return mix4(a[0], a[1], a[2], a[3], w, g); };
// The loudest a row of letters can get and still be this wide: [width, weight]. It gets narrower first, then lighter.
export const fit = (row, units) => { const sum = (w, g) => row.reduce((n, c) => n + wide(c, w, g), 0), thin = sum(0, 0), slim = sum(0, 1), full = sum(1, 1); return units < slim ? [0, Math.max(0, (units - thin) / (slim - thin))] : [Math.min(1, (units - slim) / (full - slim)), 1]; };
// Adds a letter to the current path. (x, y) is the left end of its baseline, k is pixels per font unit.
export const letter = (c, ch, x, y, k, w, g) => {
  const {e, o, m: [A, B, C, E]} = GLYPHS[ch], n = o.length, X = new Float32Array(n), Y = new Float32Array(n); for (let i = 0; i < n; i++) { X[i] = x + k * mix4(A[i * 2], B[i * 2], C[i * 2], E[i * 2], w, g); Y[i] = y + k * mix4(A[i * 2 + 1], B[i * 2 + 1], C[i * 2 + 1], E[i * 2 + 1], w, g); }
  // TrueType outlines: a 1 is a point on the curve, a 0 bends it, and two 0s in a row have a point halfway between them
  let from = 0; for (const to of e) { const len = to - from + 1, at = i => from + (i % len); let s = 0; while (s < len && o[at(s)] !== '1') s++; if (s === len) s = 0; c.moveTo(X[at(s)], Y[at(s)]); for (let i = 1; i <= len; i++) { const p = at(s + i); if (o[p] === '1') c.lineTo(X[p], Y[p]); else { const q = at(s + i + 1); if (o[q] === '1') { c.quadraticCurveTo(X[p], Y[p], X[q], Y[q]); i++; } else c.quadraticCurveTo(X[p], Y[p], (X[p] + X[q]) / 2, (Y[p] + Y[q]) / 2); } } c.closePath(); from = to + 1; }
};
export {CAP};
