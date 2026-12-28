// What a guest is about to order, and how to say it: in English, in Spanish, and slowly. It stays in this browser, so every page can add to it.
import {D, store} from '../kit/kit.js';
import {desk, id, soldOut} from '../desk/apply.js';
const KEY = 'oye-taquito-order';
// key: [dish it's priced from, which price, what the list calls it, English one and many, Spanish one and many, how that sounds, is it "una"]
const MEAT = {beef: ['beef', 'de res', 'deh RESS'], pastor: ['al pastor', 'de pastor', 'deh pahs-TOR']}, two = (k, dish, at, name, en, es, so, una) => Object.entries(MEAT).map(([m, [e, s, p]]) => [`${k}.${m}`, [dish, at, `${name}, ${e}`, en.map(x => x.replace('*', e)), es.map(x => `${x} ${s}`), so.map(x => `${x} ${p}`), una]]);
const AGUA = {lime: ['limón', 'lee-MOHN'], watermelon: ['sandía', 'sahn-DEE-ah'], cantaloupe: ['melón', 'meh-LOHN'], pineapple: ['piña', 'PEE-nyah'], horchata: ['horchata', 'or-CHAH-tah']};
export const SAY = Object.fromEntries([
  ...two('mini', 'mini', 0, 'Taquito', ['* taquito', '* taquitos'], ['taquito', 'taquitos'], ['tah-KEE-toh', 'tah-KEE-tohs'], 0),
  ...two('six', 'mini', 1, 'Six taquitos', ['order of six * taquitos', 'orders of six * taquitos'], ['orden de seis taquitos', 'órdenes de seis taquitos'], ['OR-den deh sayss tah-KEE-tohs', 'OR-deh-ness deh sayss tah-KEE-tohs'], 1),
  ['pirata', ['pirata', 0, 'Pirata', ['pirata', 'piratas'], ['taco pirata', 'tacos pirata'], ['TAH-koh pee-RAH-tah', 'TAH-kohs pee-RAH-tah'], 0]],
  ...two('quesa', 'quesa', 0, 'Quesa taco', ['* quesa taco', '* quesa tacos'], ['quesa taco', 'quesa tacos'], ['KEH-sah TAH-koh', 'KEH-sah TAH-kohs'], 0),
  ['gringa', ['gringa', 0, 'Gringa', ['gringa', 'gringas'], ['gringa', 'gringas'], ['GREEN-gah', 'GREEN-gahs'], 1]],
  ['campechano', ['campechano', 0, 'Campechano', ['campechano', 'campechanos'], ['campechano', 'campechanos'], ['kahm-peh-CHAH-noh', 'kahm-peh-CHAH-nohs'], 0]],
  ['tostada', ['tostada', 0, 'Beef tostada', ['beef tostada', 'beef tostadas'], ['tostada de res', 'tostadas de res'], ['tohs-TAH-dah deh RESS', 'tohs-TAH-dahs deh RESS'], 1]],
  ['tostadas3', ['tostada', 1, 'Three beef tostadas', ['order of three beef tostadas', 'orders of three beef tostadas'], ['orden de tres tostadas de res', 'órdenes de tres tostadas de res'], ['OR-den deh trehs tohs-TAH-dahs deh RESS', 'OR-deh-ness deh trehs tohs-TAH-dahs deh RESS'], 1]],
  ['sope', ['sope', 0, 'Sope', ['sope', 'sopes'], ['sope', 'sopes'], ['SOH-peh', 'SOH-pehs'], 0]],
  ['sopes', ['sope', 1, 'An order of sopes', ['order of sopes', 'orders of sopes'], ['orden de sopes', 'órdenes de sopes'], ['OR-den deh SOH-pehs', 'OR-deh-ness deh SOH-pehs'], 1]],
  ...two('quesadilla', 'quesadilla', 0, 'Quesadilla', ['* quesadilla', '* quesadillas'], ['quesadilla', 'quesadillas'], ['keh-sah-DEE-yah', 'keh-sah-DEE-yahs'], 1),
  ['suprema', ['suprema', 0, 'Quesadilla suprema', ['quesadilla suprema', 'quesadilla supremas'], ['quesadilla suprema', 'quesadillas supremas'], ['keh-sah-DEE-yah soo-PREH-mah', 'keh-sah-DEE-yahs soo-PREH-mahs'], 1]],
  ['charros', ['charros', 0, 'Frijoles charros', ['side of charro beans', 'sides of charro beans'], ['orden de frijoles charros', 'órdenes de frijoles charros'], ['OR-den deh free-HOH-less CHAH-rrohs', 'OR-deh-ness deh free-HOH-less CHAH-rrohs'], 1]],
  ['especiales', ['especiales', 0, 'Frijoles especiales', ['side of frijoles especiales', 'sides of frijoles especiales'], ['orden de frijoles especiales', 'órdenes de frijoles especiales'], ['OR-den deh free-HOH-less ess-peh-SYAH-less', 'OR-deh-ness deh free-HOH-less ess-peh-SYAH-less'], 1]],
  ['tostaditas', ['tostaditas', 0, 'Tostaditas', ['side of tostaditas', 'sides of tostaditas'], ['orden de tostaditas', 'órdenes de tostaditas'], ['OR-den deh tohs-tah-DEE-tahs', 'OR-deh-ness deh tohs-tah-DEE-tahs'], 1]],
  ...Object.entries(AGUA).map(([k, [s, p]]) => [`agua.${k}`, ['agua', 0, k === 'horchata' ? 'Horchata' : `Agua fresca, ${k}`, k === 'horchata' ? ['horchata', 'horchatas'] : [`${k} agua fresca`, `${k} aguas frescas`], [`agua de ${s}`, `aguas de ${s}`], [`AH-gwah deh ${p}`, `AH-gwahs deh ${p}`], 0]]),
  ['soda.apple', ['soda', 0, 'Joya, apple', ['apple Joya', 'apple Joyas'], ['Joya de manzana', 'Joyas de manzana'], ['HOH-yah deh mahn-SAH-nah', 'HOH-yahs deh mahn-SAH-nah'], 1]],
  ['soda.punch', ['soda', 0, 'Joya, fruit punch', ['fruit punch Joya', 'fruit punch Joyas'], ['Joya de ponche', 'Joyas de ponche'], ['HOH-yah deh POHN-cheh', 'HOH-yahs deh POHN-cheh'], 1]],
  ['soda.coke', ['soda', 1, 'Mexican Coke', ['Mexican Coke', 'Mexican Cokes'], ['Coca mexicana', 'Cocas mexicanas'], ['KOH-kah meh-hee-KAH-nah', 'KOH-kahs meh-hee-KAH-nahs'], 1]],
  ['soda.topo', ['soda', 2, 'Topo Chico', ['Topo Chico', 'Topo Chicos'], ['Topo Chico', 'Topo Chicos'], ['TOH-poh CHEE-koh', 'TOH-poh CHEE-kohs'], 0]],
  ['soda.can', ['soda', 3, 'Canned soda', ['can of soda', 'cans of soda'], ['soda en lata', 'sodas en lata'], ['SOH-dah ehn LAH-tah', 'SOH-dahs ehn LAH-tah'], 1]],
  ['soda.water', ['soda', 4, 'Water', ['bottle of water', 'bottles of water'], ['botella de agua', 'botellas de agua'], ['boh-TEH-yah deh AH-gwah', 'boh-TEH-yahs deh AH-gwah'], 1]]
]);
const EN = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'], ES = ['', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte'], SO = ['', 'oon', 'dohs', 'trehs', 'KWAH-troh', 'SEEN-koh', 'sayss', 'SYEH-teh', 'OH-choh', 'NWEH-veh', 'dyess', 'OHN-seh', 'DOH-seh', 'TREH-seh', 'kah-TOR-seh', 'KEEN-seh', 'dyeh-see-SAYSS', 'dyeh-see-SYEH-teh', 'dyeh-SYOH-choh', 'dyeh-see-NWEH-veh', 'VAYN-teh'];
const dish = k => D.dishes[SAY[k][0]], list = P => P.length < 2 ? P : [...P.slice(0, -1).map((p, i) => i === P.length - 2 ? p : p + ','), P.at(-1)];
export const known = k => !!SAY[k], out = k => soldOut(dish(k)[0]), name = k => SAY[k][2];
// The owner can change a dish's price. When it has several, they're written like "One 2.75, Six 17".
export const price = k => { const [n, P] = dish(k), at = SAY[k][1], p = desk.dish[id(n)]?.p, all = p ? [...p.matchAll(/\d+(?:\.\d+)?/g)].map(m => +m[0]) : []; return all.length === P.length ? all[at] : P[at]; };
export const lines = () => (store.get(KEY) ?? []).filter(l => Array.isArray(l) && known(l[0]) && l[1] > 0 && !out(l[0]));
export const change = (k, by) => { const L = lines(), i = L.findIndex(l => l[0] === k); if (i < 0) { if (by > 0) L.push([k, by]); } else { L[i][1] = Math.min(20, L[i][1] + by); if (L[i][1] < 1) L.splice(i, 1); } store.set(KEY, L); return L; };
export const empty = () => store.set(KEY, []), total = L => Math.round(L.reduce((n, [k, c]) => n + price(k) * c, 0) * 100) / 100, count = L => L.reduce((n, l) => n + l[1], 0);
// The order as pieces to say one after another: [what to say, how it sounds]
export const phrase = (L, es) => {
  const P = L.map(([k, c]) => { const [, , , e, s, so, una] = SAY[k], many = c > 1 ? 1 : 0; return es ? [`${c === 1 && una ? 'una' : ES[c]} ${s[many]}`, `${c === 1 && una ? 'OO-nah' : SO[c]} ${so[many]}`] : [`${c === 1 ? /^[aeiou]/i.test(e[0]) && !/^one/.test(e[0]) ? 'an' : 'a' : EN[c]} ${e[many]}`, '']; }), said = list(P.map(p => p[0]));
  const mid = said.map((t, i) => [i && i === said.length - 1 ? `${es ? 'y' : 'and'} ${t}` : t, i && i === said.length - 1 ? `ee ${P[i][1]}` : P[i][1]]);
  return es ? [['¡Hola!', 'OH-lah'], ['¿Me da', 'meh dah'], ...mid.map(([t, s], i) => [i === mid.length - 1 ? t + ',' : t, s]), ['por favor?', 'por fah-VOR']] : [['Hi!', ''], ['Could I get', ''], ...mid.map(([t], i) => [i === mid.length - 1 ? t + ',' : t, '']), ['please?', '']];
};
