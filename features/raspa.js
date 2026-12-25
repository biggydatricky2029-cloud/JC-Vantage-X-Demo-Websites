// Los Mangos: shaved ice, five syrups. Each pour soaks in from the top. Or switch to a mangonada.
import {make, chips, list, money, rnd, status, svg} from './kit.js';

const FLAVORS = [['Watermelon', '#ff3d63'], ['Orange', '#ff8a1f'], ['Mango', '#ffc21a'], ['Strawberry', '#e0142f'], ['Bubblegum', '#ff7cc8']];
const bottle = c => svg('0 0 80 130', `<path d="M34 6h12l4 20H30z" fill="#fff"/><path d="M26 26h28v10H26z" fill="#47091a"/><path d="M22 38h36q12 8 12 26v50q0 12-12 12H22q-12 0-12-12V64q0-18 12-26z" fill="${c}"/><path d="M20 64v44" stroke="#fff" stroke-opacity=".6" stroke-width="7" stroke-linecap="round"/><rect x="30" y="66" width="32" height="34" rx="8" fill="#fff" opacity=".85"/>`);

export default (root, {menu, cart, options}) => {
  const KINDS = ['Raspa', 'Mangonada'].map(n => menu.findIndex(m => m.name === n));
  let kind = 0, size = 1, pours = [2, 0];
  const sizes = () => options(menu[KINDS[kind]]);
  const stage = make('div', {class: 'stage'}), out = status(), buy = make('button', {class: 'btn', type: 'button'}), undo = make('button', {class: 'link', type: 'button'}, 'Undo a pour');
  const label = () => { buy.textContent = `Add, ${money(sizes()[size][1])}`; buy.disabled = !pours.length; };
  const draw = fresh => {
    const k = [.84, .93, 1][size], chamoy = kind === 1, n = pours.length, H = 214;
    // A mound of ice from y 40 to 254, colored in bands
    const bands = pours.map((f, j) => { const top = 30 + H * j / n, h = H / n + 40; return `<g${j === n - 1 && fresh ? ' class="flow" style="transform-origin:200px 40px"' : ''}><path d="M20 ${top}H380V${top + h}q-22 26-45 0t-45 0-45 0-45 0-45 0-45 0-45 0-45 0z" fill="${FLAVORS[f][1]}" opacity=".94"/></g>`; }).reverse().join('');
    stage.innerHTML = svg('0 0 400 500', `<defs><clipPath id="ice"><path d="M52 262Q30 214 74 182 66 128 122 116 134 62 200 58q66 4 78 58 56 12 48 66 44 32 22 80z"/></clipPath></defs><ellipse cx="200" cy="482" rx="${116 * k}" ry="13" fill="#0002"/><g transform="translate(${200 - 200 * k} ${480 - 480 * k}) scale(${k})"><g clip-path="url(#ice)"><rect width="400" height="300" fill="#f4fbff"/>${bands}${Array.from({length: 90}, (_, q) => `<path d="M${20 + rnd(q) * 360} ${50 + rnd(q + 100) * 210}l${4 + rnd(q + 7) * 9} ${rnd(q + 9) * 8 - 4}l-3 ${5 + rnd(q + 5) * 6}z" fill="#fff" opacity="${(.3 + rnd(q + 3) * .5).toFixed(2)}"/>`).join('')}${chamoy ? '<path d="M150 50q50-20 100 0 24 50 6 76-14 18-22-6-8-20-18 6-4 44-20 44t-16-48q-6-26-18-2-14 26-26 2-8-34 14-72z" fill="#7a0c1c"/><path d="M168 62q24-12 56-4" stroke="#c8344a" stroke-width="7" fill="none" stroke-linecap="round"/>' : ''}</g>${chamoy ? '<g transform="rotate(20 268 60)"><rect x="262" y="-22" width="13" height="120" rx="6" fill="#d9b382"/><path d="M256-30q12-12 25 0l3 74q-15 14-31 0z" fill="#6b2412"/><g fill="#e8542f"><circle cx="262" cy="-8" r="3"/><circle cx="274" cy="6" r="3"/><circle cx="264" cy="22" r="3"/><circle cx="276" cy="32" r="3"/></g></g>' : ''}<path d="M58 256h284l-34 206q-3 18-22 18H114q-19 0-22-18z" fill="#ffffff"/><path d="M58 256h284l-4 26H62z" fill="#e8f3f6"/><path d="M84 300l24 160M200 296v170M316 300l-24 160" stroke="#c30f3e" stroke-width="15" opacity=".9"/><path d="M50 246h300q10 0 10 10t-10 10H50q-10 0-10-10t10-10z" fill="#c30f3e"/></g>`, 'Your cup');
    const names = [...new Set(pours)].map(f => FLAVORS[f][0].toLowerCase());
    out.textContent = chamoy ? `${sizes()[size][0]} mangonada: mango ice cream, ice, mango chunks, chamoy, chile and a tamarind stick.` : n ? `${sizes()[size][0]} raspa with ${list(names)}.` : 'Plain ice. Pour something on it.';
    undo.hidden = chamoy || !n; [...bottles.children].forEach(b => { b.disabled = chamoy; }); label();
  };
  buy.onclick = () => { const m = menu[KINDS[kind]], [name, price] = sizes()[size]; cart.add(`${KINDS[kind]}-${size}-${pours.join('')}`, {name: m.name, option: kind ? name : `${name}, ${list([...new Set(pours)].map(f => FLAVORS[f][0].toLowerCase()))}`, price, src: m.small}); buy.textContent = 'Added'; setTimeout(label, 1100); };
  undo.onclick = () => { pours.pop(); draw(); };
  const bottles = make('div', {class: 'bottles'}, ...FLAVORS.map(([name, c], f) => { const b = make('button', {type: 'button', 'aria-label': `Pour ${name.toLowerCase()}`, onclick() { if (pours.length === 5) pours.shift(); pours.push(f); draw(true); }}); b.innerHTML = `${bottle(c)}<span>${name}</span>`; return b; }));
  root.append(stage, make('div', {class: 'side'}, bottles, chips(['Raspa', 'Mangonada'], {one: true, on: [0], label: 'Raspa or mangonada'}, ([k]) => { kind = k; if (k) pours = [2, 2]; draw(true); }), chips(sizes().map(s => s[0]), {one: true, on: [size], label: 'Size'}, ([k]) => { size = k; draw(); }), out, make('div', {class: 'btns'}, buy, undo)));
  draw();
};
