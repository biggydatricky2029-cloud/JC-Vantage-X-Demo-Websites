// Moontower Bakery: pick a pickup night, see its moon and when to order by.
import {make, austin, messageButton, status, svg} from './kit.js';

const CYCLE = 29.530588853, NEW = Date.UTC(2000, 0, 6, 18, 14) / 864e5;
const NAMES = ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'];
// Fraction of the way through the lunar cycle at 9 PM in Austin on that date
const phase = d => (((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 27) / 864e5 - NEW) / CYCLE) % 1 + 1) % 1;
const lit = p => (1 - Math.cos(2 * Math.PI * p)) / 2;
const moon = p => {
  // The lit edge is a half circle; the shadow line is half an ellipse that narrows and widens.
  const wax = p < .5, k = Math.cos(2 * Math.PI * p), rx = Math.abs(k) * 100;
  const sweep = wax ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0);
  return `<circle cx="120" cy="120" r="100" fill="#34376f"/><path d="M120 20A100 100 0 0 ${wax ? 1 : 0} 120 220A${rx} 100 0 0 ${sweep} 120 20z" fill="#ffeeb0"/><g fill="#0001"><circle cx="86" cy="86" r="16"/><circle cx="148" cy="78" r="10"/><circle cx="136" cy="146" r="20"/><circle cx="84" cy="150" r="9"/><circle cx="168" cy="118" r="8"/></g>`;
};

export default root => {
  const n = austin(), today = new Date(n.year, n.month, n.date);
  const days = Array.from({length: 14}, (_, i) => { const d = new Date(today); d.setDate(d.getDate() + i + 3); return d; });
  const say = (d, o = {weekday: 'long', month: 'long', day: 'numeric'}) => d.toLocaleDateString('en-US', o);
  const big = make('div', {class: 'stage'}), out = status(), strip = make('div', {class: 'nights', role: 'group', 'aria-label': 'Pickup day'});
  let pick = days.findIndex(d => d.getDay() === 6);
  const by = d => { const o = new Date(d); o.setDate(o.getDate() - 2); return o; };
  const draw = () => {
    const d = days[pick], p = phase(d);
    big.innerHTML = svg('0 0 240 240', moon(p), NAMES[Math.round(p * 8) % 8]);
    out.replaceChildren(make('b', {}, `Pick up ${say(d)}. `), `Order by ${say(by(d), {weekday: 'long', month: 'long', day: 'numeric'})}, so the dough has time to ferment. That night: ${NAMES[Math.round(p * 8) % 8].toLowerCase()}, ${Math.round(lit(p) * 100)}% lit.`);
    [...strip.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === pick)));
  };
  days.forEach((d, i) => {
    const b = make('button', {type: 'button', onclick() { pick = i; draw(); }}, make('small', {}, say(d, {weekday: 'short'})), make('span'), make('b', {}, String(d.getDate())), make('span', {class: 'said-only'}, `, ${say(d)}`));
    b.children[1].innerHTML = svg('0 0 240 240', moon(phase(d)));
    strip.append(b);
  });
  root.append(strip, make('div', {class: 'night'}, big, make('div', {class: 'side'}, out, messageButton('Plan this pickup', () => `Hi! I'd like to order for pickup on ${say(days[pick])}. I'll get my order in by ${say(by(days[pick]))}.`))));
  draw();
};
