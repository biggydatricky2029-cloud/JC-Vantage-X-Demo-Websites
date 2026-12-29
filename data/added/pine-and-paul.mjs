// Pine & Paul Real Estate, Round Rock. The pages: custom/pine-and-paul/site.mjs. Homes and developments: custom/pine-and-paul/homes.mjs
// Facts, photos and artwork come from the team's own website and their own four listings, December 2026.
import page from '../../custom/pine-and-paul/site.mjs';
import {HOMES, PLACES} from '../../custom/pine-and-paul/homes.mjs';
export {page};
export const site = {
  slug: 'pine-and-paul', name: 'Pine & Paul Real Estate', cuisine: 'Homes you can walk through', type: 'Real estate', service: true, estate: true, area: 'Round Rock', tag: 'Walk in before you drive over',
  about: 'Every home they list is a 3D house you can walk through, made from its real photos. Measure a wall, bring your furniture, or fly over what’s being built nearby.',
  // For the real estate page: its picture, a way straight in, and everything that opens on its own. The ones that float are on the home page too
  poster: '/photos/pine-and-paul/model-az.webp', enter: ['Walk into a house', '/sites/pine-and-paul/103-paul-azinger/?at=08'],
  tours: [['Walk through a home', HOMES.map(h => ({name: h.name, short: h.name.replace(/ \w+$/, ''), cuisine: `${'$' + h.price.toLocaleString('en-US')}${h.kind === 'For rent' ? ' a month' : ''}. ${h.beds} beds in ${h.city}`, url: `/sites/pine-and-paul/${h.slug}/`, img: `/photos/pine-and-paul/model-${h.key}-s.webp`, feature: `${h.stops.length} rooms and views`, float: true}))],
    ['Fly over what’s being built', PLACES.map(p => ({name: p.name, cuisine: `${p.acres.toLocaleString('en-US')} acres in ${p.city}`, url: `/sites/pine-and-paul/${p.slug}/`, img: `/photos/pine-and-paul/fly/${p.key}-s.webp`, feature: p.state}))]],
  address: [], phone: [['Ariel', '(512) 574-9656'], ['Jeffrey', '(512) 431-3824']], order: [], social: [], hours: [],
  menu: [['Homes', HOMES.map(h => [h.name, `${h.city}. ${h.line}`, null])], ['Services', [['Staging', 'Authentically Staged & Design', null], ['Renovation', 'home renovation and interior design', null], ['Property tax', 'protests', null], ['Realtors and real estate agents', 'Round Rock, Austin and Pflugerville', null]]]]
};
export const layout = {pal: ['#efe9da', '#17402f', '#17402f', '#fff8e6'], card: 'card', title: ['Walk in before you drive over', 'Pine & Paul']};
export const drawing = {};
