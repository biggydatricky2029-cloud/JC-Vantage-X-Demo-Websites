// What the newer Austin sites share: the page around the page, and pictures that know their own size.
// Every site brings its own header, footer, lettering, colors and behavior.
import {readFileSync} from 'node:fs';
export const dims = f => { const b = readFileSync(f), k = b.toString('latin1', 12, 16); if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; if (k === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 16383) + 1, (v >> 14 & 16383) + 1]; } return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; };
export const shell = (slug, {e, photo}) => {
  const P = `/photos/${slug}/`, B = `/sites/${slug}/`, to = k => B + (k ? k + '/' : '');
  // A plain name is the site's own picture. @name is a credited stand-in from photos/stock/.
  const src = (n, big = true) => { if (n[0] !== '@') return `${P}${n}${big ? '' : '-s'}.webp`; const q = photo(n); return big ? q.src : q.small ?? q.src; };
  const pic = (n, alt, sizes, more = 'loading="lazy"') => { const a = src(n), b = src(n, false), [w, h] = dims('.' + a), [sw] = dims('.' + b); return `<img src="${a}"${sw < w ? ` srcset="${b} ${sw}w, ${a} ${w}w" sizes="${sizes}"` : ''} width="${w}" height="${h}" alt="${e(alt)}" decoding="async" ${more}>`; };
  const maps = where => `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(where)}`;
  // script: the page's own file, when it isn't named after the page. fonts: what follows css2? in a Google Fonts address.
  const page = (k, {title, about, theme, icon, fonts, header = '', main, footer = '', after = '', data = {}, script = k || 'home', note = '', css = []}) => `<!DOCTYPE html>
<html lang="en" data-desk="${slug}"${note && ` data-desk-note="${note}"`}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${theme}">
<title>${title} | Demo by JC Vantage X</title>
<meta name="description" content="${e(about)}">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(icon)}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fonts}&amp;display=swap">
${k === 'desk' ? '<link rel="stylesheet" href="/custom/desk/desk.css">\n' : ''}<link rel="stylesheet" href="/custom/kit/kit.css">
${css.map(f => `<link rel="stylesheet" href="/custom/${f}">\n`).join('')}<link rel="stylesheet" href="/custom/${slug}/style.css">
</head>
<body class="p-${k || 'home'}">
<div class="demo">Demo concept by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
${header}
${main}
${footer}
${after}<script type="application/json" id="data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script type="module" src="/custom/desk/apply.js"></script>
<script type="module" src="/custom/${slug}/main.js"></script>
${script ? `<script type="module" src="/custom/${script === 'desk' ? 'desk/desk' : `${slug}/${script}`}.js"></script>\n` : ''}</body>
</html>
`;
  // Every page in one list, for phones
  const sheet = (pages, k, more = '') => `<dialog class="sheet" id="pages" aria-label="All pages"><button class="shut" type="button" data-close>Close</button><ul>${pages.map(([n, t, x]) => `<li><a href="${to(n)}"${n === k ? ' aria-current="page"' : ''}><b>${t}</b>${x ? `<span>${x}</span>` : ''}</a></li>`).join('')}</ul>${more}</dialog>\n`;
  const burger = '<button class="burger" type="button" aria-expanded="false" aria-controls="pages" aria-label="All pages"><i></i><i></i></button>';
  const field = (label, name, attrs = '', tag = 'input') => `<label class="f"><span>${label}</span>${tag === 'input' ? `<input name="${name}" ${attrs}>` : `<textarea name="${name}" ${attrs}></textarea>`}</label>`;
  return {P, B, to, src, pic, maps, page, sheet, burger, field};
};
