// The menu: the dish you point at speaks up, and its picture comes in one dot at a time
import {$, $$, ready, tabs} from '../kit/kit.js';
// On a computer, what's in it goes on the photo, so the list never moves under the mouse. On a phone, it opens in the list.
const look = $('#look'), cap = $('.cap', look), pick = li => { const ul = li.parentElement; [...ul.children].forEach(x => { const on = x === li; x.toggleAttribute('data-on', on); $('.say', x).setAttribute('aria-expanded', on); }); $$('img', look).forEach(i => i.toggleAttribute('data-on', i.dataset.k === li.dataset.k)); cap.replaceChildren(...[...$('.more > div', li).children].filter(x => x.tagName !== 'IMG').map(x => x.cloneNode(true))); };
tabs($('[role=tablist]'), panel => pick($('li[data-on]', panel) ?? $('li', panel)));
$$('.dishes > ul > li').forEach(li => { $('.say', li).addEventListener('click', () => pick(li)); li.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pick(li); }); }); ready();
