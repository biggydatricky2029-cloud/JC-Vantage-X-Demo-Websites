// Taste From India: a night drive to the truck. The clock runs from 2:45 to closing time at 3:30.
import {make, money, rnd, status} from './kit.js';

const RUN = 45, G = 2300, HOP = 860;

export default (root, {menu, cart, options}) => {
  const small = root.clientWidth < 620, W = small ? 640 : 1160, H = small ? 520 : 460, ROAD = H - 92, RX = small ? 130 : 210;
  const cv = make('canvas', {width: W, height: H, role: 'img', 'aria-label': 'A rickshaw driving through downtown at night. Press Go, then tap or press space to hop.'}), g = cv.getContext('2d');
  const out = status(), go = make('button', {class: 'btn', type: 'button'}, 'Go'), i = menu.findIndex(m => m.name === 'Veggie samosas'), price = options(menu[i])[0][1];
  const buy = make('button', {class: 'btn', type: 'button', hidden: true}, `Add two samosas, ${money(price)}`);
  let state = 'idle', t = 0, dist = 0, y = 0, vy = 0, got = 0, bits = [], next = 700, last = 0, raf = 0, bump = 0, best = 0;
  const disc = (x, yy, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, yy, r, 0, 7); g.fill(); }, box = (x, yy, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, yy, w, h, r); g.fill(); };

  const samosa = (x, yy) => { g.save(); g.translate(x, yy + Math.sin(dist / 60 + x) * 4); g.shadowColor = '#ffc62e'; g.shadowBlur = 18; g.fillStyle = '#e0a04a'; g.strokeStyle = '#a9641c'; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(26, 4, 28, 18); g.quadraticCurveTo(0, 26, -28, 18); g.quadraticCurveTo(-26, 4, 0, -24); g.fill(); g.shadowBlur = 0; g.stroke(); g.beginPath(); g.moveTo(0, -18); g.quadraticCurveTo(4, 4, -6, 18); g.stroke(); g.restore(); };
  const cone = x => { g.fillStyle = '#ff6a1f'; g.beginPath(); g.moveTo(x, ROAD - 54); g.lineTo(x + 20, ROAD); g.lineTo(x - 20, ROAD); g.fill(); g.fillStyle = '#fff'; g.fillRect(x - 11, ROAD - 28, 22, 10); box(x - 27, ROAD - 6, 54, 9, 4, '#d94f0d'); };
  const hole = x => { g.fillStyle = '#05010a'; g.beginPath(); g.ellipse(x, ROAD + 9, 46, 10, 0, 0, 7); g.fill(); g.strokeStyle = '#4b2a6b'; g.lineWidth = 4; g.stroke(); };
  const wheel = (x, yy) => { disc(x, yy, 27, '#0b0212'); disc(x, yy, 16, '#cfd3dd'); g.save(); g.translate(x, yy); g.rotate(dist / 27); g.strokeStyle = '#e8246a'; g.lineWidth = 5; for (let k = 0; k < 3; k++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.stroke(); } g.restore(); };
  const tuk = () => {
    g.save(); g.translate(RX, ROAD - y + (bump ? Math.sin(bump * 40) * 5 : 0)); g.rotate(Math.max(-.16, Math.min(.12, -vy / 5200)));
    const beam = g.createLinearGradient(110, 0, 420, 0); beam.addColorStop(0, '#fff3b0b0'); beam.addColorStop(1, '#fff3b000'); g.fillStyle = beam; g.beginPath(); g.moveTo(112, -62); g.lineTo(430, -130); g.lineTo(430, 20); g.lineTo(112, -44); g.fill();
    g.fillStyle = '#e8246a'; g.beginPath(); g.moveTo(-96, -88); g.lineTo(58, -88); g.quadraticCurveTo(108, -78, 116, -48); g.lineTo(116, -26); g.lineTo(-104, -26); g.quadraticCurveTo(-108, -70, -96, -88); g.fill(); box(-104, -44, 218, 12, 4, '#ffc62e'); for (let k = 0; k < 9; k++) disc(-92 + k * 24, -38, 4, k % 2 ? '#12b8a6' : '#21093d');
    g.strokeStyle = '#12b8a6'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-88, -88); g.lineTo(-88, -160); g.moveTo(6, -88); g.lineTo(6, -160); g.moveTo(62, -88); g.lineTo(36, -158); g.stroke();
    g.fillStyle = '#ffc62e'; g.beginPath(); g.moveTo(-108, -156); g.quadraticCurveTo(-100, -196, -30, -196); g.quadraticCurveTo(44, -196, 54, -156); g.fill();
    for (let k = 0; k < 8; k++) { g.save(); g.translate(-98 + k * 20, -156); g.rotate(Math.sin(dist / 40 + k) * .16 - vy / 9000); box(-8, 0, 16, 15, 7, ['#e8246a', '#fff0d2', '#12b8a6'][k % 3]); g.restore(); }
    disc(-30, -118, 17, '#8a4f2c'); box(-52, -104, 44, 26, 12, '#12b8a6'); g.fillStyle = '#e8246a'; g.beginPath(); g.arc(-30, -124, 18, Math.PI, 0); g.fill(); disc(108, -56, 11, '#fff8d8'); wheel(-66, -18); wheel(78, -18); g.restore();
  };
  const town = () => {
    const sky = g.createLinearGradient(0, 0, 0, ROAD); sky.addColorStop(0, '#1a0733'); sky.addColorStop(1, '#6a1f7c'); g.fillStyle = sky; g.fillRect(0, 0, W, ROAD); disc(W - 130, 84, 40, '#fff0d2'); disc(W - 112, 74, 35, '#260a45');
    [[.18, 118, '#2b0f52', 230], [.42, 158, '#3d1669', 150]].forEach(([speed, step, color, tall], l) => { const o = dist * speed; for (let k = Math.floor(o / step) - 1; k * step - o < W; k++) { const x = k * step - o, h = tall * (.45 + rnd(k * 3 + l) * .6); g.fillStyle = color; g.fillRect(x, ROAD - h, step - 14, h); for (let q = 0; q < 8; q++) if (rnd(k * 11 + q + l * 5) > .55) { g.fillStyle = rnd(k + q) > .5 ? '#ffc62e' : '#ff8db8'; g.fillRect(x + 16 + (q % 3) * ((step - 50) / 3), ROAD - h + 18 + Math.floor(q / 3) * 36, 13, 17); } } });
    g.strokeStyle = '#0b0212'; g.lineWidth = 3; const o = dist * .7; for (let k = Math.floor(o / 260) - 1; k * 260 - o < W + 260; k++) { const x = k * 260 - o; g.beginPath(); g.moveTo(x, 40); g.quadraticCurveTo(x + 130, 104, x + 260, 40); g.stroke(); for (let q = 1; q < 8; q++) { const u = q / 8; disc(x + 260 * u, 40 + 4 * u * (1 - u) * 32 + 9, 6, ['#ffc62e', '#ff4d8d', '#12b8a6'][(q + k + 99) % 3]); } }
    g.fillStyle = '#12041f'; g.fillRect(0, ROAD, W, H - ROAD); g.fillStyle = '#4b2a6b'; g.fillRect(0, ROAD, W, 5); g.fillStyle = '#ffc62e'; for (let x = -(dist % 130); x < W; x += 130) g.fillRect(x, ROAD + 46, 74, 8);
  };
  const clockText = () => { const m = 165 + Math.min(RUN, Math.floor(t)); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} AM`; };
  const draw = () => {
    town(); bits.forEach(b => { const x = b.x - dist; if (b.kind === 'cone') cone(x); else if (b.kind === 'hole') hole(x); else if (!b.got) samosa(x, b.y); });
    if (t > RUN - 3) { const x = W * .74 + (RUN - t) * 380; box(x, ROAD - 170, 300, 150, 22, '#12b8a6'); box(x + 30, ROAD - 138, 170, 66, 8, '#ffe9a8'); for (let k = 0; k < 7; k++) box(x + 24 + k * 27, ROAD - 150, 27, 24, 8, k % 2 ? '#fff0d2' : '#e8246a'); disc(x + 60, ROAD - 14, 24, '#0b0212'); disc(x + 238, ROAD - 14, 24, '#0b0212'); }
    tuk(); g.font = '700 30px "Hind Siliguri",system-ui,sans-serif'; g.textBaseline = 'middle'; box(20, 18, 172, 50, 25, '#0b0212cc'); g.fillStyle = '#ffc62e'; g.textAlign = 'center'; g.fillText(clockText(), 106, 45); box(W - 152, 18, 132, 50, 25, '#0b0212cc'); g.fillStyle = '#fff0d2'; g.fillText(`× ${got}`, W - 72, 45); g.save(); g.translate(W - 122, 44); g.scale(.62, .62); g.fillStyle = '#e0a04a'; g.beginPath(); g.moveTo(0, -22); g.lineTo(27, 18); g.lineTo(-27, 18); g.fill(); g.restore();
  };
  const end = made => {
    state = 'over'; best = Math.max(best, got); go.textContent = 'Go again'; buy.hidden = false;
    out.textContent = `${made ? 'You made it before we close, with' : 'Ouch. You got'} ${got} ${got === 1 ? 'samosa' : 'samosas'}${best > got ? `. Your best is ${best}` : ''}.`;
  };
  const tick = now => {
    const dt = Math.min(.034, (now - last) / 1000); last = now; bump = Math.max(0, bump - dt);
    if (state === 'run') {
      t += dt; const speed = (small ? 330 : 430) + t * 6; dist += speed * dt; vy -= G * dt; y += vy * dt; if (y <= 0) { y = 0; vy = 0; }
      while (next < dist + W + 200 && t < RUN - 4) {
        const r = Math.random(), x = next; next += speed * (1.05 + Math.random() * .75);
        if (r < .4) { bits.push({kind: 'cone', x}, {kind: 'sam', x, y: ROAD - 210}); } else if (r < .7) { bits.push({kind: 'hole', x}); [-70, 0, 70].forEach((q, k) => bits.push({kind: 'sam', x: x + q, y: ROAD - 175 - (k === 1 ? 32 : 0)})); } else [0, 74, 148].forEach(q => bits.push({kind: 'sam', x: x + q, y: ROAD - 46}));
      }
      bits = bits.filter(b => b.x > dist - 80);
      for (const b of bits) { const x = b.x - dist - RX; if (b.kind === 'sam') { if (!b.got && Math.abs(x) < 118 && b.y > ROAD - y - 212 && b.y < ROAD - y + 20) { b.got = true; got++; } } else if (y < 24 && x > -70 && x < 84 && !(b.kind === 'hole' && y > 8)) { bump = .5; end(false); break; } }
      if (state === 'run' && t >= RUN) end(true);
    }
    draw(); raf = state === 'run' || bump ? requestAnimationFrame(tick) : 0;
  };
  const hop = () => { if (state === 'run' && y < 4) vy = HOP; };
  const start = () => { state = 'run'; t = dist = y = vy = got = 0; bits = []; next = 900; buy.hidden = true; go.textContent = 'Hop'; out.textContent = 'Closing time is 3:30. Tap the screen or press space to hop.'; last = performance.now(); raf ||= requestAnimationFrame(tick); };
  go.addEventListener('pointerdown', () => { if (state === 'run') hop(); });
  go.addEventListener('click', () => { if (state !== 'run') start(); });
  go.addEventListener('keydown', e => { if (state === 'run' && (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'Enter')) { e.preventDefault(); hop(); } });
  cv.addEventListener('pointerdown', () => { if (state === 'run') hop(); else if (state === 'idle') { start(); go.focus({preventScroll: true}); } });
  buy.onclick = () => { cart.add(`${i}-0`, {name: menu[i].name, option: '', price, src: menu[i].small}); buy.textContent = 'Added'; setTimeout(() => { buy.textContent = `Add two samosas, ${money(price)}`; }, 1100); };
  root.append(make('div', {class: 'stage'}, cv), make('div', {class: 'side'}, out, buy, go));
  out.textContent = 'It’s 2:45 AM. We close at 3:30.'; draw(); document.fonts.ready.then(() => { if (state === 'idle') draw(); });
};
