// Smoothies: hold the button and the blender does the rest
import {blend} from './blend.js';
import {ready} from './kit.js';
import {add} from './order.js';

window.bigWrap = {blend: blend(add)}; ready();
