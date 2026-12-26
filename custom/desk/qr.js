// A QR code, made right here so nothing has to be fetched. Byte mode, medium error correction, up to 213 letters.
// qr(text) gives rows of 1 and 0. drawing(text) gives an SVG with the quiet edge that phones need.
const EXP = [], LOG = []; for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; } const mul = (a, b) => a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0;
// For each size: check bytes in a block, then [how many blocks, data bytes in each]. Then where the small squares go.
const SIZE = [, [10, [1, 16]], [16, [1, 28]], [26, [1, 44]], [18, [2, 32]], [24, [2, 43]], [16, [4, 27]], [18, [4, 31]], [22, [2, 38], [2, 39]], [22, [3, 36], [2, 37]], [26, [4, 43], [1, 44]]], SQUARES = [, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
const MASK = [(r, c) => (r + c) % 2 === 0, r => r % 2 === 0, (r, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0, (r, c) => ((r >> 1) + Math.floor(c / 3)) % 2 === 0, (r, c) => r * c % 2 + r * c % 3 === 0, (r, c) => (r * c % 2 + r * c % 3) % 2 === 0, (r, c) => (r * c % 3 + (r + c) % 2) % 2 === 0];
const room = v => SIZE[v].slice(1).reduce((n, [b, d]) => n + b * d, 0), check = (x, bits, poly, len) => { let r = x << bits; for (let i = bits + len - 1; i >= bits; i--) if (r >> i & 1) r ^= poly << (i - bits); return x << bits | r; };

export const qr = text => {
  const letters = [...new TextEncoder().encode(text)]; let v = 1; while (room(v) * 8 < 4 + (v > 9 ? 16 : 8) + letters.length * 8) if (++v > 10) throw Error('Too long for a QR code');
  // The address as bits, filled up to size
  const bits = [], put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push(x >> i & 1); }, full = room(v) * 8; put(4, 4); put(letters.length, v > 9 ? 16 : 8); letters.forEach(b => put(b, 8)); put(0, Math.min(4, full - bits.length)); while (bits.length % 8) bits.push(0);
  const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let i = 0; data.length < full / 8; i++) data.push(i % 2 ? 17 : 236);
  // Check bytes, so it still reads with a coffee ring on it
  const [extra, ...groups] = SIZE[v]; let gen = [1]; for (let i = 0; i < extra; i++) { const next = [...gen, 0]; gen.forEach((g, k) => { next[k + 1] ^= mul(g, EXP[i]); }); gen = next; }
  const rest = d => { const r = [...d, ...Array(extra).fill(0)]; d.forEach((_, i) => { const c = r[i]; if (c) gen.forEach((g, k) => { r[i + k] ^= mul(g, c); }); }); return r.slice(d.length); };
  const blocks = []; let at = 0; for (const [n, len] of groups) for (let i = 0; i < n; i++) blocks.push(data.slice(at, at += len)); const checks = blocks.map(rest), out = [];
  for (let i = 0; i < Math.max(...blocks.map(b => b.length)); i++) for (const b of blocks) if (i < b.length) out.push(b[i]); for (let i = 0; i < extra; i++) for (const c of checks) out.push(c[i]);
  // The parts that are always the same
  const n = 17 + v * 4, m = Array.from({length: n}, () => Array(n).fill(0)), kept = Array.from({length: n}, () => Array(n).fill(false)), set = (r, c, x) => { if (r < 0 || c < 0 || r >= n || c >= n) return; m[r][c] = x ? 1 : 0; kept[r][c] = true; };
  for (const [r, c] of [[0, 0], [0, n - 7], [n - 7, 0]]) for (let i = -1; i < 8; i++) for (let j = -1; j < 8; j++) set(r + i, c + j, i >= 0 && i < 7 && j >= 0 && j < 7 && (i % 6 === 0 || j % 6 === 0 || (i > 1 && i < 5 && j > 1 && j < 5)));
  for (let i = 8; i < n - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  const S = SQUARES[v], last = S.at(-1); for (const r of S) for (const c of S) if (!((r === 6 && (c === 6 || c === last)) || (r === last && c === 6))) for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) set(r + i, c + j, Math.max(Math.abs(i), Math.abs(j)) !== 1);
  const label = (grid, mask) => { const f = check(mask, 10, 0x537, 5) ^ 0x5412, w = (r, c, x) => { grid[r][c] = x; kept[r][c] = true; }; for (let i = 0; i < 15; i++) { const x = f >> i & 1; w(i < 6 ? i : i < 8 ? i + 1 : n - 15 + i, 8, x); w(8, i < 8 ? n - 1 - i : i < 9 ? 7 : 14 - i, x); } w(n - 8, 8, 1); }; label(m, 0);
  if (v > 6) { const f = check(v, 12, 0x1f25, 6); for (let i = 0; i < 18; i++) { set(Math.floor(i / 3), i % 3 + n - 11, f >> i & 1); set(i % 3 + n - 11, Math.floor(i / 3), f >> i & 1); } }
  // The message goes in zigzags from the bottom right corner
  { let i = 0, r = n - 1, step = -1; for (let c = n - 1; c > 0; c -= 2) { if (c === 6) c--; while (r >= 0 && r < n) { for (const k of [c, c - 1]) if (!kept[r][k]) { m[r][k] = i < out.length * 8 ? out[i >> 3] >> (7 - (i & 7)) & 1 : 0; i++; } r += step; } r -= step; step = -step; } }
  // Eight ways to break up the pattern. The one that's easiest to read wins.
  const tried = MASK.map((f, k) => { const g = m.map((row, r) => row.map((x, c) => kept[r][c] ? x : x ^ (f(r, c) ? 1 : 0))); label(g, k); let score = 0, dark = 0; const lines = [...g, ...g.map((_, c) => g.map(row => row[c]))]; for (const l of lines) { let run = 1; for (let i = 1; i <= n; i++) if (i < n && l[i] === l[i - 1]) run++; else { if (run > 4) score += run - 2; run = 1; } const t = l.join(''); for (const p of ['10111010000', '00001011101']) for (let i = t.indexOf(p); i >= 0; i = t.indexOf(p, i + 1)) score += 40; } g.forEach((row, r) => row.forEach((x, c) => { dark += x; if (r && c && x === row[c - 1] && x === g[r - 1][c] && x === g[r - 1][c - 1]) score += 3; })); return [score + Math.floor(Math.abs(dark / n / n * 100 - 50) / 5) * 10, g]; });
  return tried.sort((a, b) => a[0] - b[0])[0][1];
};
export const drawing = text => { const g = qr(text), n = g.length + 8, ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path'); svg.setAttribute('viewBox', `0 0 ${n} ${n}`); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'QR code'); svg.setAttribute('shape-rendering', 'crispEdges'); path.setAttribute('fill', 'currentColor'); path.setAttribute('d', g.flatMap((row, r) => row.map((x, c) => x ? `M${c + 4} ${r + 4}h1v1h-1z` : '')).join('')); svg.append(path); return svg; };
