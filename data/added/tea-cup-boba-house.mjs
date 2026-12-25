// Tea Cup Boba House: one very big cup, and photos floating up as bubbles.
const pearls = Array.from({length: 22}, (_, i) => { const r = i < 9 ? 0 : i < 17 ? 1 : 2, k = i - [0, 9, 17][r], x = 158 + k * (r === 2 ? 42 : 36) + r * 18 + (r === 2 ? 14 : 0), y = 628 - r * 36; return `<g class="prl" style="--d:${(-(i * 7 % 10) * .3).toFixed(1)}s"><circle cx="${x}" cy="${y}" r="20" fill="#2a1009"/><path d="M${x - 10} ${y - 8}q5-7 12-6" stroke="#8a5a45" stroke-width="5" fill="none" stroke-linecap="round"/></g>`; }).join('');

export const site = {
  slug: 'tea-cup-boba-house', name: 'Tea Cup Boba House', cuisine: 'Boba, smoothies, coffee', type: 'Boba shop', area: 'East Riverside',
  tag: 'Boba, slushes and smoothies. Your sugar, your ice, your call.',
  about: 'Pick your sugar, anywhere from none to 100%. Go light on the ice. Swap in almond, coconut or oat milk. We’ve got milk tea, fruit tea, slushes, smoothies and frappes at two shops, one on Riverside and one on Slaughter.',
  address: [['East Riverside', '1725 E Riverside Dr, Unit B, Austin, TX 78741'], ['Slaughter Lane', '709 E Slaughter Ln, Ste 201, Austin, TX']],
  phone: [['East Riverside', '(512) 565-8456'], ['Slaughter Lane', '(512) 276-2711']],
  order: ['https://www.doordash.com/store/tea-cup-boba-house-33833083/', 'Order on DoorDash'],
  hours: ['Daily: 11 AM – 9 PM'],
  note: 'Prices and hours are for the East Riverside shop.',
  menu: [
    ['Milk tea', [
      ['Brown sugar milk tea', '', [['Classic', 6.59], ['With black tea', 7.09]], '@tcbrown'],
      ['Thai milk tea', '', 6.59, '@tcthai'],
      ['Taro milk tea', '', 6.59, '@tctaro'],
      ['Creamy ube', '', 6.59, '@tcube'],
      ['Horchata', '', 6.59, '@tchor'],
      ['Oolong milk tea', '', 6.59, '@tcool']]],
    ['Fruity', [
      ['Wintermelon fruit tea', '', 6.15, '@tcwint'],
      ['Lychee green tea', '', [['Classic', 6.59], ['Lychee Lover', 7.39]], '@tclych'],
      ['Lemon green tea', 'Plain or with honey', 7.42, '@tclem'],
      ['Fruit slush', '', [['Most flavors', 6.42], ['Mango strawberry', 6.92]], '@tcslush'],
      ['Mango smoothie', '', 7.39, '@tcmango'],
      ['Banana smoothie', '', 7.39, '@tcban'],
      ['Strawberry smoothie', '', 7.39, '@tcstraw'],
      ['Mixed smoothies', 'Strawberry mango, strawberry banana or taro coco', 7.84, '@tcsm']]],
    ['Coffee and tea', [
      ['Tea Cup ice coffee', '', 6.59, '@tccof'],
      ['Frappes', 'Caramel, vanilla or hazelnut', 7.39, '@tcfrap'],
      ['Cookies coffee frappe', '', 7.84, '@tccook'],
      ['Classic brew', 'Jasmine, oolong or black', 5.62, '@tcjas']]]]
};
export const layout = {
  pal: ['#f8cfa3', '#2e160d', '#2e160d', '#ffe9d2', '#7d4fc4', '#ffffff', '#ff97b8', '#2e0a16'], font: 'DynaPuff|Urbanist', weight: 700,
  head: 'chips', band: 'none', menu: 'flow', about: 'statement', visit: 'cards', form: 'basic', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer', card: '@tchero',
  shots: [['@tchero', 'Four colorful boba drinks with bright straws'], ['@tcbrown', 'Milk tea with pearls at the bottom'], ['@tcstraw', 'A strawberry smoothie']], pics: [['@tcpair', 'Two boba drinks to go']],
  feature: 'boba', title: ['Shake up a boba'], lead: ['Pick a tea, set the sugar, then drag the cup around.'], link: ['Shake one up']
};
export const drawing = {
  art: `<svg class="cup" viewBox="0 0 600 700" aria-hidden="true"><path d="M344 8l34 6-44 250-34-6z" fill="#ff5f93"/><path d="M352 12l10 2-44 246-10-2z" fill="#ffb3cc"/><path d="M96 226h408l-42 420q-4 34-38 34H176q-34 0-38-34z" fill="#fff8"/><path d="M106 300q36-24 74 0t74 0 74 0 74 0 86-4l-34 346q-4 28-30 28H180q-28 0-30-28z" fill="#e2a878"/><path d="M106 300q36-24 74 0t74 0 74 0 74 0 86-4l-4 34q-40 18-82-4t-74 4-74-4-70 2z" fill="#f3cda6"/>${pearls}<path d="M96 226h408l-42 420q-4 34-38 34H176q-34 0-38-34z" fill="none" stroke="#fff" stroke-width="12"/><path d="M132 262l30 330" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".75"/><path d="M78 196h444q14 0 14 15t-14 15H78q-14 0-14-15t14-15z" fill="#fff"/><path d="M116 196q30-86 184-86t184 86z" fill="#fff7" stroke="#fff" stroke-width="10"/></svg>`,
  // A shelf of pearls
  edge: ['up', 176, 70, `${[22, 66, 110, 154].map(x => `<circle cx="${x}" cy="48" r="22" fill="#2a1009"/><path d="M${x - 10} 40q5-8 12-7" stroke="#8a5a45" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}${[0, 44, 88, 132, 176].map(x => `<circle cx="${x}" cy="24" r="22" fill="#3a1810"/><path d="M${x - 10} 16q5-8 12-7" stroke="#9a6a52" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}<path d="M0 60h176v10H0z" fill="var(--b)"/>`]
};
