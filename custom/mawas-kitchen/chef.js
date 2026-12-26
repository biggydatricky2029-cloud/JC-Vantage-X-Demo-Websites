// The chef: the picture changes with the chapter.
import {$, $$, tabs, ready} from './kit.js';
tabs($('.life .tabs'), k => { $$('.life-p figure').forEach(f => f.classList.toggle('on', f.dataset.k === k)); }); ready();
