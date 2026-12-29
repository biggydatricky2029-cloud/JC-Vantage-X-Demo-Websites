// TOWNES, Bee Cave. The pages: custom/townes/site.mjs. Facts: custom/townes/homes.mjs
// Facts, photos and client letters come from the firm's own website, December 2026.
import page from '../../custom/townes/site.mjs';
import {HOMES} from '../../custom/townes/homes.mjs';
export {page};
const lake = HOMES[0], usd = h => h.price ? '$' + h.price.toLocaleString('en-US') : 'Call for the price';
export const site = {
  slug: 'townes', name: 'Townes', cuisine: 'Homes and ranch land from Austin to the Hill Country', type: 'Real estate', service: true, estate: true, area: 'Bee Cave', tag: 'Nothing gets past Stacey',
  about: 'The broker is also a crime scene investigator, so you search a house with her lamp. Plan a home on seven acres and move the sun over it, or describe a place and watch it get sketched.',
  poster: '/photos/townes/model-harbor.webp', enter: ['Search the house', '/sites/townes/690-cielo-springs/'],
  tours: [['Walk through a home', [{name: `${lake.name}, ${lake.city}`, short: '1501 Ridge Harbor', cuisine: `${usd(lake)}, under contract. 3 beds near the lake`, url: `/sites/townes/${lake.slug}/`, img: '/photos/townes/model-harbor-s.webp', feature: `${lake.stops.length} rooms and views`, float: true}]]],
  address: [], phone: [['Office', '(512) 650-6364']], order: [], social: [], hours: [],
  menu: [['Homes', HOMES.filter(h => !h.land).map(h => [h.name, `${h.city}. ${h.size}`, null])], ['Land', HOMES.filter(h => h.land).map(h => [h.name, `${h.city}. ${h.acres} acres`, null])], ['Services', [['Luxury homes', 'buying and selling', null], ['Ranches and land', 'Hill Country acreage', null], ['Relocation', 'moving to Austin', null]]]]
};
export const layout = {pal: ['#e8ecef', '#0a1118', '#ffc61a', '#f6f4ef'], card: 'card', title: ['Nothing gets past Stacey', 'Townes']};
export const drawing = {};
