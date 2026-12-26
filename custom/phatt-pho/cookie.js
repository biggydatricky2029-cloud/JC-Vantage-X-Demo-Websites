// A giant cookie you can eat. Each tap takes a bite out of whatever edge is nearest to it.
const N = 720;
export function makeCookie(canvas, still) {
  const ctx = canvas.getContext('2d'), layer = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c.getContext('2d', {willReadFrequently: true}); }, top = layer(), under = layer(); let img = null, crumbs = [], bites = 0, spin = 0, vs = 0, jump = 0, vj = 0, enter = 1, whole = 1, roll = 0;
  const cx = N / 2, paint = () => { const k = Math.min((N - 60) / img.width, (N - 60) / img.height), w = img.width * k, h = img.height * k; for (const [c, dark] of [[top, 0], [under, 1]]) { c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, N, N); c.drawImage(img, cx - w / 2, cx - h / 2, w, h); if (dark) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(255,214,160,.34)'; c.fillRect(0, 0, N, N); c.fillStyle = 'rgba(70,28,8,.38)'; c.fillRect(0, 0, N, N); } } whole = area(); };
  const area = () => { const d = top.getImageData(0, 0, N, N).data; let n = 0; for (let i = 3; i < d.length; i += 4 * 41) if (d[i] > 128) n++; return n; };
  // Teeth: a ring of small scallops around a rounder hole
  const chomp = (c, x, y, r, a, give) => { c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.beginPath(); c.arc(x, y, r * .86 - give, 0, 7); for (let i = -4; i <= 4; i++) { const b = a + i * .36; c.moveTo(x, y); c.arc(x + Math.cos(b) * r * .8, y + Math.sin(b) * r * .8, r * .235 - give, 0, 7); } c.fill(); };
  return {
    get bites() { return bites; }, get left() { return whole ? area() / whole : 1; }, get gone() { return !img; },
    async show(src) { const i = new Image(); i.src = src; await i.decode().catch(() => {}); if (!i.width) return false; img = i; bites = 0; crumbs = []; enter = still ? 0 : 1; roll = 0; paint(); return true; },
    // x and y run from 0 to 1 across the canvas. Returns true if there was something to bite.
    bite(x, y) {
      if (!img || enter > .2) return false; const dx = x * N - cx, dy = y * N - cx, a = Math.hypot(dx, dy) < 8 ? Math.random() * 6.28 : Math.atan2(dy, dx), d = top.getImageData(0, 0, N, N).data, solid = r => { const px = Math.round(cx + Math.cos(a) * r), py = Math.round(cx + Math.sin(a) * r); return px >= 0 && py >= 0 && px < N && py < N && d[(py * N + px) * 4 + 3] > 128; }; let r = N * .52; while (r > -N * .4 && !solid(r)) r -= 4; if (r <= -N * .4) return false;
      const R = N * .15, bx = cx + Math.cos(a) * (r - R * .42), by = cx + Math.sin(a) * (r - R * .42), at = (Math.round(by) * N + Math.round(bx)) * 4, tone = [d[at], d[at + 1], d[at + 2]]; chomp(top, bx, by, R, a + Math.PI, 0); chomp(under, bx + Math.cos(a) * 3, by + Math.sin(a) * 3, R, a + Math.PI, 11); bites++; vs += (Math.random() - .5) * 1.6; vj = -5;
      for (let i = 0; i < 26; i++) { const b = a + (Math.random() - .5) * 2.6, s = 90 + Math.random() * 380, l = .72 + Math.random() * .5; crumbs.push({x: bx, y: by, vx: Math.cos(b) * s, vy: Math.sin(b) * s - 190, r: 2 + Math.random() ** 2 * 11, a: Math.random() * 6, w: (Math.random() - .5) * 14, c: `rgb(${tone.map(v => Math.min(255, v * l | 0)).join(',')})`, t: 0}); } return true;
    }, clear() { img = null; },
    draw(dt) {
      const s = canvas.width / N; enter = Math.max(0, enter - dt * 1.35); vs += -spin * 90 * dt - vs * 6 * dt; spin += vs * dt; vj += -jump * 190 * dt - vj * 9 * dt; jump += vj * dt * 10; const e = enter * enter; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (img) { ctx.setTransform(s, 0, 0, s, canvas.width / 2 + e * canvas.width * 1.1, canvas.height / 2 + jump * s); ctx.rotate(spin + e * 5.2); ctx.save(); ctx.shadowColor = 'rgba(90,10,60,.34)'; ctx.shadowBlur = 38 * s; ctx.shadowOffsetY = 22 * s; ctx.drawImage(under.canvas, -cx, -cx); ctx.restore(); ctx.drawImage(top.canvas, -cx, -cx); }
      ctx.setTransform(s, 0, 0, s, 0, 0); crumbs = crumbs.filter(c => (c.t += dt) < 1.5 && c.y < N + 30); for (const c of crumbs) { c.vy += 1500 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.a += c.w * dt; ctx.fillStyle = c.c; ctx.globalAlpha = Math.min(1, (1.5 - c.t) * 4); ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.a); ctx.beginPath(); ctx.ellipse(0, 0, c.r, c.r * .72, 0, 0, 7); ctx.fill(); ctx.restore(); } ctx.globalAlpha = 1; return crumbs.length || enter > 0 || Math.abs(vs) > .01 || Math.abs(vj) > .05;
    }
  };
}
