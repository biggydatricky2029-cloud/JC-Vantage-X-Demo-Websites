// A bake and a scoop. The scoop lands in the bowl.
import {host} from './host.js';
import {$, make, ready} from './kit.js';

const f = $('.combo'), sum = $('.sum'), bowl = host($('.n-sweet'), {mood: () => ({love: true, open: .85})}), add = () => { const b = f.elements.bake.value, s = f.elements.scoop.value; bowl.serve(s); sum.replaceChildren(make('b', {}, '$25'), ` for ${b} and ${s.toLowerCase()}. That’s $2 less than ordering them apart.`); };
f.addEventListener('change', add); f.addEventListener('submit', e => e.preventDefault()); add(); ready();
