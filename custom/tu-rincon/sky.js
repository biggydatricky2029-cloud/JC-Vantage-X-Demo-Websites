// The same storm, further off, behind the other pages
import {$, phone} from '../kit/kit.js';
import {storm} from './storm.js';
export const sky = (o = {}) => { const canvas = $('#storm'); try { const S = storm(canvas, {horizon: phone() ? .06 : .10, art: null, dim: .74, every: [5, 11], from: [.1, .9], still: [.5, .84], ...o}); if (S) return S; } catch (e) { console.warn(e.message); } canvas.remove(); return null; };
