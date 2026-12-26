// The home page: a real bagel turns the lift
import {ready} from './kit.js';
import {lift} from './run.js';

// Links from when this was one long page still land in the right place
const OLD = {map: 'menu/', build: 'build/', box: 'box/', water: 'story/', visit: 'visit/'}, was = location.hash.slice(1); if (OLD[was]) location.replace('/sites/silvers/' + OLD[was]);
lift(); ready();
