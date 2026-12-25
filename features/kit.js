// Small helpers shared by app.js and every feature.
export const $ = (q, el = document) => el.querySelector(q);
export const $$ = (q, el = document) => [...el.querySelectorAll(q)];
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// make('button', {class: 'btn', onclick: fn}, 'Label', childNode)
export const make = (tag, props = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('on')) el[k] = v;
    else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.filter(k => k != null));
  return el;
};
export const picture = (m, props = {}) => make('img', {src: m.src, alt: m.name, loading: 'lazy', decoding: 'async', ...props});
export const svg = (box, inner, label) => `<svg viewBox="${box}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${inner}</svg>`;
export const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
export const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
// The same "random" number for the same seed, so drawings don't jump around between redraws.
export const rnd = seed => { const x = Math.sin(seed * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

// Language switch. tr('Hello', 'Hola') returns the text for the current language.
let current = 'en';
const listeners = [];
export const lang = () => current;
export const tr = (en, es) => current === 'es' && es ? es : en;
export const onLang = fn => { listeners.push(fn); };
export const setLang = l => { current = l; listeners.forEach(fn => fn()); };

export const list = words => words.length < 2 ? words.join('') : words.slice(0, -1).join(', ') + tr(' and ', ' y ') + words.at(-1);
export const status = () => make('p', {class: 'say', role: 'status'});

// Buttons that switch on and off. Options: one (pick exactly one), max (most at once), on (indexes that start on).
export const chips = (names, {one = false, max = Infinity, on = [], label} = {}, change) => {
  const row = make('div', {class: 'chips', role: 'group', 'aria-label': label});
  const order = [...on];
  names.forEach((name, i) => row.append(make('button', {type: 'button', 'aria-pressed': String(on.includes(i)), onclick() {
    const at = order.indexOf(i);
    if (one) order.splice(0, order.length, i);
    else if (at >= 0) order.splice(at, 1);
    else { order.push(i); if (order.length > max) order.shift(); }
    $$('button', row).forEach((b, k) => b.setAttribute('aria-pressed', String(order.includes(k))));
    change([...order]);
  }}, name)));
  return row;
};
export const slider = (label, props, input) => {
  const out = make('output');
  // Named directly, because a label that also holds an output attaches to the output.
  const el = make('input', {type: 'range', 'aria-label': label, ...props, oninput() { input(+this.value, out); }});
  const wrap = make('label', {class: 'slide'}, make('span', {}, label, out), el);
  input(+el.value, out);
  return wrap;
};

// The time in Austin, wherever the visitor is.
export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const austin = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: 'America/Chicago', weekday: 'long', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23'}).formatToParts(new Date()).map(x => [x.type, x.value]));
  return {day: DAYS.indexOf(p.weekday), h: +p.hour, m: +p.minute, s: +p.second, mins: p.hour * 60 + +p.minute, year: +p.year, month: +p.month - 1, date: +p.day};
};
// 990 becomes "4:30 PM"
export const clock = m => { m = ((m % 1440) + 1440) % 1440; return `${Math.floor(m / 60) % 12 || 12}${m % 60 ? ':' + String(m % 60).padStart(2, '0') : ''} ${m >= 720 ? 'PM' : 'AM'}`; };
export const isOpen = (times, day, mins) => times?.find(([d, a, b]) => d === day && mins >= a && mins < b);

// Write a message into the contact form and take the visitor there.
export const sendToForm = text => {
  const box = $('#msg textarea');
  box.value = text;
  $('#contact').scrollIntoView({behavior: still ? 'auto' : 'smooth'});
  box.focus({preventScroll: true});
};
// A button that hands the current result to the contact form.
export const messageButton = (label, text) => make('button', {class: 'btn', type: 'button', onclick: () => sendToForm(text())}, label);

// Drag an element around its center. move(degreesChanged) runs while dragging, end() when it's let go.
// A tap without movement still reaches the buttons inside.
export const spinDrag = (el, move, end = () => {}) => {
  let from = null, last = 0, dragging = false;
  const angle = e => { const r = el.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  el.addEventListener('pointerdown', e => { from = [e.clientX, e.clientY]; last = angle(e); dragging = false; });
  el.addEventListener('pointermove', e => {
    if (!from) return;
    if (!dragging) {
      if (Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 6) return;
      dragging = true; el.setPointerCapture(e.pointerId);
    }
    const now = angle(e); let d = now - last;
    if (d > 180) d -= 360; else if (d < -180) d += 360;
    last = now; move(d);
  });
  const stop = () => { if (dragging) { end(); setTimeout(() => { dragging = false; }); } from = null; };
  el.addEventListener('pointerup', stop);
  el.addEventListener('pointercancel', stop);
  el.addEventListener('click', e => { if (dragging) { e.stopPropagation(); e.preventDefault(); } }, true);
};
