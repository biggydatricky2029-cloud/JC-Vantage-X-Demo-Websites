// Sandro Cocco Violin Studio: spruce, varnish and five lines of music. The bow needs new hair.
const K = '#2e120a', V = '#9c3410', A = '#e0a24a', C = '#f7ecd9';
const BODY = 'M0-190C34-196 74-186 84-150 92-122 84-100 70-88 54-74 48-60 52-40 56-18 70-14 86-4 106 10 116 40 108 76 98 124 52 142 0 142S-98 124-108 76C-116 40-106 10-86-4-70-14-56-18-52-40-48-60-54-74-70-88-84-100-92-122-84-150-74-186-34-196 0-190z';
const FH = s => `<path d="M${s * 40}-32C${s * 54}-42 ${s * 58}-18 ${s * 46} 4 ${s * 36} 24 ${s * 40} 46 ${s * 54} 38" fill="none" stroke="${K}" stroke-width="6.500" stroke-linecap="round"/><circle cx="${s * 38}" cy="-26" r="6" fill="${K}"/><circle cx="${s * 56}" cy="34" r="7" fill="${K}"/><path d="M${s * 40} 4h${s * 14}" stroke="${K}" stroke-width="3.500"/>`;
export const violin = `<defs><radialGradient id="vr" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#e8923c"/><stop offset=".55" stop-color="#b8501a"/><stop offset="1" stop-color="#6a1f0a"/></radialGradient></defs><path d="${BODY}" fill="#4a1506" transform="translate(5 7)"/><path d="${BODY}" fill="url(#vr)" stroke="#4a1506" stroke-width="5"/><path d="${BODY}" fill="none" stroke="#3a0f05" stroke-width="2" transform="translate(0 -2) scale(.93)"/>${[-52, -30, -10, 12, 34, 56].map(x => `<path d="M${x}-150Q${(x * 1.2).toFixed(1)} -20 ${x} 116" fill="none" stroke="#ffd08a" stroke-opacity=".17" stroke-width="5"/>`).join('')}${FH(1)}${FH(-1)}<path d="M-14-420h28l6 372h-40z" fill="#150a08"/><path d="M-13-420l-4-52q-20-10-18-32 2-22 26-22 22 0 22 18 0 12-11 13-8 0-8-7M13-420l3-58" fill="#8a2f0e" stroke="#4a1506" stroke-width="4"/>${[[-26, -440], [24, -452], [-26, -466], [24, -478]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="7" fill="#150a08"/>`).join('')}<path d="M-34 12q34-16 68 0l-4 9h-60z" fill="#f1d9ab" stroke="#a87b3c" stroke-width="2.500"/><path d="M-11 60h22l10 66q-21 12-42 0z" fill="#150a08"/>${[-9, -3, 3, 9].map((x, i) => `<path d="M${x * .8}-420L${x * 1.350} 12 ${x} 62" fill="none" stroke="#f3efe6" stroke-width="${1.800 + (3 - i) * .4}"/>`).join('')}<path d="M-88 82q-26 18-14 44 30 12 58-4 6-34-44-40z" fill="#150a08"/>`;
const bow = `<path d="M-330 0Q0 26 330-6" fill="none" stroke="#5a1d0a" stroke-width="11" stroke-linecap="round"/><path d="M-322 18L322 14" stroke="#fbf5e4" stroke-width="7"/><path d="M-346-4h52v26h-52z" fill="#150a08"/><circle cx="-320" cy="9" r="5" fill="#fbf5e4"/><path d="M322-10l22 4-10 28-18-4z" fill="#5a1d0a"/><path d="M-292-1h34" stroke="#c9a25a" stroke-width="13"/>`;

export const site = {
  slug: 'sandro-cocco-violin-studio', name: 'Sandro Cocco Violin Studio', cuisine: 'Violin, cello and bow repair', type: 'Violin repair', area: 'Southeast Austin', service: true,
  tag: 'Violins, cellos and tired bows, put right by hand.',
  about: 'This is a violin maker and restorer’s studio. Bow rehairs are what people come back for, with regular hair or professional, whichever your playing deserves. We repair violins and cellos, adjust the sound post when the voice goes thin, and fit pickups for people who play louder than wood allows.',
  address: [['', '4813 Quicksilver Blvd, Austin, TX 78744']],
  phone: [['', '(512) 440-5007']],
  note: 'Call or write before you come by.',
  social: 'https://www.facebook.com/p/Sandro-Cocco-Violin-Studio-100064129416592/',
  menu: [
    ['Bows', [
      ['Bow rehairs', 'Regular or professional-quality hair', '', '@vl1'],
      ['Bow maintenance', '', '', '@vl2']]],
    ['Instruments', [
      ['Violin repair', '', '', '@vl3'],
      ['Cello repair', '', '', '@vl4'],
      ['Restoration', 'Even the one from the attic', '', '@vl5'],
      ['Sound adjustments', '', '', '@vl6'],
      ['Sound post adjustments', 'A small stick that changes everything', '', '@vl7'],
      ['Pickup installation', '', '', '@vl8']]]]
};
export const layout = {
  pal: [C, K, V, '#ffffff', K, C, A, K], font: 'Cormorant Upright|EB Garamond', weight: 700,
  head: 'mid', band: 'none', menu: 'bento', about: 'statement', visit: 'split', form: 'quote', foot: 'row', flow: ['try', 'menu', 'about', 'visit'],
  h1: ['Sandro Cocco', 'Violin Studio'], shots: [['@vlhero', 'The flamed back of a violin']], pics: [['@vlab', 'Five violins hanging in a row']],
  feature: 'bow', title: ['Hear the difference'], lead: ['This bow hasn’t been rehaired in years. Tap a note, or let it play a tune. Then rehair it and try again.'], link: ['Play the violin']
};
export const drawing = {
  scene: `<svg class="staff" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="${K}" stroke-opacity=".3" stroke-width="2.500">${[0, 1, 2, 3, 4].map(i => `<path d="M-20 ${560 + i * 24}C300 ${420 + i * 24} 640 ${760 + i * 24} 1460 ${360 + i * 24}"/>`).join('')}</g><g fill="${K}" fill-opacity=".42">${[[170, 540], [290, 566], [400, 548], [930, 580], [1060, 494], [1210, 500], [1330, 424]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(-12)"><ellipse rx="15" ry="11"/><path d="M12-2V-74${i % 2 ? 'q22 14 18 38-4-16-18-20z' : 'h4v74'}"/></g>`).join('')}</g></svg>`,
  art: `<svg class="vln" viewBox="-230 -540 460 720" aria-hidden="true"><g transform="rotate(14)">${violin}</g></svg><svg class="bw" viewBox="-370 -50 740 100" aria-hidden="true">${bow}</svg>`,
  edge: ['up', 160, 40, `<path d="M0 40V22h26c0-26 40-26 40 0-2-12-22-12-22 0h60c0-26 40-26 40 0-2-12-22-12-22 0h38v18z" fill="${K}"/>`]
};
