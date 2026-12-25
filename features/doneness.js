// Jeffrey's: choose a cut and how you'd like it cooked.
import {make, chips, clamp, money, messageButton, slider, status, svg} from './kit.js';

// Name, size, price, who it feeds, outline, marbling, bone behind the steak, bone or fat on top of it
const CUTS = [
  ['Tenderloin filet', '8 oz', 75, 'for one', 'M112 160q-8-72 62-88 62-12 108 22 42 36 20 92-24 48-104 48-80-2-86-74z', 'M160 118q18 22 6 48t14 40M214 100q-8 30 8 56t-6 52M262 118q12 24-2 46t8 34', '', ''],
  ['Bone-in strip', '24 oz, dry aged 32 days', 160, 'for two', 'M56 168q-2-56 74-68 104-14 200 6 60 16 52 66-10 46-84 50-106 8-188 0-50-8-54-54z', 'M130 124q22 20 12 44t24 36M196 116q10 28-6 50t14 46M262 118q-12 28 8 48t0 44M322 130q-16 18 2 38t-8 32', '<path d="M60 104q-30-8-34 18 0 10 8 16-6 34-2 58-10 8-6 20 8 20 34 10z" fill="#efe3cb"/>', '<path d="M116 108q104-16 212 6 34 8 46 30" fill="none" stroke="#eed9ae" stroke-width="13" stroke-linecap="round"/>'],
  ['Bone-in ribeye', '26 oz, dry aged 32 days', 175, 'for two', 'M52 158q-10-74 70-92 92-22 176 4 84 26 78 92-6 62-104 70-108 8-164-6-50-14-56-68z', 'M110 120q30 14 24 44t30 40M190 92q10 34-8 60t18 62M262 96q-14 30 10 52t0 58M322 118q-20 20 4 44t-8 40', '<path d="M330 92q44-60 70-34 10 14-12 26 22 14 6 30-22 16-52 4z" fill="#efe3cb"/>', '<path d="M92 184q40-30 88-14t96-12" fill="none" stroke="#eed9ae" stroke-width="9" stroke-linecap="round" opacity=".85"/>'],
  ['Porterhouse', '42 oz, dry aged 32 days', 225, 'for the table', 'M40 128q16-66 122-74 124-12 194 26 48 36 26 100-28 66-140 74-136 6-186-42-34-40-16-84z', 'M92 118q22 18 12 42t18 36M136 104q6 30-8 52t12 48M274 104q-10 30 8 54t-4 50M330 122q-16 22 2 46t-10 34', '', '<path d="M112 74q96-22 200 0 14 12 2 20-46-6-76-4-8 54-6 128 0 16-16 16t-14-16q2-74-6-128-36 0-82 6-16-10-2-22z" fill="#efe3cb" stroke="#c9b48c" stroke-width="3"/>']
];
const LEVELS = [['Rare', 'cool red center', '120 to 125°F', '#b3202b', 16], ['Medium rare', 'warm red center', '130 to 135°F', '#cc3f45', 26], ['Medium', 'warm pink center', '140 to 145°F', '#e0797a', 40], ['Medium well', 'a trace of pink', '150 to 155°F', '#cf9c8c', 56], ['Well done', 'no pink at all', '160°F and up', '#8d6450', 80]];

export default root => {
  let cut = 2, level = 1;
  const stage = make('div', {class: 'stage'}), out = status();
  const draw = () => {
    const [, center, temp, color, band] = LEVELS[level];
    // The cut side of the steak: dark crust, cooked band, then the center.
    const [, , , , shape, veins, behind, front] = CUTS[cut];
    const blur = clamp(band / 3, 6, 22);
    stage.innerHTML = svg('0 0 420 300', `<defs><clipPath id="cut"><path d="${shape}"/></clipPath><filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${blur}"/></filter></defs><ellipse cx="212" cy="262" rx="176" ry="16" fill="#0005"/>${behind}<path d="${shape}" fill="#2a130c" stroke="#2a130c" stroke-width="14" stroke-linejoin="round"/><g clip-path="url(#cut)"><path d="M0 0h420v300H0z" fill="#8d6450"/><path d="${shape}" fill="${color}" filter="url(#soft)" transform="translate(212 154) scale(${1 - band / 105}) translate(-212 -154)" class="center"/><path d="${veins}" fill="none" stroke="#f3d9c4" stroke-width="4.5" stroke-linecap="round" opacity=".55"/>${front}</g>`, `${CUTS[cut][0]}, ${LEVELS[level][0].toLowerCase()}`);
    out.replaceChildren(make('b', {}, `${CUTS[cut][0]}, ${LEVELS[level][0].toLowerCase()}`), ` ${center[0].toUpperCase() + center.slice(1)}, about ${temp}. ${CUTS[cut][1]}, ${CUTS[cut][3]}. ${money(CUTS[cut][2])}.`);
  };
  root.append(stage, make('div', {class: 'side'}, make('h3', {}, 'The cut'), chips(CUTS.map(c => c[0]), {one: true, on: [cut], label: 'Cut'}, ([i]) => { cut = i; draw(); }),
    slider('How would you like it?', {min: 0, max: 4, value: level}, (v, o) => { level = v; o.textContent = LEVELS[v][0]; draw(); }), out,
    messageButton('Reserve a table for it', () => `Good evening. I'd like to reserve a table. We're thinking about the ${CUTS[cut][0].toLowerCase()}, ${LEVELS[level][0].toLowerCase()}.`)));
};
