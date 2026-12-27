// On every Las Trancas page: the opening hours, and how many things are on your order
import {$$, D, say} from '../kit/kit.js';
import {total, onChange} from './list.js';
say(D.times);
const count = () => $$('.count').forEach(c => { const n = total(); c.textContent = n; c.hidden = !n; }); onChange(count); count();
