// The front page: dipping the sandwich, what that does to the price and the headline, and the sandwich coming apart as you scroll
import {$, D, austin, calm, clamp, money, ready, run} from '../kit/kit.js';
import {price} from './ticket.js';
import {counter} from './dunk.js';
const hero = $('.hero'), dip = $('#dip'), cost = $('#cost'), take = $('#take'), how = $('#how'), h1 = $('.hero h1'); let table, wet = false, shown = price('classic'), stop = () => {};
const count = to => { stop(); const from = shown; stop = run(700, k => { shown = Math.round((from + (to - from) * k) * 100) / 100; cost.textContent = money(shown); }); }, words = () => { dip.innerHTML = wet ? 'Undip it' : `Dip it in YamYum <i>+${money(D.dunk)}</i>`; take.hidden = how.hidden = !wet; };
const dunked = on => { wet = on; hero.classList.toggle('wet', on); count(price(on ? 'dipped' : 'classic')); words(); };
const {date} = austin();
Promise.race([document.fonts.load('40px "Permanent Marker"').catch(() => {}), new Promise(r => setTimeout(r, 1500))]).then(() => counter($('#counter'), {date: `${date.getUTCMonth() + 1}/${date.getUTCDate()}`, dunked, busy: b => { dip.disabled = b; if (b) hero.classList.add('used'); }, room: () => h1.offsetTop + h1.offsetHeight * (innerWidth < 821 ? .93 : .88)})).then(t => { table = window.table = t; ready(); }).catch(() => { hero.classList.add('used'); dip.addEventListener('click', () => dunked(!wet)); ready(); });
cost.textContent = money(shown); words();
dip.addEventListener('click', () => { if (!table) return; hero.classList.add('used'); wet ? table.reset() : table.play(); });
$('#counter').addEventListener('pointerdown', () => { if (table && matchMedia('(hover:hover)').matches) hero.classList.add('used'); });
addEventListener('desk', () => { shown = price(wet ? 'dipped' : 'classic'); cost.textContent = money(shown); });
const stack = $('#stack'), apart = () => { const r = stack.getBoundingClientRect(); stack.style.setProperty('--k', calm ? 1 : clamp((innerHeight * .92 - r.top) / (innerHeight * .62)).toFixed(3)); }; addEventListener('scroll', apart, {passive: true}); addEventListener('resize', apart); apart();
