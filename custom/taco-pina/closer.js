// A closer look at a dish: tap its photo, and the photo gets bigger, with the order button beside it
import {$, $$} from './kit.js';

const box = $('#closer'), [img, title, about, cost, buy] = ['img', 'h2', '.lead', '.cost', '.btn'].map(s => $(s, box));
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]'); if (!b) return; const d = b.closest('.dish'), p = $('img', b), a = $('.add', d);
  img.src = p.src; img.alt = $('h3', d).textContent; title.textContent = $('h3', d).textContent; about.textContent = $('.t p', d)?.textContent ?? ''; cost.replaceChildren(...$$('.cost > *', d).map(x => x.cloneNode(true)));
  buy.hidden = !a || a.hidden || d.matches('[data-sold], [data-off]'); if (a) buy.href = a.href; box.showModal();
});
box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-close]')) box.close(); });
