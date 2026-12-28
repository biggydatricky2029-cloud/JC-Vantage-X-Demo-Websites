// What a guest is about to order. It stays in this browser, so every page can add to it.
import {D, money, store} from '../kit/kit.js';
import {desk, id, soldOut} from '../desk/apply.js';
const KEY = 'ben-and-lynns-ticket', SHORT = {classic: 'Classic', dipped: 'Classic, dipped', nuggets: 'Nuggets', fries: 'Fries', serve: 'Soft Serve', soda: 'Soda', beer: 'Local Beer', champagne: 'Champagne'}, base = k => k === 'dipped' ? 'classic' : k.split('.')[0];
export const known = k => D.prices[base(k)] && (!k.includes('.') || D.sauces.some(([s]) => k === `nuggets.${s}`)), out = k => soldOut(D.prices[base(k)][0]);
// The owner's price, if there's one. Nothing means "ask at the counter".
export const price = k => { const [name, was] = D.prices[base(k)], p = parseFloat(desk.dish[id(name)]?.p) || was; return p ? Math.round((p + (k === 'dipped' ? D.dunk : 0)) * 100) / 100 : 0; };
export const label = k => { const [a, s] = k.split('.'); return s ? `Nuggets with ${D.sauces.find(x => x[0] === s)[1]}` : SHORT[a]; };
export const lines = () => (store.get(KEY) ?? []).filter(l => Array.isArray(l) && known(l[0]) && l[1] > 0 && !out(l[0]));
export const change = (k, by) => { const L = lines(), i = L.findIndex(l => l[0] === k); if (i < 0) { if (by > 0) L.push([k, by]); } else { L[i][1] = Math.min(20, L[i][1] + by); if (L[i][1] < 1) L.splice(i, 1); } store.set(KEY, L); return L; };
export const empty = () => store.set(KEY, []);
export const total = L => Math.round(L.reduce((n, [k, c]) => n + price(k) * c, 0) * 100) / 100;
export {money};
