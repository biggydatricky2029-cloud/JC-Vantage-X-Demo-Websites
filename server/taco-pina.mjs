// Taco Piña's settings for Square. The dishes come from server/taco-pina-menu.mjs, which build.mjs writes from data/added/taco-pina.mjs.
import offers from './taco-pina-menu.mjs';
import {PREP, fits, slots, world} from '../custom/taco-pina/when.mjs';
export default {
  env: 'TACO_PINA', place: /taco|puppy smith/i, source: 'Taco Piña website', email: 'admin@tacopinaaspen.com', prep: PREP, offers,
  // Busy night? Mark an item with this name sold out in Square, and the website stops taking orders until it's back.
  pause: 'Website orders',
  ready: (kinds, pickup, now = Date.now()) => { if (pickup === 'soon') { const s = slots(kinds, now); return {soon: !!s?.soon}; } const {date, min} = pickup ?? {}; return /^\d{4}-\d\d-\d\d$/.test(date) && Number.isInteger(min) && min >= 0 && min < 1440 && fits(kinds, date, min, now) ? {at: world(date, min)} : {}; }
};
