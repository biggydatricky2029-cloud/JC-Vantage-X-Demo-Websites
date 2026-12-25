// Chat Patta: a five-question final, graded in red pen. Whatever you answer, you end up with dinner.
import {make, status, money, still} from './kit.js';

// [question, [answer, comment, is it right, dish it points to]]
const TEST = [
  ['It’s 1 AM and your paper’s due at 8. You need:', [['Chai', 'Correct. Get two.', 1, 'Chai'], ['Butter chicken', 'Also correct. Good instincts.', 1, 'Butter Chicken'], ['Sleep', 'Interesting theory. No.', 0]]],
  ['Define “paratha taco.”', [['Chicken or lamb, in a paratha', 'Textbook answer.', 1, 'Paratha Taco, Chicken'], ['A typo', 'See the menu, page one.', 0], ['A yoga pose', 'Partial credit for creativity.', 0]]],
  ['How many samosas are enough?', [['One', 'Did you even study?', 0], ['Two', 'Getting warmer.', 0], ['There’s no such number', 'Yes! Somebody did the reading.', 1, 'Samosa Chaat']]],
  ['Rice, paratha, naan or garlic naan?', [['Rice', 'Acceptable.', 1], ['Paratha', 'Very good.', 1], ['Naan', 'A classic.', 1], ['Garlic naan', 'Extra credit.', 1]]],
  ['Which one of these is dessert?', [['Gulab jamun', 'Correct, and it’s $5.23.', 1, 'Gulab Jamun'], ['Chicken 65', 'We admire the confidence.', 0, 'Chicken 65'], ['The lamb burrito', 'Not technically. But who’s checking?', 0, 'Lamb Burrito']]]
];
const TICK = '<svg viewBox="0 0 40 34" aria-hidden="true"><path d="M4 18l11 12L36 4"/></svg>', CROSS = '<svg viewBox="0 0 40 34" aria-hidden="true"><path d="M8 4l24 26M32 4L8 30"/></svg>';

export default (root, {menu, cart}) => {
  let mine = []; const sheet = make('ol'), grade = make('div', {class: 'grade'}), out = status();
  const finish = () => {
    const right = mine.filter(m => m[2]).length, main = [mine[0], mine[4], mine[1]].map(m => m[3]).map(n => menu.find(x => x.name === n)).find(m => m && m.price > 6) ?? menu.find(m => m.name === 'Butter Chicken'), side = menu.find(m => m.name === (mine[0][3] === 'Chai' ? 'Chai' : 'Samosa')), both = +(main.price + side.price).toFixed(2);
    out.textContent = right === 5 ? 'Perfect score. Have you considered teaching?' : right >= 3 ? 'Solid work. See me after class, and bring garlic naan.' : right ? 'You’ll need tutoring. We’re open until 2.' : 'Zero out of five. That takes talent. Eat something.';
    grade.replaceChildren(make('span', {class: 'mark3', role: 'img', 'aria-label': `Your grade: ${['F', 'D', 'C', 'B', 'A', 'A plus'][right]}`}, ['F', 'D', 'C', 'B', 'A', 'A+'][right]), out, make('div', {class: 'btns'}, make('button', {class: 'btn', type: 'button', onclick() { [main, side].forEach(m => cart.add(m.name, {name: m.name, price: m.price, src: m.small})); out.textContent = 'Added to your order. Good luck with the paper.'; }}, `Order the ${main.name.toLowerCase().replace(', chicken', '')} and a ${side.name.toLowerCase()}, ${money(both)}`), make('button', {class: 'link', type: 'button', onclick() { start(); sheet.scrollIntoView({block: 'center', behavior: still ? 'auto' : 'smooth'}); }}, 'Retake it')));
  };
  const start = () => {
    mine = []; out.textContent = 'You may begin.'; grade.replaceChildren(out);
    sheet.replaceChildren(...TEST.map(([q, opts], i) => { const note = make('em', {role: 'status'}), row = make('div', {class: 'opts', role: 'group', 'aria-label': `Answers to question ${i + 1}`}, ...opts.map(o => make('button', {type: 'button', onclick() { mine[i] = o; [...row.children].forEach(b => { b.disabled = true; }); this.classList.add('mine'); note.innerHTML = o[2] ? TICK : CROSS; note.append(o[1]); const n = mine.filter(Boolean).length; if (n === TEST.length) finish(); else out.textContent = `${TEST.length - n} to go.`; }}, o[0]))); return make('li', {}, make('p', {}, q), row, note); }));
  };
  root.append(make('div', {class: 'top2'}, make('span', {}, 'Late Night Eating 101'), make('span', {}, 'Name: ______________'), make('span', {}, 'Time: way too late')), sheet, grade); start();
};
