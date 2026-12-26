// Roll your own. Once it's rolled, it gets a name you'd have to say out loud, like everything else on the menu.
import {$, $$, calm, data, ready} from './kit.js';
import {build} from './build.js';
import {add} from './order.js';
import {draw} from './roll.js';

const dub = $('.dub'), more = $('#dubit'), save = $('#poster'); let pun = '', face = '', turn = Math.random() * 9 | 0;
const names = (c, naked) => naked ? data.puns.naked : [...(data.puns[c[0][0]?.[0]] ?? []), ...(c[3].some(x => x[1] === 'hot') ? data.puns.hot : [])]; let list = [];
const call = () => { pun = list[turn % list.length]; face = data.faces[turn * 5 % data.faces.length]; dub.textContent = pun; dub.style.fontFamily = `'${face}','Bowlby One'`; dub.hidden = more.hidden = save.hidden = false; if (!calm) dub.animate([{transform: 'rotate(-14deg) scale(2.2)', opacity: 0}, {transform: 'rotate(-3deg) scale(.94)', opacity: 1, offset: .6}, {transform: 'rotate(-3deg)', opacity: 1}], {duration: 520, easing: 'cubic-bezier(.3,.8,.4,1)'}); };
const mine = build(add, {rolled(c, naked) { list = names(c, naked); if (list.length) call(); }, undone() { pun = ''; dub.hidden = more.hidden = save.hidden = true; }, extra: () => pun ? `. Write “${pun}” on it` : ''});
more.addEventListener('click', () => { turn++; call(); });

/* ---- A poster of the wrap you just invented ---- */
save.addEventListener('click', async () => {
  const c = document.createElement('canvas'), g = c.getContext('2d'), W = c.width = 1080, H = c.height = 1350, INK = '#160d0a', font = px => `${face === 'Kanit' || face === 'Londrina Solid' ? '900 ' : ''}${px}px '${face}','Bowlby One'`; await Promise.all([document.fonts.load(font(90), pun), document.fonts.load("60px 'Bowlby One'"), document.fonts.load('800 40px Archivo')]).catch(() => {});
  const paper = (color, d, pts) => { g.fillStyle = color; g.beginPath(); pts.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x + (x < W / 2 ? d : -d), y + (y < H / 2 ? d : -d))); g.closePath(); g.fill(); }; g.fillStyle = '#e51b27'; g.fillRect(0, 0, W, H); const P = [[52, 76], [420, 58], [1022, 82], [1034, 640], [1018, 1290], [600, 1304], [60, 1284], [44, 700]]; paper(INK, 0, P); paper('#fff6e6', 13, P);
  // The name, as big as it fits, on one line or two
  g.textAlign = 'center'; g.textBaseline = 'middle'; const words = pun.split(' '), cuts = [[pun], ...words.slice(1).map((_, i) => [words.slice(0, i + 1).join(' '), words.slice(i + 1).join(' ')])]; let best = [0, [pun]]; for (const l of cuts) { g.font = font(100); const wide = Math.max(...l.map(x => g.measureText(x).width)), px = Math.min(800 / wide * 100, l.length > 1 ? 168 : 230); if (px > best[0] * 1.08) best = [px, l]; } const [px, lines] = best; g.save(); g.translate(W / 2, 290); g.rotate(-.045); g.font = font(px); g.lineJoin = 'round'; lines.forEach((l, i) => { const y = (i - (lines.length - 1) / 2) * px * .98; g.lineWidth = px * .2; g.strokeStyle = INK; g.strokeText(l, 0, y); g.fillStyle = '#ffd21f'; g.fillText(l, 0, y); }); g.restore();
  // The wrap itself, rolled up
  const f = mine.filling, naked = $('[name=naked]').checked, R = 262; g.save(); if (naked) { const s = 700 / f.w.length; g.translate(W / 2 - f.w.length * s / 2, 1010); g.scale(s, s); draw(g, f, {open: 1, bare: 1}); } else { const s = R / f.w.radius; g.translate(W / 2, 770 + f.w.look(f.w.length).r * s); g.scale(s, s); draw(g, f, {open: 0}); } g.restore();
  g.fillStyle = INK; g.font = '800 34px Archivo'; const text = `Spanish rice, lettuce, ${mine.words().join(', ')}`, rows = []; let row = ''; for (const w of text.split(' ')) { if (g.measureText(`${row} ${w}`).width > 860) { rows.push(row); row = w; } else row = row ? `${row} ${w}` : w; } rows.push(row); rows.slice(0, 3).forEach((l, i) => g.fillText(l, W / 2, 1090 + i * 42));
  // Their logo, straight from the header
  g.save(); g.translate(90, 1160); g.scale(.82, .82); $$('.mini path').forEach(p => { g.fillStyle = p.getAttribute('fill') ?? INK; g.fill(new Path2D(p.getAttribute('d'))); }); g.restore(); g.textAlign = 'left'; g.font = "32px 'Bowlby One'"; g.fillText('Rolled at the Big Wrap', 226, 1222); g.font = '700 27px Archivo'; g.fillText('520 East Durant, down the stairs', 226, 1258);
  c.toBlob(b => { const a = Object.assign(document.createElement('a'), {href: URL.createObjectURL(b), download: 'my-wrap.png'}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, 'image/png');
});
window.bigWrap = {roll: mine}; ready();
