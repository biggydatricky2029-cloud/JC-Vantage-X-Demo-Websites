// Via Piel: a five-page site made by custom/via-piel/site.mjs. Facts come from viapiel.com (product pages, FAQ and
// the shipping policy dated 2/27/26). Patch sizes come from the retail listings. Variant ids open the real Shopify checkout.
import pages from '../../custom/via-piel/site.mjs';
export {pages as page};
export const products = [
  {id: 'cool', name: 'Via Piel Cool', short: 'Cool', count: 10, price: 29.99, size: [3.25, 2.125], variant: 47135551750365, stock: true, line: 'The cooling one. Extra menthol for a feeling that moves when you do.', long: 'Nano-curcumin with extra menthol, for a refreshing cool that stays with you as you move. Ten patches.'},
  {id: 'xl', name: 'Via Piel XL', short: 'XL', count: 5, price: 34.49, size: [5, 3], variant: 47135551717597, stock: true, line: 'The big one. More than twice the size, for shoulders, back and thighs.', long: 'The same Golden Matrix in our biggest format, made for larger areas like your shoulders, back and thighs. Five patches.'},
  {id: 'std', name: 'Via Piel Original', short: 'Original', count: 10, price: 29.99, size: [3.25, 2.125], variant: 47135551652061, stock: false, line: 'The first one. Everyday nano-curcumin in a clean, simple patch.', long: 'Where it all started: nano-curcumin in the Golden Matrix, in a patch you can put on in seconds. Ten patches.'}
];
export const site = {
  slug: 'via-piel', name: 'Via Piel', cuisine: 'Nano-curcumin wellness patches', type: 'Online shop', area: 'San Diego', service: true, shop: true,
  tag: 'Peel it. Feel it. Stay unstoppable.', about: 'A wearable curcumin patch with a cooling menthol feel. Peel it, put it on clean skin, and wear it for up to 12 hours.', site: 'https://viapiel.com/',
  email: 'info@viapiel.com', phone: [['', '(619) 483-1569']], social: 'https://www.instagram.com/via_piel', amazon: 'https://www.amazon.com/dp/B0CZJHNKHY', products,
  menu: [['Patches', products.map(p => [p.name, p.line, p.price])]]
};
export const layout = {pal: ['#1b1524', '#f6eedf', '#f0b41a', '#261f30'], card: 'patch-film', title: ['Peel the golden patch']};
export const drawing = {};
