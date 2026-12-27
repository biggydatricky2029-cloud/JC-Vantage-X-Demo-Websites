// Find us: the map, and an order for the office that's checked here and sent nowhere
import {$, D, filled, form, mapButton, reachable, ready} from '../kit/kit.js';
import {water} from './water.js';
mapButton($('#map'), "Lily's Sandwich, 10901 N Lamar Blvd, Austin, TX 78753");
form($('#hello'), [['name', filled, 'Who’s it for?'], ['reach', reachable, 'We need a phone number to call you back.'], ['note', filled, 'What would you like, and when?']], v => [`Cảm ơn, ${v.name}.`, `This is a demo, so your note didn’t go anywhere. To order for a crowd, call ${D.phone}.`]);
water(); ready();
