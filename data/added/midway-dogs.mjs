// Midway Dogs: a carnival midway. The hot dogs ride the Ferris wheel.
const R = '#d42a1e', K = '#fff3d6', T = '#0d3b4c', Y = '#ffcf3f';
export const site = {
  slug: 'midway-dogs', name: 'Midway Dogs', cuisine: 'Chicago hot dogs and Italian beef', type: 'Food truck', area: 'South Austin',
  tag: 'Vienna Beef dogs and Italian beef, Chicago-style.',
  about: 'We do Chicago food in South Austin. That means Vienna Beef hot dogs on poppy seed buns, Maxwell Street Polish with grilled onions, and Italian beef served wet, dipped or dry. Ask for hot giardiniera if you like a kick. And no, we won’t judge you for wanting ketchup.',
  address: [['', '12010 Menchaca Rd, Austin, TX 78748']],
  phone: [['', '(512) 590-2328']],
  social: 'https://www.facebook.com/MidwayDogs/',
  note: 'We’ve been known to move. Call before you drive out.',
  order: ['https://midwaydogs.zenfoody.com/ui/menu', 'Order online'],
  menu: [
    ['Hot Dogs', [
      ['Chicago Dog', 'Mustard, onion, relish, pickle, tomato, sport peppers and celery salt', 8, '@mdchic'],
      ['Big Daddy Chicago Dog', 'Same thing, bigger', 11, '@mdbig'],
      ['Chili Cheese Dog', '', 9.5, '@mdchili'],
      ['Big Daddy Chili Cheese Dog', '', 12.5, '@mdbchili'],
      ['Plain Dog', 'For purists', 7, '@mdplain'],
      ['Vegan Dog', '', 9, '@mdvegan', {tags: 'vg'}]]],
    ['Polish and Italian', [
      ['Maxwell Street Polish', 'Mustard and grilled onions', 9, '@mdpolish'],
      ['Spicy Polish', '', 9, '@mdspicy'],
      ['Italian Beef', 'Sweet peppers or hot giardiniera. Wet, dipped or dry.', 12.5, '@mdital'],
      ['Beef and Sausage Combo', 'Italian beef and Italian sausage together', 14.5, '@mdcombo']]],
    ['Everything Else', [
      ['Chicken Tenders and Fries', '', 8.5, '@mdtend'],
      ['Chili Cheese Fries', '', 12, '@mdccf'],
      ['Fried Pickles', '', 8, '@mdpick'],
      ['French Fries', '', 5, '@mdfry'],
      ['Chicken Sandwich', 'Plain or Buffalo', '', '@mdbuff'],
      ['Cheeseburger', '', '', '@mdcheese']]]]
};
export const layout = {
  pal: [R, K, Y, '#3a0a06', T, K, K, '#3a0a06'], font: 'Holtwood One SC|Crete Round',
  head: 'sign', band: 'run', menu: 'tickets', about: 'collage', visit: 'ticket', form: 'cater', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'], cart: 'drawer',
  h1: ['Midway', 'Dogs'], shots: [['@mdhero', 'A Chicago dog'], ['@mdchili', 'A chili cheese dog'], ['@mdital', 'An Italian beef sandwich'], ['@mdccf', 'Chili cheese fries'], ['@mdpolish', 'A Polish sausage with peppers'], ['@mdpick', 'Fried pickles'], ['@mdbchili', 'Three loaded hot dogs'], ['@mdtend', 'Chicken tenders and fries']],
  pics: [['@mdfair', 'A fairground lit up at night'], ['@mdwheel', 'A Ferris wheel spinning at night'], ['@mdsky', 'A Ferris wheel against a blue sky']],
  feature: 'striker', title: ['Step right up'], lead: ['Swing when the needle’s in the red. Ring the bell and you’ve earned a Big Daddy.'], link: ['Swing the hammer']
};
export const drawing = {
  scene: '<i class="rays" aria-hidden="true"></i>',
  art: `<svg class="legs" viewBox="0 0 600 640" aria-hidden="true"><path d="M300 300L170 636M300 300L430 636M216 520h168" stroke="#7d120b" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M110 636h380" stroke="#7d120b" stroke-width="20" stroke-linecap="round"/></svg><svg class="spokes" viewBox="-300 -300 600 600" aria-hidden="true">${Array.from({length: 8}, (_, i) => `<path d="M0 0V-226" stroke="${Y}" stroke-width="7" transform="rotate(${i * 45})"/><path d="M0-112L86-206M0-112L-86-206" stroke="${K}" stroke-width="3" transform="rotate(${i * 45})"/>`).join('')}<circle r="226" fill="none" stroke="${K}" stroke-width="9"/><circle r="112" fill="none" stroke="${Y}" stroke-width="6"/>${Array.from({length: 40}, (_, i) => `<circle class="blb b${i % 3}" cx="${(226 * Math.sin(i * Math.PI / 20)).toFixed(1)}" cy="${(-226 * Math.cos(i * Math.PI / 20)).toFixed(1)}" r="6.500"/>`).join('')}<circle r="38" fill="${T}" stroke="${Y}" stroke-width="8"/><path d="M0-22l6 16h16L9 4l5 17L0 11l-14 10 5-17-13-10h16z" fill="${Y}"/></svg>`,
  // Tent valance
  edge: ['down', 120, 84, `<path d="M0 0h60v50a30 30 0 0 1-60 0z" fill="${R}"/><path d="M60 0h60v50a30 30 0 0 1-60 0z" fill="${K}"/><path d="M0 0h120v10H0z" fill="${Y}"/><circle cx="30" cy="66" r="6" fill="${Y}"/><circle cx="90" cy="66" r="6" fill="${R}"/>`]
};
