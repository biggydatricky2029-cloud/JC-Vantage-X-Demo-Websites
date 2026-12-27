// Find us: sheep to count until the doors open, today's hours, and a note that's checked here and sent nowhere
import {$, $$, D, austin, openNow, hour, make, calm, mapButton, form, filled, reachable, ready} from '../kit/kit.js';
const flock = $('.flock'), field = $('.field'), n = $('#n'), till = $('.till'); let count = 0;
// How long until the next opening, in minutes
const left = () => { const {day, min} = austin(); let best = 1e9; for (const [d, a] of D.times) { let m = ((d - day + 7) % 7) * 1440 + a - min; if (m <= 0) m += 10080; best = Math.min(best, m); } return best; };
const tell = () => { const {on, text} = openNow(D.times), m = left(), h = Math.floor(m / 60), q = m % 60, t = [h && `${h} ${h === 1 ? 'hour' : 'hours'}`, q && `${q} ${q === 1 ? 'minute' : 'minutes'}`].filter(Boolean).join(' and '); till.textContent = on ? `${text.replace('Open now', 'We’re open right now')}. Save these for tonight.` : `${t} to go.`; }; tell(); setInterval(tell, 30000);
const jump = () => { const l = make('img', {src: '/photos/el-borrego-de-oro/lamb.webp', alt: '', width: 180, height: 141}); flock.append(l); const W = field.clientWidth, w = l.offsetWidth || 150, mid = W / 2 - w / 2, up = Math.min(150, field.clientHeight * .52); if (calm) { count++; n.textContent = count; l.style.transform = `translateX(${mid + w * 1.1}px)`; [...flock.children].slice(0, -1).forEach(x => x.remove()); return; }
  const at = (x, y, r) => `translate(${x}px,${-y}px) rotate(${r}deg)`, run = (a, b, k) => Array.from({length: k}, (_, i) => [at(a + (b - a) * (i + .5) / k, 13, i % 2 ? 2 : -2), at(a + (b - a) * (i + 1) / k, 0, 0)]).flat();
  // He runs right to left, because that's the way he faces
  const A = run(W + 20, mid + w * .95, 4), B = [at(mid + w * .5, up * .82, 14), at(mid, up, 0), at(mid - w * .5, up * .82, -14), at(mid - w * .95, 0, 0)], C = run(mid - w * .95, -w - 30, 4), frames = [at(W + 20, 0, 0), ...A, ...B, ...C]; l.animate(frames.map(transform => ({transform, easing: 'ease-in-out'})), {duration: 3400, fill: 'both'}).finished.then(() => l.remove(), () => {}); setTimeout(() => { count++; n.textContent = count; n.animate([{transform: 'scale(1.35)'}, {transform: 'none'}], 300); }, 3400 * (A.length + 2) / (frames.length - 1)); };
$('#hop').addEventListener('click', jump); let seen = false; new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(field); if (calm) jump(); else { jump(); setInterval(() => { if (seen && !document.hidden) jump(); }, 2600); }
$$('.week li').forEach(l => l.classList.toggle('today', +l.dataset.d === austin().day));
mapButton($('#map'), 'El Borrego de Oro, 3900 S Congress Ave, Austin, TX 78704');
form($('#hello'), [['name', filled, 'Who’s asking?'], ['reach', reachable, 'We need an email or a phone number to answer.'], ['note', filled, 'What do you need?']], v => [`Gracias, ${v.name}.`, `This is a demo, so your note didn’t go anywhere. To order for a crowd, call ${D.phone}.`]);
ready();
