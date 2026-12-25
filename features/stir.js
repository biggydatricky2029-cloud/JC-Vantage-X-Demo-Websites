// Bread Boat: how to eat one. Stir, tear, dip.
import {make, clamp, spinDrag, status, still, svg} from './kit.js';

const STEPS = [['Stir', 'Drag in circles to swirl the egg and butter into the molten cheese.'], ['Tear', 'Tap the ends to rip off the crust.'], ['Dip', 'Use the crust to scoop up the middle. That’s it. That’s lunch.']];

export default root => {
  let mix = 0, turn = 0, torn = [false, false], step = 0;
  const stage = make('div', {class: 'stage boat', tabindex: '0', role: 'group', 'aria-label': 'A bread boat. Drag to stir it, or press the space bar.'}), out = status(), tabs = make('ol', {class: 'steps'}, ...STEPS.map(([s]) => make('li', {}, s))), help = make('button', {class: 'btn', type: 'button'});
  const crust = '<path d="M8 150q44-8 72-38Q132 40 260 40t180 72q28 30 72 38-44 8-72 38-52 72-180 72T80 188q-28-30-72-38z" fill="#b9691f"/><path d="M34 146q34-10 58-34Q142 52 260 52t168 60q24 24 58 34-34 4-58 28-50 62-168 62T92 174q-24-24-58-28z" fill="#e0983f"/><path d="M66 136q12-8 24-20Q142 62 260 62t170 54q12 12 24 20-14-4-30-14-60-44-164-44T96 122q-16 10-30 14z" fill="#f4bd6c"/><g fill="none" stroke="#b9691f" stroke-width="5" stroke-linecap="round"><path d="M52 138q14 10 12 26M76 122q16 12 16 40M468 138q-14 10-12 26M444 122q-16 12-16 40"/><path d="M160 66l8 14M210 56l5 15M310 56l-5 15M360 66l-8 14M170 232l6-13M350 232l-6-13"/></g>';
  const ragged = (x, s) => [0, 34, 70, 104, 150, 188, 226, 262, 300].map((y, k) => `L${x + (k % 2 ? 9 : -5) * s} ${y}`).join('');
  stage.innerHTML = svg('0 0 520 300', `<defs><clipPath id="tipl"><path d="M0 0${ragged(112, 1)}L0 300z"/></clipPath><clipPath id="tipr"><path d="M520 0${ragged(408, -1)}L520 300z"/></clipPath><clipPath id="body"><path d="M260 0${ragged(112, 1)}L260 300z"/><path d="M260 0${ragged(408, -1)}L260 300z"/></clipPath><clipPath id="well"><path d="M126 150q24-62 134-62t134 62q-24 62-134 62t-134-62z"/></clipPath></defs><ellipse cx="260" cy="272" rx="222" ry="17" fill="#0003"/><g clip-path="url(#body)">${crust}</g><g class="end left"><g clip-path="url(#tipl)">${crust}</g></g><g class="end right"><g clip-path="url(#tipr)">${crust}</g></g><path d="M118 150q24-70 142-70t142 70q-24 70-142 70t-142-70z" fill="#a8581a"/><g clip-path="url(#well)"><path d="M100 60h320v180H100z" fill="#fff0c2"/><g fill="#ffdf8c"><circle cx="170" cy="126" r="13"/><circle cx="196" cy="186" r="10"/><circle cx="352" cy="186" r="14"/><circle cx="356" cy="122" r="9"/><circle cx="246" cy="108" r="8"/><circle cx="150" cy="160" r="8"/></g><g class="swirl" fill="none" stroke-linecap="round"><path d="M260 150q30-30 60 0t-60 44-100-44 100-74 140 74" stroke="#ffb62e" stroke-width="20"/><path d="M260 150q-26 24-52 0t52-36 84 36-84 60-118-60" stroke="#ffd46b" stroke-width="12"/></g><g class="butter"><rect x="190" y="124" width="36" height="28" rx="6" fill="#ffd95e" transform="rotate(-14 208 138)"/><rect x="190" y="120" width="36" height="24" rx="6" fill="#ffec9c" transform="rotate(-14 208 132)"/></g><g class="yolk"><path d="M236 150q4-34 46-36t54 34-44 40-56-38z" fill="#fffdf5"/><circle cx="288" cy="150" r="22" fill="#ff9416"/><circle cx="288" cy="148" r="19" fill="#ffab2e"/><circle cx="280" cy="141" r="6" fill="#ffe0a6"/></g></g><g class="fork"><path d="M0-14V-96" stroke="#5b6470" stroke-width="8" stroke-linecap="round"/><path d="M-11 12V-6q0-8 11-8t11 8v18M0 12v-26" stroke="#5b6470" stroke-width="5" stroke-linecap="round" fill="none"/></g>`, '');
  const q = s => stage.querySelector(s);
  const draw = () => {
    step = mix < 1 ? 0 : torn.every(Boolean) ? 2 : 1;
    q('.swirl').style.opacity = clamp(mix * 1.3, 0, 1); q('.swirl').style.transform = `rotate(${turn}deg) scale(${.7 + mix * .5})`;
    q('.yolk').style.opacity = q('.butter').style.opacity = 1 - clamp(mix * 1.4, 0, 1);
    q('.yolk').style.transform = `translate(${Math.sin(turn / 40) * mix * 40}px, ${Math.cos(turn / 40) * mix * 20}px)`;
    const a = turn * Math.PI / 180; q('.fork').style.transform = `translate(${260 + Math.cos(a) * 62}px, ${146 + Math.sin(a) * 26}px)`;
    q('.fork').style.opacity = step ? 0 : 1;
    q('.end.left').classList.toggle('off', torn[0]); q('.end.right').classList.toggle('off', torn[1]);
    [...tabs.children].forEach((li, i) => { li.classList.toggle('on', i === step); li.classList.toggle('done', i < step); });
    tabs.style.setProperty('--mix', mix);
    out.textContent = STEPS[step][1];
    help.textContent = ['Stir it for me', 'Tear the crust', 'Start again'][step];
  };
  const stir = d => { if (step) return; turn += d; mix = clamp(mix + Math.abs(d) / 1100, 0, 1); draw(); };
  spinDrag(stage, stir);
  [0, 1].forEach(i => q(['.end.left', '.end.right'][i]).addEventListener('click', () => { if (step === 1) { torn[i] = true; draw(); } }));
  const act = async () => {
    if (step === 0) { help.disabled = true; while (mix < 1) { stir(still ? 400 : 14); if (!still) await new Promise(requestAnimationFrame); } help.disabled = false; }
    else if (step === 1) { torn = [true, true]; draw(); }
    else { mix = turn = 0; torn = [false, false]; draw(); }
  };
  help.onclick = act;
  stage.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); act(); } });
  root.append(stage, make('div', {class: 'side'}, tabs, out, help));
  draw();
};
