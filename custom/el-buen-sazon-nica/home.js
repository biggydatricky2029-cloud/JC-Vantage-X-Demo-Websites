// Home: spin La Gigantona. When she stops, she faces you and says a rhyme about something on the menu.
import {$, D, austin, calm, phone, ready} from '../kit/kit.js';
import {priceOf, soldOut} from '../desk/apply.js';
import {plaza} from './gigantona.js';
const hero = $('.hero'), canvas = $('#plaza'), lead = $('.say .lead'), box = $('.copla'), btn = $('#dance'); let T = null, bag = [];
// On a phone she's above the words, so bring her into view, with room for the rhyme below
const look = () => { if (phone() && T) canvas.scrollIntoView({block: 'start', behavior: calm ? 'auto' : 'smooth'}); };
const speak = () => { const ok = D.rhymes.filter(r => !soldOut(r[0])); if (!bag.length) bag = ok.map((r, i) => [Math.random(), r]).sort((a, b) => a[0] - b[0]).map(x => x[1]); const [n, es, en, , cost, url] = bag.pop() ?? D.rhymes[0]; const now = +priceOf(n, +cost.slice(1)); lead.hidden = true; box.hidden = false; $('blockquote', box).replaceChildren(...es.map(l => Object.assign(document.createElement('span'), {textContent: l}))); $('.en', box).replaceChildren(...en.map(l => Object.assign(document.createElement('span'), {textContent: l}))); const a = $('.which a', box); a.textContent = n; a.href = url; $('.which b', box).textContent = `$${now % 1 ? now.toFixed(2) : now}`; btn.textContent = 'Spin her again'; hero.classList.remove('going'); hero.dataset.said = (+(hero.dataset.said ?? 0)) + 1; if (!calm) box.animate([{opacity: 0, translate: '0 14px'}, {opacity: 1, translate: '0 0'}], {duration: 520, easing: 'cubic-bezier(.2,.9,.3,1)'}); };
try { T = plaza(canvas, {stopped: () => { speak(); if (box.getBoundingClientRect().bottom > innerHeight) look(); }, spinning: v => hero.classList.toggle('going', v > 4), view: a => phone() ? {x: .37, base: .07, tall: Math.max(4.15, 3.75 / a)} : a < 1.05 ? {x: .36, base: .05, tall: Math.max(7.4, 5 / a)} : {x: .245, base: .10, tall: Math.max(4.7, 8.1 / a)}}); if (!T) canvas.remove(); } catch (e) { console.warn(e.message); canvas.remove(); }
if (calm && T) { T.pose(-.42, .72, .50, 2.3); T.show(); }
btn.addEventListener('click', () => { if (calm || !T) { speak(); T?.show(); look(); return; } look(); T.push(13.5); });
// What's special about today
{ const d = austin().day, N = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], t = {0: 'It’s Sunday. Nacatamales and tamales pizque, today or not until next weekend.', 4: 'It’s Thursday, so there are buñuelos. Only today.', 5: 'It’s Friday. Nacatamales are back, all weekend.', 6: 'It’s Saturday. Nacatamales and tamales pizque, today and tomorrow.'}[d] ?? `It’s ${N[d]}. Buñuelos come back on Thursday, and nacatamales on Friday.`; $('#days').textContent = t; }
ready();
