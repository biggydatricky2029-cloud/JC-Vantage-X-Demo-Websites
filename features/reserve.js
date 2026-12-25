// Sammie's: plan a table. Times come from the restaurant's real hours for that day.
import {make, austin, chips, clock, messageButton, status, svg} from './kit.js';

export default (root, {times}) => {
  const n = austin(), days = Array.from({length: 10}, (_, i) => new Date(n.year, n.month, n.date + i + 1));
  let day = 0, party = 2, time;
  const stage = make('div', {class: 'stage'}), out = status(), slots = make('div'), count = make('b');
  const long = d => d.toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric'});
  const draw = () => {
    count.textContent = party;
    // Seats are spread evenly around the table.
    const R = 108 + party * 3, seats = Array.from({length: party}, (_, i) => { const a = i * 360 / party; return `<g class="pop" style="--d:${i * 30}ms" transform="rotate(${a} 200 200)"><g><rect x="172" y="${200 - R - 34}" width="56" height="46" rx="18" fill="var(--a)"/></g></g>`; }).join('');
    stage.innerHTML = svg('0 0 400 400', `<defs><pattern id="cloth" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M0 0h40v40H0z" fill="#fff"/><path d="M0 0h20v20H0zM20 20h20v20H20z" fill="#f3b5b0"/></pattern></defs><g transform="translate(200 200) scale(${190 / (R + 36)}) translate(-200 -200)">${seats}<circle cx="200" cy="206" r="${R}" fill="#0002"/><circle cx="200" cy="200" r="${R}" fill="url(#cloth)" stroke="#d3122e" stroke-width="6"/>${Array.from({length: party}, (_, i) => { const a = i * 360 / party; return `<g transform="rotate(${a} 200 200) translate(200 ${200 - R + 38})"><circle r="25" fill="#fff" stroke="#d9c6be" stroke-width="3"/><circle r="16" fill="#f4d181"/><path d="M-13-3q13-13 26 0M-14 4q14 13 28 0M-8-12q9 5 16 0M-6 13q7-6 13-1" fill="none" stroke="#d9a441" stroke-width="2.5" stroke-linecap="round"/><path d="M-9 1q2-10 10-8t8 8-9 8-9-8z" fill="#c8261d"/><circle cx="-3" cy="-1" r="4.500" fill="#7d3318"/><circle cx="4" cy="3" r="4.500" fill="#7d3318"/><path d="M-34-13v26M34-13v26" stroke="#8d7d78" stroke-width="3.500" stroke-linecap="round"/></g>`; }).join('')}<g class="candle"><circle cx="200" cy="200" r="34" fill="#ffd98a" opacity=".45"/><rect x="190" y="190" width="20" height="26" rx="4" fill="#c8102e"/><path d="M200 160q12 14 0 28-12-14 0-28" fill="#ffb52e"/></g></g>`, `A table for ${party}`);
    out.textContent = `Table for ${party}, ${long(days[day])} at ${clock(time)}.`;
  };
  const hours = () => {
    const [, a, b] = times.find(([d]) => d === days[day].getDay());
    // Dinner seatings run from an hour after opening until 90 minutes before close.
    const list = Array.from({length: 7}, (_, i) => Math.round((Math.max(a, 1020) + 30 + i * (b - 120 - Math.max(a, 1020)) / 6) / 15) * 15);
    const best = list.reduce((x, t, i) => Math.abs(t - (time ?? 1155)) < Math.abs(list[x] - (time ?? 1155)) ? i : x, 0);
    time = list[best];
    slots.replaceChildren(chips(list.map(clock), {one: true, on: [best], label: 'Time'}, ([i]) => { time = list[i]; draw(); }));
    draw();
  };
  const step = d => () => { party = Math.min(10, Math.max(1, party + d)); draw(); };
  root.append(stage, make('div', {class: 'side'}, make('h3', {}, 'Which night?'), chips(days.map(d => d.toLocaleDateString('en-US', {weekday: 'short', day: 'numeric'})), {one: true, on: [0], label: 'Day'}, ([i]) => { day = i; hours(); }), make('h3', {}, 'What time?'), slots, make('h3', {}, 'How many of you?'), make('span', {class: 'num'}, make('button', {type: 'button', 'aria-label': 'Fewer guests', onclick: step(-1)}, '−'), count, make('button', {type: 'button', 'aria-label': 'More guests', onclick: step(1)}, '+')), out, messageButton('Ask for this table', () => `Hi! I'd like a table for ${party} on ${long(days[day])} at ${clock(time)}.`)));
  hours();
};
