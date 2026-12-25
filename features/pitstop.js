// Leal's: a tire change against the clock. Five lug nuts off, a fresh wheel, five back on.
import {make, status, $} from './kit.js';

// Real nuts are tightened in a star, so the next one lights up across the wheel.
const STAR = [0, 2, 4, 1, 3];

export default root => {
  const rig = make('div', {class: 'rigw'}, $('.hero .tire').cloneNode(true)), time = make('div', {class: 'count', role: 'timer'}, '0.0'), out = status(), go = make('button', {class: 'btn', type: 'button'}, 'Start the clock');
  let stage = 'idle', done = 0, from = 0, raf = 0, best = 0;
  // The copied drawing needs its own ids
  rig.querySelectorAll('[id]').forEach(el => { const old = el.id; el.id = 'pit-' + old; rig.querySelectorAll(`[href="#${old}"]`).forEach(x => x.setAttribute('href', '#pit-' + old)); rig.querySelectorAll(`[fill="url(#${old})"]`).forEach(x => x.setAttribute('fill', `url(#pit-${old})`)); });
  const nuts = Array.from({length: 5}, (_, i) => { const a = i * Math.PI * .4 - Math.PI / 2 + Math.PI / 5, b = make('button', {class: 'nut', type: 'button', 'aria-label': `Lug nut ${i + 1}`, disabled: true, style: `left:${50 + Math.cos(a) * 21}%;top:${50 + Math.sin(a) * 21}%`}); rig.append(b); return b; });
  const secs = () => (performance.now() - from) / 1000, tick = () => { time.textContent = secs().toFixed(1); raf = requestAnimationFrame(tick); };
  const next = () => nuts.forEach((b, i) => { if (stage === 'on') b.style.boxShadow = i === STAR[done] ? 'none' : ''; b.style.opacity = stage === 'on' && !b.classList.contains('on') && i !== STAR[done] ? .38 : ''; });
  const swap = () => {
    stage = 'swap'; out.textContent = 'Off it comes.'; rig.classList.add('gone');
    setTimeout(() => { nuts.forEach(b => { b.className = 'nut'; }); rig.classList.remove('gone'); rig.classList.add('wait'); void rig.offsetWidth; rig.classList.remove('wait'); }, 720);
    setTimeout(() => { stage = 'on'; done = 0; out.textContent = 'Now tighten them in a star.'; nuts.forEach(b => { b.disabled = false; }); next(); }, 1420);
  };
  const tap = i => {
    const b = nuts[i];
    if (stage === 'off' && !b.classList.contains('off')) { b.classList.add('off'); if (++done === 5) swap(); }
    else if (stage === 'on') {
      if (i !== STAR[done]) { out.textContent = 'Not that one. Go across.'; return; }
      b.classList.add('on'); done++; next();
      if (done === 5) { cancelAnimationFrame(raf); const s = secs(); time.textContent = s.toFixed(1); stage = 'idle'; const record = !best || s < best; best = record ? s : best; nuts.forEach(x => { x.disabled = true; x.style.opacity = ''; }); go.hidden = false; go.textContent = 'Go again'; out.textContent = `${s < 6 ? 'You’re hired.' : s < 10 ? 'That’s quick.' : 'All five are on, and that’s what counts.'} ${record ? 'That’s your best time.' : `Your best is ${best.toFixed(1)} seconds.`}`; }
    }
  };
  nuts.forEach((b, i) => { b.addEventListener('pointerdown', e => { e.preventDefault(); tap(i); }); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(i); } }); });
  go.onclick = () => { stage = 'off'; done = 0; nuts.forEach(b => { b.className = 'nut'; b.disabled = false; b.style.opacity = ''; }); go.hidden = true; out.textContent = 'Take off all five.'; from = performance.now(); cancelAnimationFrame(raf); tick(); nuts[0].focus({preventScroll: true}); };
  root.append(make('div', {class: 'stage'}, rig), make('div', {class: 'side'}, time, make('p', {}, 'seconds'), out, go)); out.textContent = 'The jack’s up. Ready?';
};
