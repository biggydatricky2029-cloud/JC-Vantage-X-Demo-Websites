// Shoal Creek: plan a crawfish boil for your group.
import {make, chips, messageButton, rnd, slider, status, svg} from './kit.js';

const CRAW = '<g><path d="M0-20q12 0 12 20t-12 26-12-26 12-20" fill="#d7301f"/><path d="M-9-2h18M-8 7h16M-6 15h12" stroke="#9e1c10" stroke-width="2.5"/><path d="M-8-14q-20-6-18-24 14 0 14 14M8-14q20-6 18-24-14 0-14 14" fill="#e6432f"/><path d="M-6 24l-8 12h28L6 24" fill="#d7301f"/><circle cx="-4" cy="-14" r="1.8" fill="#1b0a08"/><circle cx="4" cy="-14" r="1.8" fill="#1b0a08"/></g>';
const CORN = '<g><rect x="-16" y="-10" width="32" height="20" rx="8" fill="#ffd23f"/><path d="M-8-10v20M0-10v20M8-10v20M-16 0h32" stroke="#e0a91c" stroke-width="2"/></g>';
const SPUD = '<g><ellipse rx="14" ry="11" fill="#b5523f"/><ellipse cx="-3" cy="-3" rx="6" ry="4" fill="#d3806c"/></g>';
const LINK = '<g><rect x="-18" y="-7" width="36" height="14" rx="7" fill="#8f2f1c"/><path d="M-8-6l3 12M2-6l3 12" stroke="#5e1a0d" stroke-width="2.5"/></g>';

export default root => {
  let people = 8, each = 1;
  const RATE = [['Light eaters', 3], ['Hungry', 4], ['Louisiana-hungry', 5]];
  const stage = make('div', {class: 'stage'}), tally = make('ul', {class: 'tally'}), out = status();
  const need = () => ({pounds: people * RATE[each][1], corn: Math.ceil(people * 1.5), spuds: people * 2, links: Math.ceil(people / 2)});
  const draw = () => {
    const q = need(), full = Math.min(1, .25 + people / 40), top = 268 - full * 150, count = Math.round(14 + people * 1.5);
    const things = Array.from({length: count}, (_, i) => { const kind = i % 6 === 1 ? CORN : i % 6 === 3 ? SPUD : i % 9 === 5 ? LINK : CRAW; return `<g transform="translate(${92 + rnd(i) * 216} ${top + rnd(i + 30) * Math.max(20, 270 - top)}) rotate(${rnd(i + 9) * 360}) scale(.92)">${kind}</g>`; }).join('');
    stage.innerHTML = svg('0 0 400 380', `<g class="steam" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".5"><path d="M130 66q-18-22 0-44"/><path d="M200 56q-18-22 0-44"/><path d="M270 66q-18-22 0-44"/></g><clipPath id="pot"><path d="M66 86h268v196q0 40-40 40H106q-40 0-40-40z"/></clipPath><path d="M66 86h268v196q0 40-40 40H106q-40 0-40-40z" fill="#cdd6de"/><g clip-path="url(#pot)"><path d="M60 ${top - 14}q36-14 70 0t70 0 70 0 70 0v220H60z" fill="#e2632a"/>${things}</g><path d="M66 86h268v196q0 40-40 40H106q-40 0-40-40z" fill="none" stroke="#8b98a5" stroke-width="8"/><path d="M54 78h292" stroke="#8b98a5" stroke-width="14" stroke-linecap="round"/><path d="M62 130H34q-12 0-12 14v20q0 14 12 14h28M338 130h28q12 0 12 14v20q0 14-12 14h-28" fill="none" stroke="#8b98a5" stroke-width="11"/><path d="M120 344q18-20 30 0 14-26 30 0 16-28 34 0 14-24 30 0 14-20 34 0l-14 22H134z" fill="#ff9d2e"/>`, 'A boiling pot');
    tally.replaceChildren(...[[q.pounds, 'pounds of live crawfish'], [q.corn, 'half ears of corn'], [q.spuds, 'red potatoes'], [q.links, 'links of andouille']].map(([v, t]) => make('li', {}, make('b', {}, String(v)), ' ' + t)));
    out.textContent = `A common rule of thumb: 3 to 5 pounds a person. Crawfish season at Shoal Creek usually starts in early January.`;
  };
  root.append(stage, make('div', {class: 'side'}, slider('How many people?', {min: 2, max: 40, value: people}, (v, o) => { people = v; o.textContent = v; draw(); }), chips(RATE.map(r => r[0]), {one: true, on: [each], label: 'Appetite'}, ([i]) => { each = i; draw(); }), tally, out, messageButton('Ask about a private boil', () => `Hi! We're thinking about a crawfish boil for ${people} people, around ${need().pounds} pounds. What dates are open?`)));
  draw();
};
