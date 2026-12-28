// A cattle brand: a few letters, and what they're doing. Brands read left to right, top to bottom, and from the outside in.
// How to read one: tscra.org/what-we-do/theft-and-law/brand-design
export const STYLES = [['rocking', 'Rocking', 'It sits on a rocker.'], ['lazy', 'Lazy', 'It’s lying down.'], ['flying', 'Flying', 'It has wings.'], ['crazy', 'Crazy', 'It’s upside down.'], ['bar', 'Bar', 'There’s a line on top.'], ['rafter', 'Rafter', 'It’s under a roof.'], ['circle', 'Circle', 'It’s in a circle.'], ['diamond', 'Diamond', 'It’s in a diamond.'], ['plain', 'Plain', 'Just the letters.']];
export const FONT = '400 100px Graduate', KEY = 'las-trancas-mark';
export const called = (t, s) => { const L = [...t].join(' '); return s === 'plain' ? L : `${STYLES.find(x => x[0] === s)[1]} ${L}`; };
export const tidy = t => t.toUpperCase().normalize('NFD').replace(/[^A-Z0-9]/g, '').slice(0, 3);
// Draws it in one color, centered on (x, y), as big as fits in w by h
export const draw = (c, t, s, x, y, w, h, color) => {
  c.save(); c.font = FONT; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; const L = [...t], lazy = s === 'lazy', wide = L.map(ch => lazy ? 70 : c.measureText(ch).width * .94), W = wide.reduce((a, b) => a + b, 0) + 9 * (L.length - 1), H = 35, tall = lazy ? Math.max(35, ...L.map(ch => c.measureText(ch).width / 2)) : H;
  // How far it reaches: [half its width, up, down]
  const a = W / 2 + 84, b = H / (1 - (W / 2 + 10) / a) + 14, r = Math.hypot(W / 2, H) + 21, box = {rocking: [W / 2 + 34, H + 4, H + 20], lazy: [W / 2, tall, tall], flying: [W / 2 + 52, H + 24, H], bar: [W / 2 + 4, H + 38, H], rafter: [W / 2 + 24, H + 52, H], circle: [r + 8, r + 8, r + 8], diamond: [a + 10, b + 10, b + 10]}[s] ?? [W / 2, H, H], k = Math.min(w / 2 / (box[0] + 4), h / (box[1] + box[2] + 8));
  c.translate(x, y + (box[1] - box[2]) / 2 * k); c.scale(k, k); c.fillStyle = c.strokeStyle = color; c.lineWidth = 4.5; c.lineJoin = 'round'; let at = -W / 2; L.forEach((ch, i) => { c.save(); c.translate(at + wide[i] / 2, 0); c.rotate(lazy ? -Math.PI / 2 : s === 'crazy' ? Math.PI : 0); c.fillText(ch, 0, H); c.strokeText(ch, 0, H); c.restore(); at += wide[i] + 9; });
  c.lineWidth = 15; c.lineJoin = 'miter'; c.beginPath(); const q = W / 2;
  if (s === 'rocking') { c.moveTo(-q - 30, 14); c.quadraticCurveTo(0, 82, q + 30, 14); }
  if (s === 'bar') { c.moveTo(-q, -H - 25); c.lineTo(q, -H - 25); }
  if (s === 'flying') { for (const d of [-1, 1]) { c.moveTo(d * (q - 6), -H + 7); c.bezierCurveTo(d * (q + 10), -H - 20, d * (q + 30), -H - 20, d * (q + 48), -H + 4); } }
  if (s === 'rafter') { c.moveTo(-q - 18, -H - 11); c.lineTo(0, -H - 42); c.lineTo(q + 18, -H - 11); }
  if (s === 'circle') c.arc(0, 0, r, 0, 7);
  if (s === 'diamond') { c.moveTo(-a, 0); c.lineTo(0, -b); c.lineTo(a, 0); c.lineTo(0, b); c.closePath(); }
  c.stroke(); c.restore();
};
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// The same shape in another color, and as blurry as you like
export const tint = (src, color, blur = 0, dy = 0) => { const c = sheet(src.width, src.height), x = c.getContext('2d'); if (blur) { x.shadowColor = color; x.shadowBlur = blur; x.shadowOffsetX = src.width * 2; x.shadowOffsetY = dy; x.drawImage(src, -src.width * 2, 0); } else { x.drawImage(src, 0, dy); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); } return c; };
// Everything a burn is made of: scorched edges, the lit rim below, and the char itself with the grain showing through. d is how big a pixel is.
export const burn = (M, wood, d) => {
  const char = tint(M, '#170a04'), x = char.getContext('2d'), inv = sheet(M.width, M.height), q = inv.getContext('2d'); q.fillRect(0, 0, inv.width, inv.height); q.globalCompositeOperation = 'destination-out'; q.drawImage(M, 0, 0); x.globalCompositeOperation = 'source-atop'; if (wood) { x.globalAlpha = .3; x.drawImage(wood, 0, 0, char.width, char.height); x.globalAlpha = 1; } x.shadowColor = '#000'; x.shadowBlur = 11 * d; x.shadowOffsetX = M.width * 2; x.shadowOffsetY = 5 * d; x.drawImage(inv, -M.width * 2, 0);
  return {char, rim: tint(M, '#ffe0a8', 0, Math.round(2.4 * d)), far: tint(M, '#5a2308', 46 * d), near: tint(M, '#301003', 15 * d)};
};
// embers, if there are any, get painted between the scorch and the char
export const lay = (c, B, k, w, h, embers) => { c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .8 * k; c.drawImage(B.far, 0, 0, w, h); c.globalAlpha = .95 * k; c.drawImage(B.near, 0, 0, w, h); c.globalAlpha = 1; embers?.(); c.globalCompositeOperation = 'source-over'; c.globalAlpha = .6 * k; c.drawImage(B.rim, 0, 0, w, h); c.globalAlpha = Math.min(1, k * 1.5); c.drawImage(B.char, 0, 0, w, h); c.restore(); };
export const font = () => document.fonts?.load ? document.fonts.load(FONT, 'LT').catch(() => {}) : Promise.resolve();
