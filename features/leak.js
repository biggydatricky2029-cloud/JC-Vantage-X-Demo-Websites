// Wilson Plumbing: tap the trouble spot in the house and get a message ready to send.
import {make, chips, messageButton, status, svg} from './kit.js';

// name, x, y, what's going on, which service
const SPOTS = [
  ['Kitchen sink', 236, 262, ['Dripping faucet', 'Slow drain', 'Leak underneath'], 'Kitchens and baths'],
  ['Shower or tub', 408, 142, ['No hot water', 'Slow drain', 'Low pressure'], 'Kitchens and baths'],
  ['Toilet', 520, 160, ['Keeps running', 'Leaks at the base', 'Clogged'], 'Residential plumbing'],
  ['Water heater', 566, 268, ['No hot water', 'Leaking', 'Time for a new one'], 'Residential plumbing'],
  ['Under the slab', 330, 356, ['Warm spot on the floor', 'Water bill jumped', 'Sewer smell'], 'Under-slab drain replacement'],
  ['Outside', 70, 300, ['Hose bib drips', 'Wet patch in the yard', 'Frozen pipe'], 'Residential plumbing']];

export default root => {
  let at = 0, why = 0;
  const stage = make('div', {class: 'stage house'}), title = make('h3'), what = make('div'), out = status();
  stage.innerHTML = svg('0 0 680 420', `<path d="M0 316h680v104H0z" fill="#7a5636"/><path d="M0 316h680v14H0z" fill="#5f9e4a"/><path d="M96 320h500v26H96z" fill="#b9bec6"/><path d="M110 112L346 14l236 98v208H110z" fill="#fff6e6"/><path d="M86 122L346 12l260 110-14 22L346 40 100 144z" fill="var(--a)"/><path d="M500 30h40v64l-40-18z" fill="#8f3a22"/><path d="M118 204h456" stroke="#0b2a5e" stroke-width="8"/><path d="M336 208v112M336 112v92" stroke="#0b2a5e" stroke-width="6"/><rect x="142" y="134" width="70" height="52" rx="6" fill="#9fd9f0"/><path d="M177 134v52M142 160h70" stroke="#fff" stroke-width="5"/><rect x="136" y="236" width="58" height="84" rx="4" fill="#2450a8"/><circle cx="184" cy="280" r="4" fill="#ffd166"/><g class="run"><path d="M20 384h560q18 0 18-18v-56"/><path d="M236 384V290"/><path d="M408 384V176"/><path d="M520 384V196"/><path d="M70 384v-64"/></g><path d="M206 284h100v36H206z" fill="#c98f52"/><path d="M200 276h112v10H200z" fill="#6b4a2c"/><path d="M236 276v-20q0-10 10-10h8v10" fill="none" stroke="#8b98a5" stroke-width="7"/><path d="M362 152h80v32q0 14-14 14h-52q-14 0-14-14z" fill="#fff" stroke="#c4d2de" stroke-width="4"/><path d="M432 150v-34q0-8-8-8h-14" fill="none" stroke="#8b98a5" stroke-width="6"/><path d="M506 160h30v22q0 14-15 14t-15-14z" fill="#fff" stroke="#c4d2de" stroke-width="4"/><path d="M530 124h20v44h-20z" fill="#fff" stroke="#c4d2de" stroke-width="4"/><rect x="548" y="236" width="36" height="76" rx="10" fill="#d8e1ea" stroke="#9fb0c0" stroke-width="4"/><path d="M56 320v-26h20" fill="none" stroke="#8b98a5" stroke-width="7"/><circle cx="640" cy="250" r="34" fill="#4d9a46"/><path d="M634 276h12v44h-12z" fill="#6b4a2c"/>`, 'A house, cut open to show the plumbing');
  const pins = SPOTS.map(([name, x, y], i) => make('button', {type: 'button', class: 'pin', style: `left:${x / 6.8}%;top:${y / 4.2}%`, 'aria-label': name, onclick() { at = i; why = 0; draw(); }}));
  stage.append(...pins);
  const text = () => { const [name, , , signs, service] = SPOTS[at]; return [name, signs[why], service]; };
  const line = () => { const [name, sign, service] = text(); out.textContent = `${name}: ${sign.toLowerCase()}. That’s one for our ${service.toLowerCase()} team.`; };
  const draw = () => {
    pins.forEach((p, i) => p.setAttribute('aria-pressed', String(i === at)));
    title.textContent = SPOTS[at][0];
    what.replaceChildren(chips(SPOTS[at][3], {one: true, on: [why], label: 'What’s happening'}, ([i]) => { why = i; line(); }));
    line();
  };
  root.append(stage, make('div', {class: 'side'}, title, what, out, messageButton('Send this to Wilson', () => { const [name, sign] = text(); return `Hi! I could use some help. Where: ${name.toLowerCase()}. What's happening: ${sign.toLowerCase()}. The best time to reach me is `; })));
  draw();
};
