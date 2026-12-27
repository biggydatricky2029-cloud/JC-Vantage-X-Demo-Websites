// Home: the dominoes go down by themselves once, and then they're yours
import {$, calm, phone, ready} from '../kit/kit.js';
import {dominoes} from './dominoes.js';
const canvas = $('#line'), btn = $('#push'), wood = new Image(), FONT = '"Hepta Slab"'; wood.src = '/photos/el-pachango/table.webp';
await Promise.race([Promise.all([wood.decode().catch(() => {}), document.fonts.load(`900 100px ${FONT}`, 'ELPACHNGO')]), new Promise(r => setTimeout(r, 3000))]);
const rows = small => { const r = small ? ['..LE', 'PACH', 'OGNA'] : ['......LE', 'PACHANGO']; r.back = 0; return r; };
// A few that didn't make the line
const spare = small => (small ? [[-3.3, 5.1, .5, 6, 4], [3.4, -4.7, 2.2, 5, 5]] : [[8.5, -3.8, .55, 6, 6], [9.9, 3.4, 2.5, 5, 3], [6.0, 4.4, -.35, 4, 1], [-8.6, -3.7, 1.2, 3, 2]]).map(([x, z, h, a, b]) => ({x, z, h, a, b, c: '.'}));
const D = wood.naturalWidth ? dominoes(canvas, {rows, spare, wood, font: FONT, aim: {wide: {x: .15, z: 1.15, w: 15.6, h: 8.6, tilt: .98}, small: {x: -.05, z: .35, w: 9.1, h: 8.4, tilt: 1.06}}, changed: s => { btn.textContent = s === 'down' ? 'Set them up again' : 'Push the first one'; btn.disabled = s === 'falling' || s === 'rising'; }}) : null;
if (D) { const turn = () => D.state === 'down' ? D.reset() : D.push(); btn.addEventListener('click', turn); canvas.addEventListener('click', turn); setTimeout(() => D.push(), calm ? 0 : 900); } else { document.documentElement.dataset.flat = ''; btn.remove(); canvas.remove(); }
ready();
