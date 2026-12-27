// The owner's desk, on every page of a site that has one: puts the owner's changes on the page.
// Changes are kept in this browser, because this is a demo. <html data-desk="slug"> says whose they are, and
// data-desk-note says what the owner's note goes under, when that isn't the header.
const KEY = `desk-${document.documentElement.dataset.desk}`, $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const id = n => n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const read = () => { try { return {note: '', special: {}, dish: {}, ...JSON.parse(localStorage.getItem(KEY))}; } catch { return {note: '', special: {}, dish: {}}; } };
// Other tabs hear about a change by themselves. This one has to be told.
export const write = state => { try { localStorage.setItem(KEY, JSON.stringify(state)); desk = read(); return true; } catch { return false; } };
export let desk = read();
const key = el => el.dataset.deskId ?? id(el.dataset.dish);
export const soldOut = name => !!desk.dish[id(name)]?.out, priceOf = (name, was) => desk.dish[id(name)]?.p ? String(was).replace(/\d[\d,.]*/, desk.dish[id(name)].p) : was;
export const apply = () => {
  desk = read();
  // A note under the header
  let n = document.querySelector('.desk-note'); if (desk.note && !document.querySelector('.desk')) { if (!n) { n = document.createElement('p'); n.className = 'desk-note'; n.setAttribute('role', 'status'); document.querySelector(document.documentElement.dataset.deskNote ?? 'body > header').after(n); } n.textContent = desk.note; } else n?.remove();
  // Prices, and dishes that have run out
  for (const el of $$('[data-dish]')) { const c = desk.dish[key(el)], p = el.querySelector('[data-price]'); el.toggleAttribute('data-sold', !!c?.out); if (!p) continue; p.dataset.was ??= p.innerHTML; if (c?.out) p.textContent = 'Sold out'; else if (c?.p && !/\d/.test(p.dataset.was)) p.textContent = '$' + c.p.replace(/[^\d.,]/g, ''); /* it had no price before */ else if (c?.p) p.innerHTML = p.dataset.was.replace(/\d[\d,.]*/, c.p.replace(/[^\d.,]/g, '')); else p.innerHTML = p.dataset.was; }
  // The special
  const s = desk.special, on = !!s.name; for (const box of $$('[data-special]')) { box.hidden = !on; for (const k of ['name', 'about', 'price']) $$(`[data-s=${k}]`, box).forEach(x => { x.textContent = k === 'price' && s.price ? `${x.dataset.sign ?? ''}${s.price}` : s[k] ?? ''; x.hidden = !s[k]; }); $$('[data-s=photo]', box).forEach(x => { const ok = /^data:image\//.test(s.photo ?? ''); (x.closest('[data-frame]') ?? x).hidden = !ok; if (ok) x.src = s.photo; else x.removeAttribute('src'); }); }
  dispatchEvent(new CustomEvent('desk', {detail: desk}));
};
addEventListener('storage', e => { if (e.key === KEY || e.key === null) apply(); });
// The desk can ask its preview to go to a dish. Sites with tabs open the right one when they hear "desk-show".
// Only this window scrolls: scrollIntoView would drag the desk around it, too
const to = el => { const r = el.getBoundingClientRect(); scrollTo(0, scrollY + r.top - Math.max(70, (innerHeight - r.height) / 2)); };
addEventListener('message', e => { if (e.origin !== location.origin || typeof e.data?.deskShow !== 'string') return; if (e.data.deskShow === ':special') { const s = $$('[data-special]').find(x => x.offsetParent); if (s) to(s); return; } if (e.data.deskShow === ':top') { scrollTo(0, 0); return; } const el = $$('[data-dish]').find(x => key(x) === e.data.deskShow); if (!el) { dispatchEvent(new CustomEvent('desk-find', {detail: e.data.deskShow})); return; } el.dispatchEvent(new CustomEvent('desk-show', {bubbles: true})); requestAnimationFrame(() => { to(el); el.animate?.([{outline: '3px solid currentColor', outlineOffset: '6px'}, {outline: '3px solid transparent', outlineOffset: '12px'}], {duration: 900, easing: 'ease-out'}); }); });
apply();
