// JC's Window Tint: the page itself gets tinted. It starts in full Texas sun and ends at five percent.
const K = '#07131f', R = '#ff2f6d', Y = '#ffc33d';
export const car = (glass = '', extra = '') => `<path d="M40 214Q42 178 110 166L252 148Q334 86 442 80H560Q642 88 708 148L814 162Q868 172 872 214V236Q868 252 846 252H792A62 62 0 0 0 668 252H262A62 62 0 0 0 138 252H66Q42 248 40 214z" fill="var(--body)"/><path d="M56 196Q74 182 118 176L262 158H700L812 172Q848 180 858 200" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/><path d="M284 150Q352 98 442 92H558Q626 100 684 150z" fill="#e9f7ff"/>${extra}<path class="gl" d="M284 150Q352 98 442 92H558Q626 100 684 150z" fill="#050a10" ${glass}/><path d="M344 146L396 100M356 146L408 98" stroke="#fff" stroke-opacity=".5" stroke-width="5"/><path d="M458 88h14l4 64h-18z" fill="var(--body)"/><path d="M462 158V240" stroke="#0003" stroke-width="4"/><path d="M488 178h34" stroke="#0005" stroke-width="7" stroke-linecap="round"/><path d="M38 206h34q10 0 8 12-2 10-14 10H40z" fill="#ff3b3b"/><path class="lamp" d="M872 206h-40q-10 0-8 12 2 10 14 10h34z" fill="#fff6c9"/>${[200, 730].map(x => `<g class="wh" style="transform-origin:${x}px 252px"><circle cx="${x}" cy="252" r="52" fill="#0c1116"/><circle cx="${x}" cy="252" r="34" fill="#cfd8df"/>${[0, 72, 144, 216, 288].map(a => `<path d="M${x} 252l-7-32h14z" fill="#0c1116" transform="rotate(${a} ${x} 252)"/>`).join('')}<circle cx="${x}" cy="252" r="8" fill="#0c1116"/></g>`).join('')}`;

export const site = {
  slug: 'jcs-window-tint-and-car-audio', name: 'JC’s Window Tint & Car Audio', cuisine: 'Window tint, stereos and lights', type: 'Tint and car audio', area: 'North Lamar', service: true,
  tag: 'Keep the sun out. Keep the bass in. Tint from $160.',
  about: 'We’ve been doing window tint and car audio in one shop since 2010. Get the glass darkened and the stereo installed on the same visit. We also do alarms, remote start, LED and HID headlights, underglow, wraps and chrome delete. If your headliner’s sagging onto your head, we fix that, too.',
  address: [['', '10200 N Lamar Blvd, Ste 202, Austin, TX 78753']],
  phone: [['', '(512) 299-7027']],
  hours: ['Mon–Tue: 10 AM – 7 PM', 'Sun: Closed'],
  note: 'Coming Wednesday through Saturday? Call first for the hours.',
  social: 'https://www.facebook.com/JCSWINDOWTIN/',
  menu: [
    ['Tint and glass', [
      ['Car window tint', 'From', 160, '@jcti'],
      ['Auto glass', '', '', '@jcgl']]],
    ['Sound and security', [
      ['Car stereo installation', '', '', '@jcste'],
      ['Speakers', '', '', '@jcsub'],
      ['Car alarms', '', '', '@jcal'],
      ['Remote start', 'August, solved', '', '@jcrem']]],
    ['Lights', [
      ['Underglow lights', '', '', '@jcund'],
      ['LED headlights', '', '', '@jcle'],
      ['HID headlights', '', '', '@jchi'],
      ['Headlight restoration', 'Cloudy back to clear', '', '@jcres']]],
    ['Outside and inside', [
      ['Car wraps', '', '', '@jcwr'],
      ['Chrome delete', '', '', '@jcchd'],
      ['Paint protection', '', '', '@jcppf'],
      ['Headliner repair', '', '', '@jchead'],
      ['Upholstery', '', '', '@jcuph']]]]
};
export const layout = {
  pal: ['#bfe8ff', K, '#d3114f', '#ffffff', '#33536b', '#ffffff', '#1b2f40', '#ffffff'], font: 'Zen Dots|Titillium Web',
  head: 'bar', band: 'none', menu: 'panels', about: 'split', visit: 'big', form: 'quote', foot: 'crop', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['JC’s', 'Window Tint', '& Car Audio'], shots: [['@jcwr', 'A matte blue sports car next to a black one']], pics: [['@jcabout', 'A speaker cone up close']],
  feature: 'shade', title: ['Who can see you?'], lead: ['Slide the tint down. Turn the bass up. See what the neighbors think.'], link: ['Try the tint']
};
export const drawing = {
  scene: '<i class="sunny" aria-hidden="true"></i><i class="film" aria-hidden="true"></i>',
  art: `<svg class="ride" viewBox="20 60 880 260" aria-hidden="true"><ellipse cx="456" cy="300" rx="420" ry="15" fill="#07131f" fill-opacity=".35"/>${car('class="gl auto"')}</svg><b class="pc" aria-hidden="true"></b>`,
  edge: ['up', 300, 52, `<path d="M0 52V34l60-16h180l60 16v18z" fill="#33536b"/><path d="M0 34l60-16h180l60 16" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>`]
};
