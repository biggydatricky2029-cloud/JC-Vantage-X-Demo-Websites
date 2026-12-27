// Taco Piña's settings for Toast. The dishes come from server/taco-pina-menu.mjs, which build.mjs writes from data/added/taco-pina.mjs.
import {links, offers, page} from './taco-pina-menu.mjs';
// place: the restaurant's ID in Toast, as it appears in the address of its page on toasttab.com
export default {env: 'TACO_PINA', place: '149cc377-d2a9-4a1e-83ce-41c7b3a97c0c', page, links, offers};
