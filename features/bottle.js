// Raw Republic: blend a bottle and see the color it turns.
import {make, chips, list, rnd, status, svg} from './kit.js';

// Name, color, and how strongly it colors the mix. A little beet goes a long way.
const MIX = [['Carrot', [255, 128, 26], 1], ['Beet', [168, 14, 70], 1.9], ['Collard greens', [52, 132, 48], 1.2], ['Spirulina', [0, 122, 138], 1.6], ['Blueberry', [78, 62, 164], 1.4], ['Pineapple', [255, 216, 66], .8], ['Orange', [255, 162, 28], .9], ['Ginger', [236, 206, 132], .4], ['Cucumber', [160, 214, 110], .7], ['Watermelon', [255, 92, 100], .9]];
const BOTTLE = 'M96 60h68v34q46 30 46 82v204q0 40-40 40H90q-40 0-40-40V176q0-52 46-82z';

export default root => {
  let on = [0, 5];
  const stage = make('div', {class: 'stage'}), out = status();
  stage.innerHTML = svg('0 0 260 440', `<clipPath id="glass"><path d="${BOTTLE}"/></clipPath><ellipse cx="130" cy="426" rx="96" ry="10" fill="#0004"/><g clip-path="url(#glass)"><path d="M0 0h260v440H0z" fill="#ffffff"/><g class="level"><path class="liquid" d="M-60 0q40-22 80 0t80 0 80 0 80 0 80 0v460H-60z"/></g><g fill="#ffffff70">${Array.from({length: 12}, (_, i) => `<circle class="bubble" style="--d:${i * 330}ms" cx="${64 + rnd(i) * 132}" cy="408" r="${3 + rnd(i + 5) * 6}"/>`).join('')}</g><path d="M68 160v210" stroke="#fff9" stroke-width="12" stroke-linecap="round"/></g><path d="${BOTTLE}" fill="none" stroke="var(--onb)" stroke-width="6"/><rect x="86" y="22" width="88" height="42" rx="10" fill="var(--a)"/><path d="M100 30v26M114 30v26M130 30v26M146 30v26M160 30v26" stroke="#0002" stroke-width="4"/><rect x="82" y="224" width="96" height="86" rx="12" fill="#fff"/><g class="words" fill="#0e3b24" font-size="13" font-weight="700" text-anchor="middle"></g>`, 'Your juice bottle');
  const liquid = stage.querySelector('.liquid'), level = stage.querySelector('.level'), words = stage.querySelector('.words');
  const draw = () => {
    const total = on.reduce((t, k) => t + MIX[k][2], 0) || 1, blend = [0, 1, 2].map(c => on.reduce((t, k) => t + MIX[k][1][c] * MIX[k][2], 0) / total);
    // Mixing paint on a screen turns gray fast, so push the color back up a little.
    const gray = (blend[0] + blend[1] + blend[2]) / 3, mix = blend.map(v => Math.round(Math.min(255, Math.max(0, gray + (v - gray) * 1.35))));
    liquid.style.fill = on.length ? `rgb(${mix})` : '#e6f0dc';
    level.style.transform = `translateY(${on.length ? 300 - on.length * 42 : 400}px)`;
    words.innerHTML = on.map((k, i) => `<text x="130" y="${267 + 4 + (i - (on.length - 1) / 2) * 16}">${MIX[k][0]}</text>`).join('');
    out.textContent = on.length ? `${list(on.map(k => MIX[k][0]))}. ${on.length === 5 ? 'That’s a full bottle.' : 'Room for more.'}` : 'An empty bottle. Pick something fresh.';
  };
  root.append(stage, make('div', {class: 'side'}, make('h3', {}, 'Up to five ingredients'), chips(MIX.map(m => m[0]), {max: 5, on, label: 'Ingredients'}, x => { on = x; draw(); }), out));
  draw();
};
