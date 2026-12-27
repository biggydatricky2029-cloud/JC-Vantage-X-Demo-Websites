// How the restaurant came together: five photos side by side. The one you're on opens up.
import {$$, ready} from './kit.js';
const list = $$('.reel li'), open = li => list.forEach(x => { const on = x === li; x.classList.toggle('on', on); x.firstElementChild.setAttribute('aria-expanded', String(on)); }); let wait = 0;
list.forEach(li => { li.firstElementChild.addEventListener('click', () => open(li)); li.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) open(li); }); li.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; clearTimeout(wait); wait = setTimeout(() => open(li), 90); }); });
ready();
