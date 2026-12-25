// Chatpatti: paani puris come up in leaf bowls and go soggy fast. Tap them in time.
import {make, money, status, svg} from './kit.js';

const LEAF = `<path d="M14 104q86-34 172 0-14 60-86 62-72-2-86-62z" fill="#2f8f4e"/><path d="M14 104q86 30 172 0" fill="none" stroke="#1f6b38" stroke-width="5"/><path d="M30 112q70 24 140 0" fill="none" stroke="#5fc07a" stroke-width="3"/>`;
const PURI = `<g class="p"><circle class="w" cx="100" cy="90" r="53" fill="none" stroke="#ffc21a" stroke-width="7" stroke-linecap="round" transform="rotate(-90 100 90)"/><circle cx="100" cy="90" r="42" fill="#b86a1e"/><circle cx="97" cy="86" r="38" fill="#eeb052"/><path d="M72 74q14-20 40-14" stroke="#ffd98f" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="84" rx="20" ry="15" fill="#7a3d0d"/><ellipse cx="100" cy="86" rx="16" ry="10" fill="#6fae2e"/><circle cx="95" cy="84" r="3" fill="#d9ef7a"/><circle cx="106" cy="87" r="3" fill="#e0452f"/></g><g class="s"><ellipse cx="100" cy="112" rx="44" ry="13" fill="#a9763a"/><text x="100" y="80" text-anchor="middle" fill="#fff3d6" style="font:400 25px var(--head)">Soggy</text></g><g class="c">${Array.from({length: 9}, (_, i) => `<path d="M100 40l7 16-14 0z" fill="${i % 2 ? '#ffc21a' : '#fff3d6'}" transform="rotate(${i * 40} 100 90)"/>`).join('')}</g>`;

export default (root, {menu, cart, options}) => {
  const i = menu.findIndex(m => m.name === 'Paani puri'), price = options(menu[i])[0][1];
  let eaten = 0, lives = 3, on = false, best = 0, clock = 0; const n = make('div', {class: 'count', role: 'status'}, '0'), hearts = make('div', {class: 'lives', role: 'img', 'aria-label': '3 chances left'}, make('i'), make('i'), make('i')), out = status();
  const go = make('button', {class: 'btn', type: 'button'}, 'Start eating'), buy = make('button', {class: 'btn', type: 'button', hidden: true}, `Order paani puri, ${money(price)}`);
  const bowls = Array.from({length: 6}, (_, k) => { const b = make('button', {class: 'bowl', type: 'button', 'aria-label': `Bowl ${k + 1}`}); b.innerHTML = svg('0 0 200 172', LEAF + PURI); b.addEventListener('pointerdown', e => { e.preventDefault(); eat(b); }); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); eat(b); } }); return b; });
  const flash = (b, c) => { b.classList.remove('up', 'ate', 'soggy'); void b.offsetWidth; b.classList.add(c); };
  const eat = b => { if (!on || !b.classList.contains('up')) return; clearTimeout(b.t); flash(b, 'ate'); n.textContent = ++eaten; };
  const pop = () => {
    if (!on) return; const free = bowls.filter(b => !b.classList.contains('up'));
    if (free.length) { const b = free[Math.floor(Math.random() * free.length)], life = Math.max(720, 2100 * .965 ** eaten); b.classList.remove('ate', 'soggy'); b.style.setProperty('--t', `${life}ms`); b.classList.add('up'); b.t = setTimeout(() => { flash(b, 'soggy'); lives--; hearts.children[lives]?.classList.add('gone'); hearts.setAttribute('aria-label', `${lives} chances left`); if (!lives) stop(); }, life); }
    clock = setTimeout(pop, Math.max(330, 1050 * .965 ** eaten));
  };
  const stop = () => { on = false; clearTimeout(clock); bowls.forEach(b => { clearTimeout(b.t); b.classList.remove('up'); }); const top = eaten > best; best = Math.max(best, eaten); out.textContent = `${eaten} ${eaten === 1 ? 'puri' : 'puris'} down. ${eaten > 24 ? 'You’ve done this before.' : eaten > 10 ? 'Respectable.' : 'Next time, no talking.'}${!top && best ? ` Your best is ${best}.` : ''}`; go.hidden = buy.hidden = false; go.textContent = 'Go again'; };
  go.onclick = () => { eaten = 0; lives = 3; on = true; n.textContent = '0'; [...hearts.children].forEach(x => x.classList.remove('gone')); go.hidden = buy.hidden = true; out.textContent = 'Three soggy ones and you’re done.'; pop(); };
  buy.onclick = () => { cart.add(`${i}-0`, {name: menu[i].name, option: '', price, src: menu[i].small}); buy.textContent = 'Added'; setTimeout(() => { buy.textContent = `Order paani puri, ${money(price)}`; }, 1100); };
  document.addEventListener('visibilitychange', () => { if (document.hidden && on) stop(); });
  root.append(make('div', {class: 'top'}, n, hearts), make('div', {class: 'bowls'}, ...bowls), out, make('div', {class: 'row'}, make('div', {class: 'btns'}, go, buy))); out.textContent = 'Ready when you are.'; bowls[1].classList.add('up'); bowls[1].style.setProperty('--t', '9999s');
};
