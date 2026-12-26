// Soup mail: whatever you type floats in the pho as fat rice noodles. Send it, and it opens in someone else's bowl.
import ABC from './alphabet.js';
import {learn, trace, wide} from './letters.js';
import {bowl, picture} from './soup.js';
import {$, $$, make, ready, still} from './kit.js';
learn(ABC);

const el = $('.post'), canvas = $('canvas', el), field = $('[name=say]'), told = $('.told'), head = $('h1'), GAP = .3, MOST = 18, START = 'send noodles';
// The soup can spell, but it has manners. These are the words it won't, turned around so they aren't sitting here in plain sight.
const RUDE = ['shpx', 'fuvg', 'phag', 'avtt', 'ovgpu', 'chffl', 'fyhg', 'juber', 'cbea', 'xvxr', 'anmv', 'qvpx', 'snttb', 'ergneq'].map(w => w.replace(/[a-z]/g, c => String.fromCharCode((c.charCodeAt(0) - 84) % 26 + 97)));
const tidy = t => { const s = t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9!?& ]+/g, '').replace(/ +/g, ' ').trimStart(); let n = 0, out = ''; for (const c of s) { if (c !== ' ' && ++n > MOST) break; out += c; } return out; }, rude = t => RUDE.some(w => t.replace(/[^a-z]/g, '').includes(w));
let words = START;

/* ---- As big as it fits: every way to break the lines, and the largest letters that stay in the bowl ---- */
const span = l => l.reduce((n, w, i) => n + [...w].reduce((a, c) => a + wide(c), 0) + (i ? GAP : 0), 0);
const lay = (W, H) => {
  const l = words.trim().split(' ').filter(Boolean); if (!l.length) return []; const ways = [[l]]; for (let i = 1; i < l.length; i++) { ways.push([l.slice(0, i), l.slice(i)]); for (let j = i + 1; j < l.length; j++) ways.push([l.slice(0, i), l.slice(i, j), l.slice(j)]); }
  const room = y => 2 * W * .455 * Math.sqrt(Math.max(0, 1 - (y / (H * .47)) ** 2)); let best = [0, ways[0]]; for (const way of ways) { const n = way.length; let lo = 8, hi = H; for (let k = 0; k < 16; k++) { const em = (lo + hi) / 2, ok = em * .98 * n < H * .92 && way.every((line, i) => { const y = (i - (n - 1) / 2) * em * .9; return span(line) * em < room(Math.abs(y) + em * .33); }); if (ok) lo = em; else hi = em; } if (lo > best[0]) best = [lo, way]; }
  const [em, way] = best, n = way.length; return way.flatMap((line, i) => { let x = W / 2 - span(line) * em / 2; const y = H / 2 + (i - (n - 1) / 2) * em * .9 - em * .02; return line.map(w => { const wd = [...w].reduce((a, c) => a + wide(c), 0) * em, at = [w, wd, x + wd / 2, y]; x += wd + GAP * em; return at; }); });
};
const h = bowl(el, {seed: 5, room: MOST, list: [['onion', 7], ['scallion', 24], ['basil', 3], ['chili', 5], ['lime', 1]]}, lay), plain = h ? null : make('p', {class: 'spelled', 'aria-hidden': 'true'}); if (!h) { picture(el); el.append(plain); }
const plump = () => h.b.letters.forEach((l, i) => { if (l.want < 1) setTimeout(() => { l.want = 1; }, 30 + i * 55); }), show = () => { $('#spells').textContent = words.trim() ? `The soup says: ${words.trim()}` : 'Just soup.'; if (plain) { plain.textContent = words; return; } h.b.write(lay(canvas.clientWidth, canvas.clientHeight), still ? 1 : 0); if (!still) plump(); h.wake(); };
const type = t => { const clean = tidy(t); if (rude(clean)) { told.textContent = 'Not at the table. Try another one.'; return false; } if (clean === words) return true; words = clean; told.textContent = ''; show(); return true; };

/* ---- Writing it ---- */
field.addEventListener('input', () => { const c = tidy(field.value), left = MOST - c.replace(/ /g, '').length; if (c !== field.value) field.value = c; type(c); if (left <= 0) told.textContent = 'That’s all the noodles that fit.'; }); $('#write').addEventListener('submit', e => { e.preventDefault(); field.blur(); });
$$('[data-say]').forEach(b => b.addEventListener('click', () => { field.value = b.dataset.say; type(b.dataset.say); }));
// Slurped one letter at a time, and then somebody orders another
$('#slurp').addEventListener('click', e => { if (!words.trim()) return; const b = e.currentTarget; if (!h) { told.textContent = 'Delicious.'; return; } b.disabled = true; const l = h.b.letters, W = canvas.clientWidth, H = canvas.clientHeight; l.forEach((x, i) => setTimeout(() => { x.want = .02; h.b.ripple((x.hx + x.dx) / W, (x.hy + x.dy) / H, .9); }, i * 130)); setTimeout(() => { told.textContent = ['Delicious.', 'You had something to say, and now it’s gone.', 'Tasted like good news.', 'Worth every word.'][Math.random() * 4 | 0]; }, l.length * 130 + 300); setTimeout(() => { l.forEach((x, i) => setTimeout(() => { x.want = 1; }, i * 60)); b.disabled = false; }, l.length * 130 + 1500); });

/* ---- Sending it: the words travel in the link ---- */
const link = () => `${location.origin}${location.pathname}?say=${encodeURIComponent(words.trim())}`;
$('#send').addEventListener('click', async () => { if (!words.trim()) { told.textContent = 'Say something first. It’s hungry.'; field.focus(); return; } const text = 'You’ve got soup mail.'; try { if (navigator.share) { await navigator.share({text, url: link()}); told.textContent = 'Sent, while it’s hot.'; return; } } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(link()); told.textContent = 'Link copied. Send it while it’s hot.'; } catch { told.textContent = link(); } });
// The bowl on screen is a different shape from the one in the picture, so the soup is laid out again for the photo and then put back
const shoot = (w, ht) => { const W = canvas.clientWidth, H = canvas.clientHeight, q = canvas.width / W, t = performance.now() / 1000, o = make('canvas'); h.b.resize(w, ht, 1.5); h.b.write(lay(w, ht), 1); h.b.letters.forEach(l => { l.fat = l.want = 1; }); h.b.draw(t, 0); o.width = canvas.width; o.height = canvas.height; o.getContext('2d').drawImage(canvas, 0, 0); h.b.resize(W, H, q); h.b.write(lay(W, H), 1); h.b.draw(t, 0); h.wake(); return o; };
$('#snap').addEventListener('click', () => {
  const c = document.createElement('canvas'), g = c.getContext('2d'), W = c.width = 1200, H = c.height = 1200, bw = 1060, bh = 760, cy = 500; g.fillStyle = '#fff3d2'; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.rect(0, 0, W, H); g.rect(34, 34, W - 68, H - 68); g.clip('evenodd'); for (let i = -H; i < W + H; i += 120) { for (const [o, k] of [[0, '#ff5fa8'], [60, '#2a1038']]) { g.fillStyle = k; g.beginPath(); g.moveTo(i + o, 0); g.lineTo(i + o + 32, 0); g.lineTo(i + o + 32 - H, H); g.lineTo(i + o - H, H); g.fill(); } } g.restore();
  const oval = (a, b) => { g.beginPath(); g.ellipse(W / 2, cy, a, b, 0, 0, 7); }; g.save(); g.shadowColor = '#2a103866'; g.shadowBlur = 60; g.shadowOffsetY = 36; oval(bw / 2, bh / 2); g.fillStyle = '#fff'; g.fill(); g.restore(); const rim = g.createLinearGradient(0, cy - bh / 2, 0, cy + bh / 2); rim.addColorStop(0, '#fff'); rim.addColorStop(.5, '#eef0f6'); rim.addColorStop(1, '#fff'); oval(bw / 2, bh / 2); g.fillStyle = rim; g.fill(); const iw = bw - 72, ih = bh - 72; g.save(); oval(iw / 2, ih / 2); g.clip(); if (h) g.drawImage(shoot(iw, ih), (W - iw) / 2, cy - ih / 2, iw, ih); else { g.fillStyle = '#b0682a'; g.fillRect(0, 0, W, H); } g.restore(); oval(iw / 2, ih / 2); g.lineWidth = 5; g.strokeStyle = '#d5d9e6'; g.stroke();
  if (!h) lay(iw, ih).forEach(([w, wd, x, y]) => { const em = wd / [...w].reduce((a, k) => a + wide(k), 0); let q = x - wd / 2; for (const k of w) { trace(g, k, 1, q + (W - iw) / 2, y + em * .27 + cy - ih / 2, em); g.fillStyle = '#fff3d2'; g.fill(); q += wide(k) * em; } });
  const sign = 'phatt pho', em = 104, wd = span(sign.split(' ')) * em; let x = W / 2 - wd / 2; for (const k of sign) { if (k === ' ') { x += GAP * em; continue; } trace(g, k, 1, x, 1062, em); g.fillStyle = '#ff5fa8'; g.fill(); x += wide(k) * em; } g.fillStyle = '#2a1038'; g.font = "600 34px 'Be Vietnam Pro', sans-serif"; g.textAlign = 'center'; g.fillText('Soup mail from Aspen, Colorado', W / 2, 1122);
  c.toBlob(b => { const a = make('a', {href: URL.createObjectURL(b), download: 'soup-mail.png'}); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); told.textContent = 'Saved.'; }, 'image/png');
});

/* ---- Somebody sent you some ---- */
const got = tidy(new URLSearchParams(location.search).get('say') ?? ''); if (got.trim() && !rude(got)) { words = got; field.value = ''; head.textContent = 'you’ve got soup mail'; document.body.classList.add('got'); $('#reply').hidden = false; $('#reply').addEventListener('click', () => { document.body.classList.remove('got'); $('#reply').hidden = true; head.textContent = 'soup mail'; history.replaceState(null, '', location.pathname); field.focus(); }); show(); } else { field.value = ''; field.placeholder = START; show(); }
window.mail = {get words() { return words; }, get letters() { return h ? h.b.letters.map(l => l.ch).join('') : words.replace(/ /g, ''); }, get fat() { return h ? h.b.letters.map(l => +l.fat.toFixed(2)) : []; }, get spots() { return h ? h.b.letters.map(l => [l.hx, l.hy, l.em]) : []; }}; ready();
