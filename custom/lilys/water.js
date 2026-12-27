// Live water behind a page, with a few koi in it
import {$, phone} from '../kit/kit.js';
import {pond} from './pond.js';
export const water = (o = {}) => { const canvas = $('#pond'); try { const P = pond(canvas, {art: Object.fromEntries(['koi1', 'koi2', 'koi3', ...(o.art ?? [])].map(n => [n, `/photos/lilys/${n}.webp`])), scene: o.scene ?? (() => []), fish: o.fish ?? (phone() ? 3 : 5), deep: o.deep ?? 1}); if (P) return P; } catch (e) { console.warn(e.message); } canvas.remove(); return null; };
