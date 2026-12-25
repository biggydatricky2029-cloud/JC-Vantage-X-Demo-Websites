// Highway Hibachi: the name on an overhead sign, a road running under it, and an onion volcano to build.
const G = '#00663b', Y = '#ffcd00', K = '#24262b';
const sauce = 'Fast Lane, Hibachi Mustard, hot or sweet chili sauce';
export const site = {
  slug: 'highway-hibachi', name: 'Highway Hibachi', cuisine: 'Japanese-style hibachi', type: 'Food truck', area: 'South 1st Street',
  tag: 'Steak, shrimp and fried rice, hot off the flat top.',
  about: 'Hibachi without the reservation. We cook steak, chicken, shrimp and tofu on the flat top at South 1st, and you pick the sauce: Fast Lane, Hibachi Mustard, hot or sweet chili. If you’re driving, get a Highway Burrito. Tuesday to Saturday we’re here until 1 AM.',
  address: [['', '1311 S 1st St, Austin, TX 78704']],
  phone: [['', '(512) 820-1443']],
  hours: ['Mon: 1 – 9 PM', 'Tue–Sat: 1 PM – 1 AM', 'Sun: 1 – 9 PM'],
  social: 'https://www.instagram.com/txhighwayhibachi/',
  order: ['https://www.doordash.com/en/store/highway-hibachi-austin-25078764/', 'Order on DoorDash'],
  menu: [
    ['Hibachi Plates', [
      ['Hibachi Steak', sauce, 23.38, '@hhsteak'],
      ['Hibachi Chicken', sauce, 22.08, '@hhchick'],
      ['Hibachi Shrimp', sauce, 24.68, '@hhshrimp'],
      ['Hibachi Tofu', sauce, 19.48, '@hhtofu'],
      ['Two Proteins', 'Steak, chicken or shrimp, any two', '', '@hhbeef'],
      ['Hibachi Trio', 'Can’t decide? All three.', '', '@hhgrill']]],
    ['Highway Burritos', [
      ['Shrimp Burrito', '', 18.18, '@hhb3'],
      ['Steak Burrito', '', 16.88, '@hhb2'],
      ['Chicken Burrito', '', 15.58, '@hhb1']]],
    ['Fried Rice', [
      ['Veggie Fried Rice', '', 12.98, '@hhfr1'],
      ['Chicken Fried Rice', '', 14.28, '@hhfr2'],
      ['Steak Fried Rice', '', 15.58, '@hhfr3'],
      ['Shrimp Fried Rice', '', 16.88, '@hhfr4']]],
    ['Starters and Sides', [
      ['Pork Dumplings', 'Twelve', 15.58, '@hhdump'],
      ['Vegetarian Dumplings', 'Kale, mushroom and butternut squash', [['6 for', 7.78], ['12 for', 14.28]], '@hhvdump', {tags: 'v'}],
      ['Edamame', 'Costs a little more with some seasonings', 14.28, '@hhedam', {tags: 'v'}],
      ['White Rice', '', 3.9, '@rerice'],
      ['Extra Sauce', '', .65, '@hhchili']]]]
};
export const layout = {
  pal: [K, '#ffffff', Y, '#141414', G, '#ffffff', '#ff7a1f', '#1a0800'], font: 'Overpass|Overpass', weight: 900,
  head: 'blocks', band: 'facts', menu: 'signs', about: 'overlap', visit: 'board', form: 'cater', foot: 'row', flow: ['menu', 'try', 'about', 'visit'], cart: 'drawer',
  h1: ['Highway', 'Hibachi'], shots: [['@hhsteak', 'Steak sizzling on a hibachi grill']], card: '@hhgrill', pics: [['@hhroad', 'A wide highway stretching to the horizon']],
  feature: 'volcano', title: ['Build an onion volcano'], lead: ['Drop five rings, straight as you can. Then light it.'], link: ['Onion volcano']
};
export const drawing = {
  scene: `<div class="way" aria-hidden="true"><i class="hills"></i><i class="road"></i><i class="post p1"></i><i class="post p2"></i><i class="beam"></i></div>`,
  art: `<svg class="fl" viewBox="0 0 600 640" aria-hidden="true"><path class="f1" d="M80 300Q20 180 110 90 110 150 150 160 140 60 230 0 220 80 280 110 300 30 370 10 350 80 400 120 440 90 440 40 540 130 510 300z" fill="#ff7a1f"/><path class="f2" d="M120 300Q80 210 140 140 150 190 190 200 190 120 250 70 250 130 300 160 330 100 370 80 360 140 410 170 440 150 440 120 500 190 480 300z" fill="${Y}"/><path d="M300 620C130 560 60 450 60 300V160q60 24 120 4 60-22 120 16 60-38 120-16 60 20 120-4V300c0 150-70 260-240 320z" fill="#fff"/><path d="M300 600C146 544 78 440 78 300V186q56 16 108-2 60-22 114 18 54-40 114-18 52 18 108 2V300c0 140-68 244-222 300z" fill="#1c3f94"/><path d="M78 272V186q56 16 108-2 60-22 114 18 54-40 114-18 52 18 108 2v86z" fill="#c8202c"/><path d="M78 268h444v12H78z" fill="#fff"/><text x="300" y="252" text-anchor="middle" fill="#fff" style="font:900 50px Overpass,sans-serif;letter-spacing:.04em">S 1ST ST</text></svg><svg width="0" height="0" aria-hidden="true"><clipPath id="shd" clipPathUnits="objectBoundingBox"><path d="M0 0H1V.09C1 .5 .85 .84 .5 1 .15 .84 0 .5 0 .09z"/></clipPath></svg>`,
  edge: ['up', 160, 44, `<path d="M0 0h160v44H0z" fill="#141414"/><path d="M0 0h40L0 44zM40 44L80 0h40L80 44zM120 44L160 0v44z" fill="${Y}"/>`]
};
