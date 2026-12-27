// The menu turns its pages like a book, forward or back. On a phone it just changes.
import {$, $$, tabs, make, calm, phone, ready} from '../kit/kit.js';
const book = $('.book'), spreads = $$('.spread'); let now = null, turning = null;
const side = (s, k) => { const c = $('.' + k, s).cloneNode(true); c.inert = true; c.setAttribute('aria-hidden', 'true'); $$('[id]', c).forEach(x => x.removeAttribute('id')); return c; };
tabs($('.tabs'), (panel, by) => {
  const was = now; now = panel; turning?.(); if (!was || was === panel) return; panel.classList.remove('in'); void panel.offsetWidth; panel.classList.add('in'); if (calm || phone() || by === 'load') return;
  const on = spreads.indexOf(panel) > spreads.indexOf(was), front = side(was, on ? 'r' : 'l'), back = side(panel, on ? 'l' : 'r'), rest = make('div', {class: `rest ${on ? 'l' : 'r'}`}, side(was, on ? 'l' : 'r')), leaf = make('div', {class: `leaf ${on ? 'fw' : 'bk'}`}, make('div', {class: 'face'}, front), make('div', {class: 'face b'}, back)); book.append(rest, leaf);
  const a = leaf.animate([{transform: 'rotateY(0deg)'}, {transform: `rotateY(${on ? -180 : 180}deg)`}], {duration: 780, easing: 'cubic-bezier(.5,.05,.3,1)', fill: 'forwards'}); turning = () => { a.cancel(); leaf.remove(); rest.remove(); turning = null; }; a.finished.then(() => turning?.(), () => {});
});
ready();
