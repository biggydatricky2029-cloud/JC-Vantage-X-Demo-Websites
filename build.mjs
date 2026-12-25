import {mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {sites} from './data/sites.mjs';
const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const icons = {
 cup:'<path d="M20 38h48v22a16 16 0 0 1-16 16H36a16 16 0 0 1-16-16zM68 44h6a9 9 0 0 1 0 18h-6M14 84h60M34 28c-5-6 5-8 0-15M50 28c-5-6 5-8 0-15"/>',
 glass:'<path d="M28 26h44l-6 60H34zM30 44h40M54 26l8-16h10"/>',
 taco:'<path d="M10 70a40 40 0 0 1 80 0zM20 50c0-9 9-12 13-7 3-9 14-11 18-4 6-7 17-4 18 4 7-3 13 2 12 9M34 60h1M50 54h1M64 61h1"/>',
 bread:'<path d="M12 56c0-18 16-28 38-28s38 10 38 28-10 20-38 20-38-2-38-20zM34 38l8 14M50 35l8 14M66 38l6 11"/>',
 burger:'<path d="M16 44c0-16 14-24 34-24s34 8 34 24zM14 54c8 7 12 7 18 0 6 7 12 7 18 0 6 7 12 7 18 0 6 7 10 7 18 0M16 68h68v4a10 10 0 0 1-10 10H26a10 10 0 0 1-10-10zM40 32h1M54 29h1M64 36h1"/>',
 plate:'<circle cx="50" cy="50" r="28"/><circle cx="50" cy="50" r="17"/><path d="M10 24v18a5 5 0 0 0 5 5v32M90 24c-8 6-8 22-4 28v27"/>',
 leaf:'<path d="M20 80C14 40 40 18 82 18c2 42-20 66-62 62zM20 80l40-40M42 58V42M42 58h18"/>',
 cone:'<path d="M32 50l18 40 18-40M28 50h44M30 50a20 20 0 1 1 40 0M42 50l14 27M58 50L44 77"/>',
 cookie:'<circle cx="50" cy="50" r="33"/><path d="M38 38h1M60 34h1M52 54h1M34 60h1M66 60h1M50 72h1"/>',
 dumpling:'<path d="M12 66c0-22 18-34 38-34s38 12 38 34c0 10-76 10-76 0zM50 32c-4-6-2-12 0-14 2 2 4 8 0 14M50 32c-8 6-14 14-15 24M50 32c8 6 14 14 15 24M50 32v26"/>',
 bowl:'<path d="M10 48h80c0 22-14 36-40 36S10 70 10 48zM22 48c2-10 12-8 14-14 4 8 14 2 18 8 4-8 18-4 22 6M60 34l24-20M68 38l22-16"/>',
 steak:'<path d="M18 52c0-20 18-30 36-28 20 2 32 16 28 30-3 12-16 10-22 18-8 12-42 8-42-20z"/><circle cx="58" cy="44" r="7"/><path d="M30 50c2-8 6-11 12-13"/>',
 pizza:'<path d="M50 88L16 28c20-14 48-14 68 0zM20 35c18-11 42-11 60 0"/><circle cx="42" cy="46" r="5"/><circle cx="60" cy="48" r="5"/><circle cx="50" cy="65" r="5"/>',
 fish:'<path d="M12 50c14-24 42-26 60-4l16-14v36L72 54c-18 22-46 20-60-4zM30 46h1M44 36c6 8 6 20 0 28"/>',
 drop:'<path d="M50 12c16 22 26 34 26 48a26 26 0 0 1-52 0c0-14 10-26 26-48zM36 60a14 14 0 0 0 12 14"/>',
 wrench:'<path d="M62 14a20 20 0 0 0-18 28L16 70a10 10 0 0 0 14 14l28-28a20 20 0 0 0 27-24L72 44l-12-4-4-12z"/>'};
const icon = k => { if (!icons[k]) throw Error('No icon ' + k); return `<svg viewBox="0 0 100 100" aria-hidden="true">${icons[k]}</svg>`; };
const css = `*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font:400 1.0625rem/1.6 var(--body)}a{color:inherit}h1,h2{font-family:var(--head);font-weight:var(--hw,400);line-height:1.08;margin:0;overflow-wrap:break-word;text-wrap:balance}h1{font-size:clamp(2.5rem,7vw,5rem)}h2{font-size:clamp(1.8rem,4vw,2.8rem);margin-bottom:28px}h3{font-size:1.12rem;margin:0;line-height:1.3}p{margin:0 0 16px}svg{fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;display:block}.w{max-width:1120px;margin:auto;padding-left:20px;padding-right:20px}
.demo{background:#111;color:#fff;font:14px/1.4 system-ui,sans-serif;padding:9px 20px;text-align:center}.demo a{color:#fff}
nav{display:flex;justify-content:space-between;align-items:center;gap:20px;padding-top:16px;padding-bottom:16px}nav b{font-family:var(--head);font-weight:var(--hw,400);font-size:1.15rem;line-height:1.2}nav div{display:flex;gap:20px}nav a{text-decoration:none;padding:8px 0}nav a:hover{text-decoration:underline}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}.btn{display:inline-block;background:var(--acc);color:var(--on);border:2px solid var(--acc);padding:12px 22px;font:600 1rem var(--body);text-decoration:none;border-radius:var(--r);cursor:pointer}.btn.alt{background:none;color:inherit;border-color:currentColor}.btn:hover{filter:brightness(1.12)}:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.lead{font-size:1.25rem;max-width:34ch;margin:20px 0 0}.art{color:var(--acc)}.split .w{display:grid;grid-template-columns:1.25fr 1fr;gap:48px;align-items:center;padding-top:56px;padding-bottom:80px}.split .art{background:var(--panel);border-radius:var(--r);padding:12%}
.center{text-align:center}.center .w{padding-top:48px;padding-bottom:80px}.center .art{width:150px;margin:0 auto 20px}.center .lead{margin:20px auto 0}.center .btns{justify-content:center}
.banner{background:var(--acc);color:var(--on);overflow:hidden}.banner .w{position:relative;padding-top:90px;padding-bottom:90px}.banner .art{position:absolute;right:-30px;top:50%;width:380px;transform:translateY(-50%) rotate(-8deg);color:var(--on);opacity:.22}.banner .t{position:relative;max-width:760px}.banner .btn{background:var(--on);color:var(--acc);border-color:var(--on)}.banner .btn.alt{background:none;color:var(--on)}
.ph img{display:block;width:100%;height:100%;object-fit:cover}.split .ph{padding:0;overflow:hidden;aspect-ratio:1}.center .ph{width:100%;height:min(56vh,460px);border-radius:var(--r);overflow:hidden;margin-bottom:32px}.banner .ph{inset:0 0 0 auto;width:46%;transform:none;opacity:1}.banner:has(.ph) .w{padding-top:110px;padding-bottom:110px}.banner:has(.ph) .t{max-width:50%}.banner:has(.ph){position:relative}.banner:has(.ph) .w{position:static}.gal img:only-child{aspect-ratio:21/9}.gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-top:36px}.gal img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--r)}
section{padding:72px 0}.menu{background:var(--panel)}.note{border-left:4px solid var(--acc);padding-left:14px;margin:-8px 0 28px}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:28px 22px}.pic{aspect-ratio:4/3;background:var(--bg);color:var(--acc);border-radius:var(--r);display:grid;place-items:center;overflow:hidden;margin-bottom:14px}.pic svg{width:38%}.pic img{width:100%;height:100%;object-fit:cover}.row{display:flex;justify-content:space-between;gap:16px}.price{font-weight:600;white-space:nowrap}.item p{margin:4px 0 0}
.board{display:grid;grid-template-columns:1fr 1fr;gap:0 56px}.board .item{display:grid;grid-template-columns:84px 1fr;gap:18px;align-items:center;padding:16px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 25%,transparent)}.board .pic{aspect-ratio:1;margin:0}.board .pic svg{width:58%}
.two{display:grid;grid-template-columns:1fr 1fr;gap:56px}.two h3{margin:22px 0 4px}.two p{margin:0;overflow-wrap:anywhere}.about p{font-size:1.25rem;max-width:60ch;margin:0}
label{display:block;font-weight:600;margin-bottom:16px}input,textarea{display:block;width:100%;margin-top:6px;padding:12px;font:inherit;font-weight:400;background:var(--panel);color:inherit;border:1.5px solid color-mix(in srgb,var(--ink) 55%,transparent);border-radius:min(var(--r),10px)}textarea{min-height:120px}#ok{margin-top:14px;font-weight:600}
footer{padding:28px 0;border-top:1px solid color-mix(in srgb,var(--ink) 25%,transparent);font-size:.95rem}
@media(max-width:760px){.split .w,.two,.board{grid-template-columns:1fr}.split .w{gap:32px;padding-top:28px;padding-bottom:56px}.split .art{padding:8% 28%}.two{gap:44px}.split .ph{padding:0;aspect-ratio:4/3}.center .ph{height:260px}.banner .ph{position:static;width:auto;height:240px;margin-bottom:28px}.banner:has(.ph) .w{padding-top:20px;padding-bottom:56px}.banner:has(.ph) .t{max-width:none}section{padding:52px 0}.banner .w{padding-top:64px;padding-bottom:64px}.banner .art{width:260px}.banner .ph{width:auto}.gal img:only-child{aspect-ratio:4/3}.cards{gap:18px}.cards .item:has(svg){display:grid;grid-template-columns:84px 1fr;gap:18px;align-items:center}.cards .item:has(svg) .pic{aspect-ratio:1;margin:0}.cards .item:has(svg) svg{width:58%}nav div{gap:16px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`;
// Bold weight only where the display font has one.
const bold = new Set(['Fraunces','Syne','Bitter','Oswald','Space Grotesk','Zilla Slab','Baloo 2','Playfair Display','Shippori Mincho','Cinzel','Cormorant Garamond']);
function page(s, i) {
 const [bg, ink, acc, on, panel] = s.theme, [head, body] = s.font.split('|'), b = bold.has(head);
 const fam = f => f.replace(/ /g, '+');
 const fonts = `https://fonts.googleapis.com/css2?family=${fam(head)}${b ? ':wght@600' : ''}${head === body ? '' : `&family=${fam(body)}`}&display=swap`;
 const word = s.service ? 'Services' : 'Menu';
 const main = s.order ? [s.order, 'Order online'] : s.phone ? ['tel:+1' + s.phone.replace(/\D/g, ''), 'Call ' + s.phone] : ['#contact', 'Get in touch'];
 const pic = p => `/photos/${s.slug}/${p}.jpg`;
 const art = s.photo ? `<div class="art ph"><img src="${pic(s.photo[0])}" alt="${e(s.photo[1])}"></div>` : `<div class="art">${icon(s.art ?? s.menu[0][3])}</div>`;
 const text = `<div class="t"><h1>${e(s.name)}</h1><p class="lead">${e(s.tag)}</p><div class="btns"><a class="btn" href="${e(main[0])}">${e(main[1])}</a><a class="btn alt" href="#menu">See the ${word.toLowerCase()}</a></div></div>`;
 const items = s.menu.map(([n, d, p, k, photo]) => `<div class="item"><div class="pic">${photo ? `<img src="${pic(photo)}" alt="${e(n)}" loading="lazy">` : icon(k)}</div><div><div class="row"><h3>${e(n)}</h3>${p ? `<span class="price">${e(p)}</span>` : ''}</div>${d ? `<p>${e(d)}</p>` : ''}</div></div>`).join('\n');
 const hasPhotos = s.photo || s.gallery || s.menu.some(m => m[4]);
 const info = [];
 if (s.address) info.push(`<h3>${s.address.length > 1 ? 'Locations' : 'Address'}</h3>` + s.address.map(a => `<p><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(s.name + ' ' + a)}">${e(a)}</a></p>`).join(''));
 if (s.phone) info.push(`<h3>Phone</h3><p><a href="tel:+1${s.phone.replace(/\D/g, '')}">${e(s.phone)}</a>${s.phoneNote ? `<br>${e(s.phoneNote)}` : ''}</p>`);
 if (s.email) info.push(`<h3>Email</h3><p><a href="mailto:${e(s.email)}">${e(s.email)}</a></p>`);
 info.push(`<h3>Hours</h3><p>${s.hours ? s.hours.map(e).join('<br>') : 'Contact us for current hours.'}</p>`);
 if (s.social) info.push(`<h3>Follow</h3><p><a href="${e(s.social)}">${s.social.includes('instagram') ? 'Instagram' : 'Facebook'}</a></p>`);
 return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${e(s.name)} | Demo by JC Vantage X</title>
<meta name="description" content="${e(s.about)}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${e(fonts)}">
<link rel="stylesheet" href="/site.css">
<style>:root{--bg:${bg};--ink:${ink};--acc:${acc};--on:${on};--panel:${panel};--head:"${head}",Georgia,serif;--body:"${body}",system-ui,sans-serif;--hw:${b ? 600 : 400};--r:${[0, 14, 4][i % 3]}px}</style>
</head>
<body>
<div class="demo">Demo concept by JC Vantage X. Not the official website. <a href="/">All demos</a></div>
<header><nav class="w"><b>${e(s.name)}</b><div><a href="#menu">${word}</a><a href="#contact">Contact</a></div></nav></header>
<main>
<div class="${s.hero}"><div class="w">${s.hero === 'split' ? text + art : art + text}</div></div>
<section class="menu" id="menu"><div class="w"><h2>${word}</h2>
${s.sample ? '<p class="note">Sample menu. The real items, prices and photos go here.</p>' : ''}
<div class="${s.list}">
${items}
</div></div></section>
<section class="about"><div class="w"><h2>About</h2><p>${e(s.about)}</p>${s.gallery ? `<div class="gal">${s.gallery.map(([f, a]) => `<img src="${pic(f)}" alt="${e(a)}" loading="lazy">`).join('')}</div>` : ''}</div></section>
<section id="contact"><div class="w two"><div><h2>Find us</h2>${info.join('\n')}</div>
<form><h2>Send a message</h2><label>Name<input name="name" autocomplete="name" required></label><label>Email<input type="email" name="email" autocomplete="email" required></label><label>Message<textarea name="message" required></textarea></label><button class="btn">Send message</button><p id="ok" role="status"></p></form></div></section>
</main>
<footer><div class="w">${e(s.name)}, Austin, Texas${hasPhotos ? `. Photos from <a href="${e(s.site)}">the business’s own website</a>, used for this demo only.` : ''}</div></footer>
<script>document.querySelector('form').addEventListener('submit',function(e){e.preventDefault();this.reset();document.getElementById('ok').textContent='This is a demo, so nothing was sent.'})</script>
</body>
</html>
`;
}
rmSync('sites', {recursive: true, force: true});
sites.forEach((s, i) => { mkdirSync(`sites/${s.slug}`, {recursive: true}); writeFileSync(`sites/${s.slug}/index.html`, page(s, i)); });
writeFileSync('site.css', css + '\n');
writeFileSync('restaurants.json', JSON.stringify(sites.map(s => ({name: s.name, cuisine: s.cuisine, neighborhood: s.area ?? '', type: s.type, items: s.menu.map(m => m[0]).join(' '), url: `/sites/${s.slug}/`, bg: s.theme[0], ink: s.theme[1], accent: s.theme[2]})), null, 1) + '\n');
console.log(sites.length + ' sites built');
