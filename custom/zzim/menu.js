// The menu: one shelf at a time. At dinner it opens on the grill.
import {$, austin, ready, tabs} from '../kit/kit.js';
const list = $('.chips'), show = tabs(list), {min} = austin();
if (!location.hash && min >= 900) show($('#t-grill'), 'load');
ready();
