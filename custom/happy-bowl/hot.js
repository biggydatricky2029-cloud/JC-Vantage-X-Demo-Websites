// How hot? Turn the dial and the bowl feels it. So does the page.
import {host} from './host.js';
import {$, $$, make, ready} from './kit.js';

const spice = $('#spice'), dial = $('.dial input'), lvl = $('.lvl'), tries = $$('.tries ul'), LEVEL = [['Mild', 'All of the flavor, none of the tears.', 'Massaman Curry'], ['Spicy', 'You’ll feel it. You’ll like it.', 'Green Curry'], ['Paula hot', 'The traditional Thai way, and how chef Paula eats it. We believe in you.', 'Papaya Salad']]; let heat = 0, was = -1;
for (let i = 0; i < 16; i++) { const r = make('i', {class: 'rain', 'aria-hidden': 'true', style: `--x:${(i * 37) % 98}%;--d:${(-i * .29).toFixed(2)}s`}); r.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 5c1 9 6 14 15 14-3 3-10 3-14-1S2 9 5 5z" fill="#ffd0c4"/><path d="M4 6q0-3 3-4" fill="none" stroke="#2f8a3c" stroke-width="2.5" stroke-linecap="round"/></svg>'; spice.append(r); }
const bowl = host($('.n-spice'), {mood: () => ({hot: heat})}), set = () => { heat = dial.value / 100; spice.style.setProperty('--heat', heat.toFixed(3)); const i = heat < .3 ? 0 : heat < .8 ? 1 : 2; dial.setAttribute('aria-valuetext', LEVEL[i][0]); if (i !== was) { was = i; [lvl.children[0].textContent, lvl.children[1].textContent] = LEVEL[i]; tries.forEach((t, k) => { t.hidden = k !== i; }); bowl.serve(LEVEL[i][2]); if (i === 2) { bowl.jump(5); navigator.vibrate?.([30, 40, 30]); } } bowl.wake(); };
dial.addEventListener('input', set); set(); ready();
