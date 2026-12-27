// How dark it is in Austin right now: 0 is day, 1 is night. Good to within a few minutes, all year.
import {austin, clamp} from '../kit/kit.js';
export const dusk = ({min, date} = austin()) => { const n = (date - Date.UTC(date.getUTCFullYear(), 0, 0)) / 864e5, half = (6.07 + .97 * Math.cos((n - 172) / 365 * Math.PI * 2)) * 60, noon = n > 68 && n < 305 ? 811 : 751, up = (min - (noon - half) + 25) / 40, down = (noon + half + 25 - min) / 40; return 1 - clamp(Math.min(up, down)); };
