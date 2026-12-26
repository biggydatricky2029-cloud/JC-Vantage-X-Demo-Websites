// What the owner can print: the menu as it stands right now (prices from the desk, the special on top, nothing that ran out), and cards for the tables.
// The desk page carries it all in <script id="paper">, and each site sets the lettering with --p-show, --p-head, --p-text, --p-ink and --p-go.
import {priceOf, read, soldOut} from './apply.js';
import {drawing} from './qr.js';

const $ = s => document.querySelector(s), paper = JSON.parse($('#paper').textContent), pick = $('#d-set'), make = (tag, name, ...kids) => { const el = document.createElement(tag); if (name) el.className = name; el.append(...kids.filter(Boolean)); return el; };
const today = () => new Date().toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'}), MARK = {'gluten free': ['gf', 'gluten free'], vegetarian: ['v', 'vegetarian'], vegan: ['vg', 'vegan'], 'vegan option': ['vg option', '']};
// Comfortable type on one page if it fits, then the back of the page too. Nothing smaller than a guest can read by candlelight.
const PAGE = 9.75 * 96, TRY = [[1, 1, 11.4], [1, 2, 10.6], [1, 3, 10], [2, 2, 10.6], [2, 3, 9.4]].flatMap(([pages, n, least]) => [13, 12.2, 11.4, 10.6, 10, 9.4].filter(pt => pt >= least).map(pt => [pages, pt, n]));
export const sheet = async i => {
  const {name, note, groups} = paper.sets[i] ?? paper.sets[0], {special} = read(), used = new Set(); let star = false;
  const dish = ([n, about, was, key, marks]) => { if (soldOut(key ?? n)) return null; star ||= n.includes('*'); const price = was ? String(priceOf(key ?? n, was)) : '', tags = (marks ?? []).map(m => MARK[m] ?? [m, '']); tags.forEach(([k, full]) => full && used.add(`${k} ${full}`)); return make('li', '', make('b', '', n, tags.length && make('em', '', tags.map(t => t[0]).join(', '))), price && make('i', '', price), about && make('p', '', about)); };
  const cols = make('div', 'paper-cols', ...groups.map(([g, l]) => { const items = l.map(dish).filter(Boolean); return items.length ? make('section', '', g && make('h2', '', g.split('|')[0], g.includes('|') && make('small', '', g.split('|')[1])), make('ul', '', ...items)) : null; })), fine = [used.size && [...used].sort().join(', ') + '.', star && paper.star, paper.fine].filter(Boolean).join(' ');
  const el = make('div', 'paper-sheet', make('header', '', make('h1', '', paper.brand), name && make('p', 'paper-set', name), note && make('p', 'paper-note', note)), special.name && make('section', 'paper-special', make('small', '', 'Today only'), make('b', '', special.name), special.price && make('i', '', special.price), special.about && make('p', '', special.about)), cols, make('footer', '', fine && make('p', '', fine), make('p', '', `${paper.foot} Printed ${today()}.`)));
  document.body.append(el); el.classList.add('paper-try'); await lettering(el); const fit = TRY.find(([pages, pt, n]) => { el.style.setProperty('--pt', `${pt}pt`); el.style.setProperty('--n', n); roomy(el); return el.offsetHeight <= PAGE * (pages > 1 ? 1.9 : 1); }); if (!fit) { el.style.setProperty('--pt', '10pt'); el.style.setProperty('--n', 2); roomy(el); } el.classList.remove('paper-try'); el.dataset.fit = fit ? fit.join() : 'long'; return el;
};
// A long price goes under its dish instead of squeezing the name
const roomy = el => { const l = [...el.querySelectorAll('.paper-cols li')]; l.forEach(x => x.classList.remove('long')); const wide = l.filter(x => { const i = x.querySelector(':scope>i'); return i && i.offsetWidth > x.offsetWidth * .4; }); wide.forEach(x => x.classList.add('long')); };
// A sheet is measured with its own lettering, so that has to arrive first
const lettering = async el => { el.getBoundingClientRect(); await new Promise(r => requestAnimationFrame(() => setTimeout(r, 30))); await document.fonts.ready; };
// Four to a page. The code opens the menu at whatever address this site lives.
export const cards = async () => { const url = new URL(paper.card[0], location.href).href, el = make('div', 'paper-sheet paper-cards', ...[0, 1, 2, 3].map(() => make('div', 'paper-card', make('h1', '', paper.brand), drawing(url), make('p', 'paper-set', paper.card[1]), make('p', 'paper-note', paper.card[2])))); el.dataset.url = url; document.body.append(el); el.classList.add('paper-try'); await lettering(el); el.classList.remove('paper-try'); return el; };
const tidy = () => { document.documentElement.classList.remove('paper-on'); document.querySelectorAll('.paper-sheet').forEach(x => x.remove()); }, print = async what => { await new Promise(r => setTimeout(r, 120)); tidy(); await what(); document.documentElement.classList.add('paper-on'); window.print(); }; addEventListener('afterprint', tidy);
$('#d-print').addEventListener('click', () => print(() => sheet(+(pick?.value ?? 0)))); $('#d-cards').addEventListener('click', () => print(cards));
$('#d-code').append(drawing(new URL(paper.card[0], location.href).href));
