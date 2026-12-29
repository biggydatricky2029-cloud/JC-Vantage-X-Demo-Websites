// Floyd Real Estate, Austin. The pages: custom/floyd-real-estate/site.mjs. Facts: custom/floyd-real-estate/homes.mjs
// Facts, photos and client letters come from the firm's own website, December 2026.
import page from '../../custom/floyd-real-estate/site.mjs';
import {HOMES} from '../../custom/floyd-real-estate/homes.mjs';
export {page};
const mill = HOMES[0];
export const site = {
  slug: 'floyd-real-estate', name: 'Floyd Real Estate', cuisine: 'Agents who are also attorneys', type: 'Real estate', service: true, estate: true, area: 'Austin', tag: 'Your agent is also an attorney',
  about: 'Drag a magnifying glass over a home contract and it turns into plain English. Lay out every deadline from the day you signed, and walk through a house they sold in Allandale.',
  poster: '/photos/floyd-real-estate/model-millway.webp', enter: ['Walk into a house', '/sites/floyd-real-estate/8506-millway/?at=04'],
  tours: [['Walk through a home', [{name: mill.name, short: '8506 Millway', cuisine: `${'$' + mill.price.toLocaleString('en-US')}, sold. ${mill.beds} beds in ${mill.area}`, url: `/sites/floyd-real-estate/${mill.slug}/`, img: '/photos/floyd-real-estate/model-millway-s.webp', feature: `${mill.stops.length} rooms and views`, float: true}]]],
  address: [], phone: [['Office', '(512) 917-2939']], order: [], social: [], hours: [],
  menu: [['Properties', HOMES.map(h => [h.name, `${h.area}. ${h.line}`, null])], ['Services', [['Buying', 'a home', null], ['Selling', 'a home', null], ['Investing', 'rental and long-term property', null], ['Real estate attorneys', 'Austin', null]]]]
};
export const layout = {pal: ['#fff1a0', '#0a205a', '#c2342a', '#fffdf6'], card: 'card', title: ['Your agent is also an attorney', 'Floyd']};
export const drawing = {};
