// The handshake: take his hand, and move it up and down
import {$, calm, clamp, ready} from '../kit/kit.js';
const grip = $('#grip'), yours = $('#yours'), his = $('#his'), says = $('#shakes'), box = $('#shake'), COUNT = ['One.', 'Two.', 'Mucho gusto.', 'He’s got a good grip.', 'OK, you can let go now.', 'You can let go now, really.'];
let apart = 1, y = 0, want = 1, down = null, from = 0, turn = 0, dir = 0, n = 0, on = false, last = 0, auto = 0;
const draw = () => { const g = apart * 24, lift = apart * 4; yours.setAttribute('transform', `translate(${(-g).toFixed(2)} ${(y + lift).toFixed(2)}) rotate(${(y * .35).toFixed(2)} -30 70)`); his.setAttribute('transform', `translate(${g.toFixed(2)} ${(y - lift).toFixed(2)}) rotate(${(-y * .35).toFixed(2)} 150 70)`); box.toggleAttribute('data-held', apart < .12); };
const count = () => { n++; says.textContent = COUNT[Math.min(n, COUNT.length) - 1]; box.classList.remove('hit'); void box.offsetWidth; box.classList.add('hit'); if (n === 3) box.dataset.met = ''; };
// A shake is one trip down and back up
const move = to => { to = clamp(to, -13, 13); const d = Math.sign(to - y); if (d && d !== dir) { if (Math.abs(y - turn) > 5) { if (dir > 0) count(); turn = y; } dir = d; } y = to; };
const step = t => { const dt = Math.min(.04, Math.max(.001, (t - last) / 1000)); last = t; apart += (want - apart) * (1 - Math.exp(-dt * 16)); if (auto > 0) { auto -= dt; move(Math.sin((1.5 - auto) * Math.PI * 4) * 10); if (auto <= 0) { y = 0; want = 1; } } else if (!down) { y *= Math.exp(-dt * 12); if (Math.abs(y) < .05) y = 0; } draw(); on = !!down || auto > 0 || Math.abs(apart - want) > .002 || Math.abs(y) > .05; if (on) requestAnimationFrame(step); }, wake = () => { if (on) return; on = true; last = performance.now(); requestAnimationFrame(step); };
const scale = () => 132 / grip.clientWidth;
grip.addEventListener('pointerdown', e => { if (auto > 0) return; down = e.pointerId; from = e.clientY; turn = y; dir = 0; want = 0; grip.setPointerCapture?.(e.pointerId); if (!n) says.textContent = 'Up and down.'; wake(); });
grip.addEventListener('pointermove', e => { if (down === e.pointerId) { move((e.clientY - from) * scale()); wake(); } });
const up = e => { if (down !== e.pointerId) return; down = null; want = 1; if (n && n < 3) says.textContent = 'One more time.'; wake(); }; grip.addEventListener('pointerup', up); grip.addEventListener('pointercancel', up);
grip.addEventListener('touchstart', e => e.preventDefault(), {passive: false}); grip.addEventListener('dragstart', e => e.preventDefault());
// From the keyboard, he does the shaking
grip.addEventListener('click', e => { if (e.detail || down || auto > 0) return; want = 0; if (calm) { apart = 0; n = 2; count(); draw(); return; } n = 0; turn = 0; dir = 0; auto = 1.5; wake(); }); draw(); ready();
