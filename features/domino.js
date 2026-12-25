// Dominican Delights: a real game of dominoes against the cook. Seven tiles each, and the rest are asleep.
import {make, status, money, tr, onLang, still} from './kit.js';

const PIP = {0: [], 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]};
const face = (a, b) => `<svg viewBox="0 0 40 80" aria-hidden="true"><rect x=".5" y=".5" width="39" height="79" rx="7" fill="#fbf4e2" stroke="#d6c59b"/><path d="M6 40h28" stroke="#0b2a6b" stroke-width="1.6"/><circle cx="20" cy="40" r="2.6" fill="#d29a2c"/>${[[a, 0], [b, 40]].map(([n, y]) => PIP[n].map(p => `<circle cx="${9 + p % 3 * 11}" cy="${y + 9 + Math.floor(p / 3) * 11}" r="4" fill="${n % 2 ? '#c8102e' : '#0b2a6b'}"/>`).join('')).join('')}</svg>`;
let ac = null;
const clack = () => { if (!ac) return; const n = ac.createBufferSource(), b = ac.createBuffer(1, 2200, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < 2200; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / 2200) ** 9; const f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 1.4; g.gain.value = 1.3; n.buffer = b; n.connect(f).connect(g).connect(ac.destination); n.start(); };

export default (root, {menu, cart}) => {
  const ALL = []; for (let a = 0; a < 7; a++) for (let b = a; b < 7; b++) ALL.push([a, b]);
  const board = make('div', {class: 'board'}), rack = make('div', {class: 'hand'}), backs = make('div', {class: 'cook', 'aria-hidden': 'true'}), out = status(), score = make('span', {class: 'score'}), acts = make('div', {class: 'btns'});
  let hand, cook, yard, chain, wins = [0, 0], busy = false, over = false, word = ['', ''], els = new Map(), ask = null;
  const say = (en, es) => { word = [en, es]; out.textContent = tr(en, es); };
  const ends = () => [chain[0].a, chain.at(-1).b], fits = t => chain.length ? t.includes(chain[0].a) || t.includes(chain.at(-1).b) : true, sum = h => h.reduce((s, [a, b]) => s + a + b, 0);

  // Lay the chain out like a real table: doubles crosswise, and a corner when it reaches the edge
  const lay = () => {
    const W = board.clientWidth, u = W < 500 ? 22 : W < 900 ? 30 : 36, total = chain.reduce((s, t) => s + (t.a === t.b ? u : 2 * u), 0); let x = Math.max(4, (W - total) / 2), dir = 1, row = 0;
    chain.forEach((t, i) => {
      const dbl = t.a === t.b, w = dbl ? u : 2 * u, y = u * 1.4 + row * 2 * u, left = dir > 0 ? W - 4 - x : x - 4; let cx, cy, r;
      if (left >= w + (dbl && i < chain.length - 1 ? 2 * u : 0)) { cx = x + dir * w / 2; cy = y; r = dbl ? 0 : dir > 0 ? -90 : 90; x += dir * w; } else { cx = x - dir * u / 2; cy = y + 1.5 * u; r = 0; row++; dir = -dir; x = cx + dir * u / 2; }
      const el = els.get(t.id); el.style.width = `${u}px`; el.style.height = `${2 * u}px`; el.style.transform = `translate(${cx - u / 2}px,${cy - u}px) rotate(${r}deg)`;
    });
    board.style.height = `${Math.max(230, u * 3 + row * 2 * u)}px`;
  };
  const put = (tile, side, from) => {
    const [s, e] = chain.length ? ends() : [], id = tile.join(), t = !chain.length ? {a: tile[0], b: tile[1]} : side ? {a: e, b: tile[0] === e ? tile[1] : tile[0]} : {b: s, a: tile[0] === s ? tile[1] : tile[0]}; t.id = id; side ? chain.push(t) : chain.unshift(t);
    const el = make('div', {class: 'bone'}); el.innerHTML = face(t.a, t.b); const r = board.getBoundingClientRect(), q = from?.getBoundingClientRect(); el.style.width = '36px'; el.style.height = '72px'; el.style.transform = q ? `translate(${q.left - r.left}px,${q.top - r.top}px)` : `translate(${r.width / 2}px,-70px)`; els.set(id, el); board.append(el); el.offsetWidth; lay(); setTimeout(clack, still ? 0 : 330);
  };
  const draw = () => {
    backs.replaceChildren(...cook.map(() => make('i'))); score.textContent = tr(`You ${wins[0]}, the cook ${wins[1]}`, `Tú ${wins[0]}, el cocinero ${wins[1]}`);
    rack.replaceChildren(...hand.map(t => { const ok = !busy && !over && fits(t), b = make('button', {type: 'button', class: ok ? 'ok' : '', disabled: !ok, 'aria-label': tr(`Play the ${t[0]} and ${t[1]}`, `Juega el ${t[0]} y ${t[1]}`), onclick: () => pick(t, b)}); b.innerHTML = face(...t); return b; }));
    const kids = []; if (ask) { const [s, e] = ends(); kids.push(...[[s, 0], [e, 1]].map(([n, side]) => make('button', {class: 'btn', type: 'button', onclick: () => { const {tile, el} = ask; ask = null; play(tile, side, el); }}, tr(`On the ${n}`, `En el ${n}`)))); }
    else if (over) { const won = over === 1, d = menu.find(m => m.name === (won ? 'Chimi Burger' : 'Tostones')); if (over < 3) kids.push(make('button', {class: 'btn', type: 'button', onclick: () => cart.add(d.name, {name: d.name, price: d.price, src: d.small})}, won ? tr(`Claim your chimi, ${money(d.price)}`, `Tu chimi, ${money(d.price)}`) : tr(`Get the tostones, ${money(d.price)}`, `Pide los tostones, ${money(d.price)}`))); kids.push(make('button', {class: 'btn', type: 'button', onclick: deal}, tr('Play again', 'Otra mano'))); }
    else if (!busy && !hand.some(fits)) kids.push(make('button', {class: 'btn', type: 'button', onclick: yard.length ? take : pass}, yard.length ? tr(`Draw a tile (${yard.length} left)`, `Roba una ficha (quedan ${yard.length})`) : tr('Pass', 'Paso')));
    acts.replaceChildren(...kids);
  };
  const finish = (who, en, es) => { over = who; if (who < 3) wins[who - 1]++; say(en, es); draw(); };
  const stuck = () => { if (yard.length || hand.some(fits) || cook.some(fits)) return false; const a = sum(hand), b = sum(cook); a === b ? finish(3, `Blocked, and it’s a tie at ${a}.`, `Tranque, y empate a ${a}.`) : a < b ? finish(1, `Blocked! You’re holding ${a}, the cook has ${b}. You win.`, `¡Tranque! Tienes ${a} y el cocinero ${b}. Ganaste.`) : finish(2, `Blocked. The cook’s holding ${b} and you have ${a}. The cook wins.`, `Tranque. El cocinero tiene ${b} y tú ${a}. Gana el cocinero.`); return true; };
  const play = (tile, side, el) => {
    const [s, e] = chain.length ? ends() : [], capi = chain.length && tile[0] !== tile[1] && s !== e && tile.includes(s) && tile.includes(e); hand = hand.filter(t => t !== tile); put(tile, side, el); busy = true;
    if (!hand.length) { busy = false; return finish(1, capi ? '¡Capicúa! It fit both ends. You win.' : 'Domino! You’re out. You win.', capi ? '¡Capicúa! Cabía en las dos puntas. Ganaste.' : '¡Dominó! Ganaste.'); }
    draw(); if (!stuck()) setTimeout(answer, still ? 0 : 950);
  };
  const pick = (tile, el) => { ac ??= new AudioContext(); if (chain.length) { const [s, e] = ends(); if (s !== e && tile.includes(s) && tile.includes(e)) { ask = {tile, el}; say('It fits both ends. Which one?', 'Cabe en las dos puntas. ¿En cuál?'); return draw(); } ask = null; return play(tile, tile.includes(e) ? 1 : 0, el); } play(tile, 1, el); };
  const take = () => { ac ??= new AudioContext(); const t = yard.pop(); hand.push(t); fits(t) ? say('That one plays.', 'Esa sí juega.') : say('Nope. Draw again.', 'Nada. Roba otra.'); if (!yard.length && !hand.some(fits)) stuck(); draw(); };
  const pass = () => { busy = true; say('You pass.', 'Pasas.'); draw(); setTimeout(answer, still ? 0 : 700); };
  const answer = () => {
    let n = 0; while (!cook.some(fits) && yard.length) { cook.push(yard.pop()); n++; } const best = cook.filter(fits).sort((a, b) => b[0] + b[1] + (b[0] === b[1] ? 9 : 0) - a[0] - a[1] - (a[0] === a[1] ? 9 : 0))[0]; busy = false;
    if (!best) { if (!stuck()) { say('The cook knocks on the table. Pass.', 'El cocinero toca la mesa. Pasa.'); draw(); } return; }
    const side = chain.length && best.includes(chain.at(-1).b) ? 1 : chain.length ? 0 : 1; cook = cook.filter(t => t !== best); put(best, side); if (!cook.length) return finish(2, 'The cook’s out. You owe the table some tostones.', 'El cocinero se fue. Te tocan los tostones.');
    const name = best[0] === best[1] ? [`the double ${best[0]}`, `el doble ${best[0]}`] : [`the ${best[1]} and ${best[0]}`, `el ${best[1]} y ${best[0]}`]; say(`${n ? `The cook draws ${n}, then plays` : 'The cook plays'} ${name[0]}. ${cook.length === 1 ? 'One tile left!' : 'Your turn.'}`, `El cocinero ${n ? `roba ${n} y ` : ''}juega ${name[1]}. ${cook.length === 1 ? '¡Le queda una!' : 'Te toca.'}`); if (!stuck()) draw();
  };
  const deal = () => {
    const d = ALL.map(t => [Math.random(), t]).sort((a, b) => a[0] - b[0]).map(x => x[1]); hand = d.slice(0, 7); cook = d.slice(7, 14); yard = d.slice(14); chain = []; els = new Map(); board.replaceChildren(); over = false; ask = null; busy = false;
    const top = [...hand, ...cook].filter(t => t[0] === t[1]).sort((a, b) => b[0] - a[0])[0]; if (top && cook.includes(top)) { cook = cook.filter(t => t !== top); put(top, 1); say(`The cook opens with the double ${top[0]}. Your turn.`, `El cocinero sale con el doble ${top[0]}. Te toca.`); } else say('You go first. Play any tile.', 'Sales tú. Juega la que quieras.'); draw();
  };
  root.append(backs, board, rack, make('div', {class: 'foot2'}, out, acts, score)); deal(); onLang(() => { out.textContent = tr(...word); draw(); }); new ResizeObserver(() => chain.length && lay()).observe(board);
};
