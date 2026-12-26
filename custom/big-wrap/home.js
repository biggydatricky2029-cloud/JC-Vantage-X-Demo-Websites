// The home page. The sun over the "i" is a wrap: scroll, and it drops out of the sign and unrolls.
import './coils.js';
import {ready} from './kit.js';
import {sun} from './sun.js';

// Links from when this was one long page still land in the right place
const OLD = {wraps: 'wraps/', roll: 'roll/', more: 'menu/', blend: 'smoothies/', babs: 'babs/', down: 'visit/'}, was = location.hash.slice(1); if (OLD[was]) location.replace('/sites/big-wrap/' + OLD[was]);
sun(); ready();
