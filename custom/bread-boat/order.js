// What a guest has put on the table. It stays in this browser until they clear it. If the owner changes a price at the desk, it changes here too.
import {D, store} from '../kit/kit.js';
import {priceOf, soldOut} from '../desk/apply.js';
const KEY = 'bread-boat-table', all = () => (store.get(KEY) ?? []).filter(x => Array.isArray(x) && D.food[x[0]] && x[1] > 0);
export const known = k => !!D.food[k], out = k => soldOut(D.food[k].n), price = k => +String(priceOf(D.food[k].n, D.food[k].p)).replace(/[^\d.]/g, '');
export const lines = () => all().filter(([k]) => !out(k)), total = (l = lines()) => Math.round(l.reduce((s, [k, n]) => s + price(k) * n, 0) * 100) / 100;
export const change = (k, d) => { const l = all(), i = l.findIndex(x => x[0] === k); if (i < 0) { if (d > 0) l.push([k, Math.min(20, d)]); } else { l[i][1] = Math.min(20, l[i][1] + d); if (l[i][1] < 1) l.splice(i, 1); } store.set(KEY, l); };
export const empty = () => store.set(KEY, []);
