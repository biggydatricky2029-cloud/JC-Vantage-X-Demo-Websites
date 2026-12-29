import {$, form, filled, reachable, ready} from '../kit/kit.js';
import {fly} from './fly.js';
form($('#ask'), [['name', filled, 'What’s your name?'], ['reach', reachable, 'Add a phone number or email so we can reach you.']], v => [`You’re on the list, ${v.name.split(' ')[0]}`, `In the real version, you’d hear from us when ${v.topic.replace(/^The /, 'the ')} moves. Nothing was sent from this demo.`]);
const box = $('.over'), c = await fly(box); if (c) c.h && $('.sky canvas', box).addEventListener('pointerdown', () => $('.hint')?.classList.add('gone'), {once: true}); else $('.hint')?.remove(); ready();
