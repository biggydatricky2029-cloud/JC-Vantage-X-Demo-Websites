// On every Oye Taquito page: how many things are in your order
import {$$} from '../kit/kit.js';
import {count, lines} from './phrase.js';
const paint = () => { const n = count(lines()); $$('.mine').forEach(b => { b.hidden = !n; b.textContent = n; }); };
addEventListener('desk', paint); addEventListener('storage', paint); addEventListener('click', () => setTimeout(paint, 30)); paint();
