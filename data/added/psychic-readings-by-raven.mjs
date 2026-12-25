// Psychic Readings by Raven: six hand-drawn cards, a raven, and a tray of sand to draw in.
const D = '#120b20', G = '#d8b15a', T = '#3ec6b5', C = '#f4e9cf', M = '#c4568f';
const moon = (x, y, r) => `<path d="M${x + r * .5} ${y - r}A${r} ${r} 0 1 0 ${x + r * .5} ${y + r} ${r * .8} ${r * .8} 0 1 1 ${x + r * .5} ${y - r}z" fill="${G}"/>`;
const spark = (x, y, r, c = G) => `<path d="M${x} ${y - r}q${r * .12} ${r * .88} ${r} ${r}-${r * .88} ${r * .12}-${r} ${r}-${r * .12}-${r * .88}-${r}-${r} ${r * .88}-${r * .12} ${r}-${r}z" fill="${c}"/>`;
const feather = (x, y, a, s, c) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C-26-40-30-110-8-190 4-214 14-200 20-176 34-104 24-34 0 0z" fill="${c}"/><path d="M0 26Q-4-90 6-194" fill="none" stroke="#ffffff40" stroke-width="3"/><path d="M-18-70l16 18M-20-104l20 22M22-92L4-70M24-126L6-104" stroke="${D}" stroke-width="3"/></g>`;

export const site = {
  slug: 'psychic-readings-by-raven', name: 'Psychic Readings by Raven', cuisine: 'Palm, tarot and sand readings', type: 'Psychic', area: 'Austin', service: true,
  tag: 'Palms, cards, crystals and sand. Ask what you came to ask.',
  about: 'I’ve been reading for people since 2003. Most of them want to know about love, work or family, and most of them already half know the answer. I read palms and tarot, crystals and angel cards. I also read sand, which is the one people haven’t tried. If you’d rather just feel lighter, I do chakra alignment with an aura cleansing.',
  who: 'About me',
  phone: [['', '(512) 676-9860']],
  note: 'Readings are by appointment. Call to book yours.',
  drawn: true,
  menu: [
    ['Readings', [
      ['Palm reading', '', '', 'palm'],
      ['Tarot card reading', '', '', 'cards'],
      ['Crystal reading', '', '', 'crystal'],
      ['Angel card reading', '', '', 'angel'],
      ['Sand reading', 'The one people haven’t tried', '', 'sand']]],
    ['Energy work', [
      ['Chakra alignment', 'With aura cleansing', '', 'chakra']]]]
};
export const layout = {
  pal: [D, C, G, D, '#22143d', C, T, '#06201d'], font: 'Cinzel Decorative|Spectral', weight: 700,
  head: 'mid', band: 'none', menu: 'foil', about: 'overlap', visit: 'big', form: 'quote', foot: 'seal', flow: ['menu', 'try', 'about', 'visit'],
  h1: ['Psychic Readings', 'by Raven'], shots: [['@prav', 'A raven in profile with its beak open']], card: 'cards', pics: [['@prsan', 'Wind-smoothed sand under a clear sky']],
  feature: 'sand', title: ['Draw in the sand'], lead: ['Don’t think about it. Just put your finger down and move.'], link: ['Draw in the sand']
};
export const drawing = {
  scene: `<svg class="sky3" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Array.from({length: 90}, (_, i) => { const a = Math.sin(i * 91.7) * 43758.5, b = Math.sin(i * 47.3 + 3) * 24634.6; return `<circle cx="${((a - Math.floor(a)) * 1440).toFixed(0)}" cy="${((b - Math.floor(b)) * 820).toFixed(0)}" r="${1 + i % 4 * .8}" fill="${G}" opacity="${.3 + (i % 5) * .14}"/>`; }).join('')}${spark(620, 90, 16, T)}${spark(690, 700, 26)}${spark(1340, 170, 24)}${spark(1290, 640, 16, M)}</svg>`,
  art: `<svg class="moon3" viewBox="-300 -300 600 600" aria-hidden="true"><circle r="292" fill="none" stroke="${G}" stroke-width="3"/><g class="wheel3"><circle r="262" fill="none" stroke="${G}" stroke-width="2" stroke-dasharray="3 14"/>${Array.from({length: 12}, (_, i) => `<g transform="rotate(${i * 30})">${i % 2 ? spark(0, -262, 15) : `<circle cy="-262" r="8" fill="${T}"/>`}</g>`).join('')}</g></svg><svg class="plume" viewBox="-260 -230 520 330" aria-hidden="true">${feather(-150, 70, -58, 1, '#2d5d6b')}${feather(-96, 82, -34, 1.050, '#3b2c78')}${feather(-34, 88, -12, 1.100, '#1e6e78')}${feather(34, 88, 12, 1.100, '#5a2f7e')}${feather(96, 82, 34, 1.050, '#1f5470')}${feather(150, 70, 58, 1, '#443087')}</svg>`,
  seal: `<g transform="translate(100 100)"><path d="M14-42A42 42 0 1 0 14 42 34 34 0 1 1 14-42z" style="fill:${G}"/><path d="M30-14q2 13 15 15-13 2-15 15-2-13-15-15 13-2 15-15z" style="fill:${T}"/></g>`,
  edge: ['up', 200, 54, `<path d="M0 54C40 54 40 10 100 10S160 54 200 54z" fill="#22143d"/><path d="M0 54C40 54 40 10 100 10S160 54 200 54" fill="none" stroke="${G}" stroke-width="3"/>${moon(96, 34, 12)}<circle cx="6" cy="44" r="3" fill="${G}"/><circle cx="194" cy="44" r="3" fill="${G}"/>`]
};
