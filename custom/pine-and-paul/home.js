import {$, D, ready} from '../kit/kit.js';
import {walk} from './walk.js';
import {flyLater} from './fly.js';
flyLater($('[data-fly]')); await walk($('[data-walk]'), D.walk); ready();
