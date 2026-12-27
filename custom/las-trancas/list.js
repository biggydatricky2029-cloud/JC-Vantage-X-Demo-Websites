// Your order, kept in this browser so the menu and the Spanish page share it: {id: how many}
import {store} from '../kit/kit.js';
const KEY = 'las-trancas-order', heard = []; let list = store.get(KEY) ?? {};
export const order = () => list, total = () => Object.values(list).reduce((a, b) => a + b, 0), onChange = f => heard.push(f);
export const set = (id, n) => { list = {...list}; if (n > 0) list[id] = Math.min(n, 30); else delete list[id]; store.set(KEY, list); heard.forEach(f => f()); };
export const empty = () => { list = {}; store.set(KEY, list); heard.forEach(f => f()); };
addEventListener('storage', e => { if (e.key === KEY) { list = store.get(KEY) ?? {}; heard.forEach(f => f()); } });
