// On every El Rinconcito page: the switch between English and Spanish, and whether it's open
import {$$, D, openNow, store} from '../kit/kit.js';
const KEY = 'rinconcito-tongue', R = document.documentElement; export const es = () => R.lang === 'es', both = (en, sp) => es() ? sp : en;
const DAYS = {today: '', tomorrow: 'mañana ', Sunday: 'el domingo ', Monday: 'el lunes ', Tuesday: 'el martes ', Wednesday: 'el miércoles ', Thursday: 'el jueves ', Friday: 'el viernes ', Saturday: 'el sábado '};
const open = () => { if (!D.times) return; const {on, text} = openNow(D.times); $$('.open').forEach(o => { o.textContent = !es() ? text : on ? text.replace('Open now, until', 'Abierto, hasta las') : text.replace('Closed now. Opens ', 'Cerrado. Abre ').replace(/(tomorrow|\w+day) /, (_, d) => DAYS[d]).replace('at ', 'a las '); o.hidden = !text; o.dataset.on = on; }); };
const set = l => { R.lang = l; open(); dispatchEvent(new CustomEvent('tongue')); }; $$('[data-tongue]').forEach(b => b.addEventListener('click', () => { const l = es() ? 'en' : 'es'; store.set(KEY, l); set(l); })); if (store.get(KEY) === 'es') set('es'); else open(); setInterval(open, 60000);
