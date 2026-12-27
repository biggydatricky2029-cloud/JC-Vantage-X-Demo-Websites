// Your name, sewn in whichever thread you like, and a picture of it to keep
import {$, $$, calm, phone, clamp, ready} from '../kit/kit.js';
import {sew, LETTER, PALE, SILVER, ROSE, RED, TEAL, LIME} from './thread.js';
import {garland} from './shapes.js';
const canvas = $('#cloth'), f = $('#sewing'), who = $('#who'), told = $('.told'), needle = $('.needle'), THREAD = {gold: LETTER, silver: SILVER, rose: ROSE, red: RED, teal: TEAL, lime: LIME}, FONT = '"Grenze Gotisch"'; let line = null, wait = 0;
const text = () => who.value.trim() || 'Tu nombre', pick = n => $(`[name=${n}]:checked`).value;
await Promise.race([document.fonts.load(`800 100px ${FONT}`, 'Lupita'), new Promise(r => setTimeout(r, 2500))]);
const S = sew(canvas, (T, w, h) => {
  const g = document.createElement('canvas').getContext('2d'), fit = (t, most, tall) => { g.font = `800 100px ${FONT}`; return Math.min(tall, most / g.measureText(t).width * 100); }, t = text(), px = fit(t, w * .84, h * .46), top = pick('line'), y = h * (top ? .60 : .55), font = n => `800 ${n}px ${FONT}`;
  garland(T, 100, 60, 940, .86); T.place(w * .78 / 1000, w * .11, h * .80 - 100 * w * .78 / 1000);
  T.piece(); g.font = font(px); line = {x0: w / 2 - g.measureText(t).width / 2, x1: w / 2 + g.measureText(t).width / 2, y, px}; T.letters(t, font(px), w / 2, y, -58, THREAD[pick('thread')], {align: 'center', gap: px < 100 ? 1.7 : 2, w: px < 100 ? 1.2 : 1.45});
  if (top) { T.piece(); const q = fit(top, w * .6, h * .115); T.letters(top, font(q), w / 2, h * .19, -58, PALE, {align: 'center', gap: 1.5, w: 1}); }
}, {time: 1700});
const again = ms => { told.textContent = ''; S?.redo(ms); ride(ms); };
// The needle goes where the stitches are
const ride = ms => { if (calm || !line) return; const t0 = performance.now(), go = t => { const k = clamp((t - t0) / ms), q = k * k * (3 - 2 * k); needle.hidden = k >= 1; needle.style.transform = `translate(${line.x0 + (line.x1 - line.x0) * q}px,${line.y - line.px * (.34 + .30 * Math.sin(t * .022))}px) rotate(${24 + 8 * Math.sin(t * .022)}deg)`; if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); };
f.addEventListener('input', e => { clearTimeout(wait); wait = setTimeout(() => again(e.target === who ? 1100 : 900), e.target === who ? 260 : 0); });
f.addEventListener('submit', async e => {
  e.preventDefault(); if (!S) return; const sewn = S.copy(1800), c = document.createElement('canvas'), w = c.width = sewn.width, h = c.height = sewn.height, g = c.getContext('2d'), felt = new Image(); felt.src = '/photos/el-borrego-de-oro/felt.webp'; try { await felt.decode(); } catch { /* it still looks fine without */ }
  g.fillStyle = '#332e39'; g.fillRect(0, 0, w, h); if (felt.naturalWidth) { g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(felt, 'repeat'); g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; } const l = g.createRadialGradient(w * .4, h * .3, 0, w * .4, h * .3, w * .7); l.addColorStop(0, '#6d6476aa'); l.addColorStop(1, '#6d647600'); g.fillStyle = l; g.fillRect(0, 0, w, h); g.drawImage(sewn, 0, 0); g.font = '500 28px "Alegreya Sans",sans-serif'; g.fillStyle = '#fff3dab0'; g.textAlign = 'center'; g.fillText('El Borrego de Oro, 3900 S Congress, Austin', w / 2, h - 32);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .92)), name = `${text().toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-') || 'nombre'}-in-gold.jpg`; const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); told.textContent = 'Saved. Go on, send it.'; told.dataset.size = blob.size;
});
if (!S) { canvas.remove(); f.querySelector('[type=submit]').disabled = true; told.textContent = 'Your browser can’t do gold thread, sorry.'; } else setTimeout(() => ride(1500), 60); ready();
