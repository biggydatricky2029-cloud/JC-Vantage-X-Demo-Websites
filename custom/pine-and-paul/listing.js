// One home: the walkthrough, the money, the photos and the showing request
import {$, $$, D, form, filled, reachable, money, ready} from '../kit/kit.js';
import {walk} from '../kit/walk/walk.js';
const root = $('[data-walk]'), peek = on => { root.classList.toggle('modeled', on); (on ? $('.in2') : $('.veil .in')).focus({preventScroll: true}); }; $('.peek').addEventListener('click', () => peek(true)); $('.unpeek').addEventListener('click', () => peek(false));
const usd = n => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
/* ---- Money ---- */
const m = $('.money'), big = $('.sum', m), val = n => $(`[name=${n}]`, m), num = n => +val(n).value.replace(/[^\d.]/g, ''), KIND = {
  buy: () => { const down = D.price * val('down').value / 100, loan = D.price - down, r = val('rate').value / 1200, pay = r ? loan * r / (1 - (1 + r) ** -360) : loan / 360, tax = +val('tax').value; $('[data-o=down]').textContent = `${val('down').value}%, ${usd(down)}`; $('[data-o=rate]').textContent = `${+val('rate').value}%`; $('[data-o=tax]').textContent = tax ? usd(tax) : 'not added yet'; big.replaceChildren(Object.assign(document.createElement('b'), {textContent: usd(pay + tax / 12 + D.hoa)}), ' a month'); },
  rent: () => { const n = +val('n').value; big.replaceChildren(Object.assign(document.createElement('b'), {textContent: usd(D.price / n)}), n > 1 ? ` each, with ${n} people` : ' for the whole house'); },
  flip: () => { const sell = num('sell'), cost = num('buy') + num('fix') + num('hold'), left = sell - cost; big.replaceChildren(Object.assign(document.createElement('b'), {textContent: sell ? usd(left) : usd(cost)}), sell ? (left >= 0 ? ` left over, or ${Math.round(left / cost * 100)}% on what you put in` : ' short. Try other numbers') : ' in so far. Add what you’d sell it for'); }
}[m.dataset.money]; m.addEventListener('input', KIND); KIND();
/* ---- Photos ---- */
const box = $('.box'), im = $('img', box), cap = $('figcaption', box), all = $$('[data-shot]'); let at = 0; const show = i => { at = (i + all.length) % all.length; const t = $('img', all[at]); im.src = t.getAttribute('src').replace('-s.webp', '.webp'); im.alt = t.alt; cap.textContent = `${t.alt} (${at + 1} of ${all.length})`; };
all.forEach((b, i) => b.addEventListener('click', () => { show(i); box.showModal(); })); $('.b-prev').addEventListener('click', () => show(at - 1)); $('.b-next').addEventListener('click', () => show(at + 1)); box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
$('.more')?.addEventListener('click', e => { $$('.shots li[hidden]').forEach(l => { l.hidden = false; }); e.target.remove(); });
/* ---- Showing ---- */
form($('#ask'), [['name', filled, 'What’s your name?'], ['reach', reachable, 'Add a phone number or email so we can reach you.']], v => [`See you in the ${v.room.toLowerCase()}, ${v.name.split(' ')[0]}`, 'In the real version, this goes straight to our phones. Nothing was sent from this demo.']);
const w = await walk(root, D.walk, {rise: false}); $$('[data-go]').forEach(b => b.addEventListener('click', () => w.enter(D.walk.stops.findIndex(s => s.p === b.dataset.go)))); ready();
