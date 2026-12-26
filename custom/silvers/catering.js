// Catering: guests in, pans and prices out
import {$, ready, state, tabs} from './kit.js';
import {plan} from './plan.js';

tabs($('.menus')); state.plan = plan(); ready();
