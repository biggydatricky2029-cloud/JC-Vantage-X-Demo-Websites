// Atomic Tube: boomerang Formica, starbursts, and a walnut radio you can tune.
const W = '#3a1c12', O = '#e2542b', T = '#0f6f73', M = '#f1b02f', C = '#fdf0d2';
const boom = (x, y, a, c, s = 1) => `<path d="M-34-8Q0-26 34-8 20-2 12 26 2 6-12 4-24-2-34-8z" fill="none" stroke="${c}" stroke-width="3" transform="translate(${x} ${y}) rotate(${a}) scale(${s})"/>`;
const spark = (x, y, r, c, n = 12) => `<g transform="translate(${x} ${y})">${Array.from({length: n}, (_, i) => `<path d="M0 0V-${i % 3 ? r * .62 : r}" stroke="${c}" stroke-width="${r * .035}" transform="rotate(${i * 360 / n})"/><circle cy="-${i % 3 ? r * .62 : r}" r="${r * (i % 3 ? .035 : .07)}" fill="${c}" transform="rotate(${i * 360 / n})"/>`).join('')}<circle r="${r * .11}" fill="${c}"/></g>`;
export const tube = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 60V-34Q-34-78-9-88L-6-102H6L9-88Q34-78 34-34V60z" fill="#ffffff2e" stroke="#ffffffb0" stroke-width="4"/><g class="glo"><ellipse cy="10" rx="25" ry="46" fill="#ff9d3c" fill-opacity=".55"/><path d="M-5-30V48M5-30V48" stroke="#fff1c9" stroke-width="4"/></g><path d="M-18-40H18V50H-18z" fill="none" stroke="#6b5a4e" stroke-width="4"/><path d="M-38 60H38V84H-38z" fill="${W}"/><path d="M-24 84v14M-8 84v14M8 84v14M24 84v14" stroke="#c9b48c" stroke-width="5"/></g>`;

export const site = {
  slug: 'atomic-tube', name: 'Atomic Tube', cuisine: 'Tube amp and vintage radio repair', type: 'Vintage audio repair', area: 'Cherrywood', service: true,
  tag: 'Old amps, radios and hi-fis, brought back from the dead.',
  about: 'We do vintage audio and radio resurrection in Cherrywood. Guitar amps with tubes in them, console stereos, tabletop radios, turntables. If it hummed in somebody’s living room before you were born, bring it over. One customer’s reverb tank had never worked, not once. It does now.',
  phone: [['', '(512) 736-8735']],
  hours: ['Mon–Fri: 9 AM – 7 PM'],
  note: 'Call before you come by, and we’ll tell you where to bring it.',
  menu: [
    ['What we fix', [
      ['Tube amplifiers', '', '', '@ata'],
      ['Vintage tube stereos', '', '', '@ats'],
      ['Old radios', '', '', '@atr'],
      ['Turntables', '', '', '@att'],
      ['Reverb units and tanks', '', '', '@atv'],
      ['Tube replacement', '', '', '@attu'],
      ['Other old electronics', 'Call and describe it', '', '@ato']]]]
};
export const layout = {
  pal: ['#fbe6bd', W, '#c23f18', '#ffffff', T, C, M, W], font: 'Atomic Age|Questrial',
  head: 'tabs', band: 'none', menu: 'stickers', about: 'overlap', visit: 'big', form: 'quote', foot: 'seal', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Atomic', 'Tube'], shots: [['@atglow', 'The glowing tubes inside a 1938 radio']], card: '@atglow', pics: [['@atben', 'A workbench under rows of parts drawers']],
  feature: 'radio', title: ['See what’s on'], lead: ['Switch it on, let the tubes warm up, then turn the dial until the static clears.'], link: ['Turn it on']
};
export const drawing = {
  scene: `<svg class="lam" aria-hidden="true" width="100%" height="100%"><defs><pattern id="formica" width="260" height="220" patternUnits="userSpaceOnUse">${boom(50, 50, 10, O)}${boom(180, 40, 120, T)}${boom(120, 130, -40, M, 1.200)}${boom(230, 160, 70, O, .8)}${boom(40, 180, 200, T, .9)}</pattern></defs><rect width="100%" height="100%" fill="url(#formica)"/></svg>${`<svg class="star5" viewBox="-120 -120 240 240" aria-hidden="true">${spark(0, 0, 110, O)}</svg>`}`,
  art: `<svg class="kid" viewBox="0 0 600 600" aria-hidden="true"><path d="M40 300C20 120 160 30 330 44S590 190 566 350 400 570 250 556 60 470 40 300z" fill="${M}"/><path d="M60 330C50 180 190 90 330 104" fill="none" stroke="${W}" stroke-width="4"/></svg><svg class="tb" viewBox="-160 -110 320 220" aria-hidden="true">${tube(-92, 0, .92)}${tube(0, -6, 1.050)}${tube(92, 0, .92)}</svg><svg class="star6" viewBox="-120 -120 240 240" aria-hidden="true">${spark(0, 0, 110, T, 18)}</svg>`,
  seal: spark(100, 100, 46, '#ffffff', 12).replace(/stroke="#ffffff"/g, 'style="stroke:#fff"').replace(/fill="#ffffff"/g, 'style="fill:#fff"'),
  edge: ['up', 220, 60, `<path d="M0 60V34Q55 0 110 34T220 34V60z" fill="${T}"/><path d="M0 34Q55 0 110 34T220 34" fill="none" stroke="${O}" stroke-width="7"/><path d="M0 47Q55 13 110 47T220 47" fill="none" stroke="${M}" stroke-width="5"/>`]
};
