// Sharp Brothers: a pin tumbler lock, cut away. File each notch until its pin meets the line, then turn the key.
import {make, status, messageButton, still} from './kit.js';

const X = i => 214 + i * 92, LINE = 212, BLADE = 246, STEP = 11, N = 5;
const JOBS = [['a front door', 'Front door'], ['a motorcycle', 'Motorcycle'], ['a boat', 'Boat'], ['an airplane', 'Airplane'], ['a filing cabinet', 'Office cabinet']];
let ac = null;
const noise = (len, f, q, vol, shape = 3) => { if (!ac) return; const n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** shape; const k = ac.createBiquadFilter(), g = ac.createGain(); k.type = 'bandpass'; k.frequency.value = f; k.Q.value = q; g.gain.value = vol; n.buffer = b; n.connect(k).connect(g).connect(ac.destination); n.start(); };

export default root => {
  let code = [], cut = [], job = 0, open = false, done = 0; const out = status(), head = make('h3'), files = make('div', {class: 'files', role: 'group', 'aria-label': 'File a notch'}), box = make('div', {class: 'stage', style: 'display:block'});
  box.innerHTML = `<svg class="lockv" viewBox="-120 -170 850 600" role="img" aria-label="A lock cut in half, with five pins resting on a key"><path class="shk" d="M236 80V-4a138 138 0 0 1 276 0V80" fill="none" stroke="#dfe4e5" stroke-width="46"/><rect x="120" y="34" width="540" height="372" rx="34" fill="#c98f22"/><rect x="120" y="34" width="540" height="14" rx="7" fill="#f4cf74"/><rect x="104" y="${LINE}" width="572" height="164" rx="18" fill="#f2c758"/>
  <g class="keyg"><path class="bow" d="M-10 224c-60 0-100 34-100 78s40 78 100 78c36 0 62-14 78-36V260c-16-22-42-36-78-36zm-34 52a26 26 0 1 1 0 52 26 26 0 0 1 0-52z" fill="#e6eaeb" fill-rule="evenodd"/><path class="blade" fill="#e6eaeb"/><path d="M60 330H640" stroke="#aab3b6" stroke-width="7"/></g>
  ${Array.from({length: N}, (_, i) => `<g data-i="${i}"><rect x="${X(i) - 44}" y="50" width="88" height="330" fill="#0000"/><rect x="${X(i) - 19}" y="62" width="38" height="${LINE - 62}" fill="#3b1a0d"/><path class="spr" fill="none" stroke="#dfe4e5" stroke-width="5" stroke-linejoin="round"/><rect class="drv" x="${X(i) - 16}" width="32" height="46" rx="4" fill="#dfe4e5"/><path class="pinp"/></g>`).join('')}<path d="M104 ${LINE}H676" stroke="#fff" stroke-width="4" stroke-dasharray="14 9"/><g class="bits"></g></svg>`;
  const $ = q => box.querySelector(q), pin = i => box.querySelector(`g[data-i="${i}"]`), state = i => cut[i] === code[i] ? 'ok' : cut[i] > code[i] ? 'bad' : '';
  const draw = () => {
    let d = `M60 356V${BLADE}`; cut.forEach((c, i) => { const h = c * STEP, w = Math.min(44, 11 + h * .4); d += `H${X(i) - w}L${X(i) - 9} ${BLADE + h}H${X(i) + 9}L${X(i) + w} ${BLADE}`; }); $('.blade').setAttribute('d', d + `H640L676 302 640 356z`);
    cut.forEach((c, i) => {
      const g = pin(i), len = BLADE + code[i] * STEP - LINE, y = BLADE + c * STEP - len, s = state(i), p = g.querySelector('.pinp'); p.setAttribute('d', `M${X(i) - 15} 0h30v${len - 12}l-10 12h-10l-10-12z`); p.setAttribute('fill', s === 'ok' ? '#1f7f78' : '#c63d14'); p.style.transform = `translateY(${y}px)`; g.querySelector('.drv').style.transform = `translateY(${y - 47}px)`;
      const top = 64, bot = y - 47, k = 7; g.querySelector('.spr').setAttribute('d', `M${X(i)} ${top}${Array.from({length: k}, (_, j) => `L${X(i) + (j % 2 ? -12 : 12)} ${top + (bot - top) * (j + .5) / k}`).join('')}L${X(i)} ${bot}`);
      const b = files.children[i]; b.className = s; b.disabled = open || s === 'ok' || s === 'bad'; b.setAttribute('aria-label', `File notch ${i + 1}${s === 'ok' ? ', done' : ''}`);
    });
    const good = cut.every((c, i) => state(i) === 'ok'), bad = cut.some((c, i) => state(i) === 'bad'); turn.disabled = open || bad; root.classList.toggle('turned', open); turn.hidden = open; next.hidden = !open;
    return {good, bad};
  };
  const file = i => {
    if (open || state(i)) return; ac ??= new AudioContext(); cut[i]++; noise(.16, 3200, .8, .35, 1); if (!still) for (let k = 0; k < 7; k++) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', X(i) + Math.random() * 30 - 15); c.setAttribute('cy', BLADE + cut[i] * STEP); c.setAttribute('r', 3 + Math.random() * 3); c.setAttribute('fill', '#fff3cf'); c.setAttribute('class', 'dust'); c.style.setProperty('--x', `${Math.random() * 80 - 40}px`); $('.bits').append(c); setTimeout(() => c.remove(), 800); }
    const {good} = draw(); if (state(i) === 'ok') setTimeout(() => noise(.05, 1500, 3, .9), 120); out.textContent = good ? 'All five. Go on, turn it.' : state(i) === 'ok' ? `Notch ${i + 1} is right on the line.` : 'Keep going. Watch the line.';
  };
  const cutKey = fresh => { if (fresh) code = Array.from({length: N}, () => 1 + Math.floor(Math.random() * 7)); cut = Array(N).fill(0); open = false; head.textContent = `Job ${job + 1}: a key for ${JOBS[job % JOBS.length][0]}`; draw(); };
  const turn = make('button', {class: 'btn', type: 'button', onclick() { ac ??= new AudioContext(); const {good} = draw(); if (good) { open = true; done++; noise(.12, 420, 2, 1.5); setTimeout(() => noise(.09, 900, 2, 1.3), 380); draw(); out.textContent = done > 2 ? `That’s ${done} locks. You can come work for us.` : 'Clunk. It’s open.'; } else { noise(.06, 700, 3, .9); const k = cut.findIndex((c, i) => state(i) !== 'ok'); out.textContent = `Won’t budge. Pin ${k + 1} is still above the line.`; } }}, 'Turn the key');
  const next = make('button', {class: 'btn', type: 'button', hidden: true, onclick() { job++; cutKey(true); out.textContent = 'Fresh blank. Start filing.'; }}, 'Next job');
  files.append(...Array.from({length: N}, (_, i) => make('button', {type: 'button', onclick: () => file(i)}, String(i + 1)))); box.addEventListener('click', e => { const g = e.target.closest('g[data-i]'); if (g) file(+g.dataset.i); });
  root.append(box, make('div', {class: 'bench2'}, head, files, out, make('div', {class: 'btns'}, turn, next, messageButton('Ask about a key', () => `I need a key for ${JOBS[job % JOBS.length][0]}. Can you make one, and what should I bring?`), make('button', {class: 'link', type: 'button', onclick() { cutKey(false); out.textContent = 'New blank, same lock.'; }}, 'New blank')))); cutKey(true); out.textContent = 'Click a notch to file it down.';
};
