# JC Vantage X Demo Websites

Demo websites for Austin restaurants and services, plus seven restaurants in Aspen, an online shop in San Diego and a searchable home page. Every site has its own layout, artwork, colors, fonts and interactive feature. Plain HTML, CSS and JavaScript: Vercel serves the files as they are, with no build step.

## Edit a site

| To change | Edit |
| --- | --- |
| Names, menus, prices, hours, contact details | `data/sites.mjs` (first 30 sites) |
| Colors, fonts, section order, which layout each part uses | `data/design.mjs` (first 30 sites) |
| Hand-drawn borders and artwork | `data/art.mjs` (first 30 sites) |
| All of the above, for every site added later | `data/added/<site>.mjs` |
| One site's styling | `looks/<site>.css` |
| One site's interactive feature | `features/<feature>.js` |
| What all sites share | `site.css`, `app.js`, `build.mjs` |
| Taco Piña, which is fully custom and has nine pages | Facts, menu, prices and which photo goes with each dish: `data/added/taco-pina.mjs`. Words on the pages: `custom/taco-pina/site.mjs`. Spanish: `custom/taco-pina/es.js`. Looks: `custom/taco-pina/style.css`. Each page has its own script in the same folder |
| Bangkok Happy Bowl, which is fully custom and has nine pages | Facts, menu, Thai names and which photo goes with each dish: `data/added/bangkok-happy-bowl.mjs`. What’s in each 3D dish: `custom/happy-bowl/recipes.js`. The stacking game: `custom/happy-bowl/stack.js` and `tower.js`. Words on the pages: `custom/happy-bowl/site.mjs`. Looks: `custom/happy-bowl/style.css` |
| Phatt Pho n’ Sushi, which is fully custom and has eight pages | Facts, menu, what floats in each pho and which photo goes with each dish: `data/added/phatt-pho.mjs`. Words on the pages: `custom/phatt-pho/site.mjs`. Looks: `custom/phatt-pho/style.css`. The soup itself: `custom/phatt-pho/broth.js`. The noodle letters: `custom/phatt-pho/letters.js` and `alphabet.js`. The snowboard that reviews go on: `custom/phatt-pho/reviews.js`. The stickers that came with it: `DECALS` in `custom/phatt-pho/site.mjs` |
| Mawa’s Kitchen, which is fully custom and has ten pages | The chef’s book: `BOOK` in `custom/mawas-kitchen/site.mjs`. Facts, menus, prices, the pantry, press and events: `data/added/mawas-kitchen.mjs`. `plates` in that file says which photo goes with each dish. Words on the pages: `custom/mawas-kitchen/site.mjs`. Looks: `custom/mawas-kitchen/style.css`. The curtain: `custom/mawas-kitchen/curtain.js`. The chocolate writing: `custom/mawas-kitchen/celebrate.js`. The fire on the Crêpe Suzette: `custom/mawas-kitchen/flambe.js`. It burns wherever `photos/mawas-kitchen/flames.webp` is white, so a new photo of the dish needs a new map. `roots` in the data file says how much of each dinner dish comes from Côte d’Ivoire, France and Aspen |
| Aspen Public House, which is fully custom and has ten pages | Facts, menus, prices, the timeline and the opera house’s shows: `data/added/public-house.mjs`. Words on the pages: `custom/public-house/site.mjs`. Looks: `custom/public-house/style.css`. The bill splitter and its cheque: `custom/public-house/teller.js`. The playbill on the invitation page: `custom/public-house/playbill.js`. The place cards: `custom/public-house/parties.js`. The Wheeler’s shows run out in April 2027, so add new ones to `shows` |
| The Big Wrap, which is fully custom, in eight pages | Facts, menu, photos, what’s in each wrap, the hikes, and the names for wraps people roll themselves: `data/added/big-wrap.mjs`. The pages: `custom/big-wrap/site.mjs`. The rolling drawings: `custom/big-wrap/roll.js`. Everything else: `custom/big-wrap/`, with one script per page |
| Silvers, which is fully custom and has nine pages | Facts, menus, builder choices, catering prices and which photo goes with each dish: `data/added/silvers.mjs`. Words on the pages: `custom/silvers/site.mjs`. The 3D bagel: `custom/silvers/bagel.js`. The ski run: `custom/silvers/ski.js`. The season pass: `custom/silvers/pass.js`. The skier and the gondola: `custom/silvers/run.js`. Everything else: `custom/silvers/`, with one script per page |
| Via Piel, which is fully custom and has five pages | Products, prices and contact details: `data/added/via-piel.mjs`. Words on the pages: `custom/via-piel/site.mjs`. Looks: `custom/via-piel/style.css` |
| The owner’s desk, linked at the bottom of each page on the sites that have one | `custom/desk/`. Changes made at a desk stay in the visitor’s own browser. It also prints the menu and QR cards for the tables |
| The picture a link shows in a message, and the icon a site gets on a phone’s home screen | `photos/share/<site>.jpg` and `photos/share/<site>-icon.png`. A site without its own picture uses its card photo |
| Which sites come first on the home page | `first` in `index.html` |

A site can skip the shared layouts and have a page of its own: export a `page` function from its data file, the way `data/added/taco-pina.mjs` does. Return one page, or an object with several, the way `custom/via-piel/site.mjs` does.

To add a site with the shared layouts, create `data/added/<site>.mjs`, `looks/<site>.css` and `features/<feature>.js`. The comments at the top of `data/design.mjs` list the layouts to choose from.

Then rebuild and commit the result:

```bash
node build.mjs
```

To preview it, run this and open http://localhost:8000:

```bash
python3 -m http.server
```

Pages use absolute paths, so opening the HTML files directly won't work.

## Photos

- `photos/<site>/` holds photos from that business's own website. They belong to the business. **Get its permission before using them beyond a pitch.** To stop using one, point the dish at a different photo in `data/sites.mjs` or `data/design.mjs`, rebuild, and delete the file.
- `photos/taco-pina/` holds the photos supplied for that demo, cropped so guests and staff aren’t in them. Names without `p-` are the same photos with the background cut away. The same rule applies: check who took them before using them beyond a pitch.
- `photos/bangkok-happy-bowl/` and `photos/phatt-pho/` hold photos from the restaurants’ online ordering pages, most of them with the background cut away. `bowl`, `card` and `soup` are pictures of the 3D scenes. The 3D dishes are illustrations, not photos of the real food.
- `photos/mawas-kitchen/` and `photos/public-house/` hold photos from the restaurants’ own websites, cropped and color corrected. Some were extended to make room for a title: `opening` has more of the same curtain, and `gallery` has more of the same painted wall. `velvet`, the strip that passes between pages, was cut from that curtain. Public House’s `frame` and `plaster` were made from that same photo of its wall, `teller` was engraved from the public-domain photo of the old bank, and `map/` holds the 1893 map from the Library of Congress in tiles. Nothing about the people in the photos was changed. These two sites use photographs only. Photos in `photos/stock/` that start with `ph-` are stand-in dishes and public-archive pictures for Public House, and the ones that start with `mk-` are stand-in plates and pantry ingredients for Mawa’s Kitchen, the ones that start with `tp-` are stand-in dishes for Taco Piña, the ones that start with `hb-` are stand-in dishes for Bangkok Happy Bowl, the ones that start with `pp-` are stand-in dishes for Phatt Pho, the ones that start with `bw-` are stand-in dishes for the Big Wrap, and the ones that start with `sv-` are stand-in dishes for Silvers. On Mawa’s Kitchen, `paper` is the restaurant’s wallpaper, pieced together from three of its own photos, `evening` is its private room relit as if by lamplight, and `plates/` holds its own dishes.
- `photos/big-wrap/` holds photos from eatAspen.com, enlarged and sharpened. `basket` joins two versions of the same photo and has the background cut away; a missing corner of the paper was filled in. The logo in `custom/big-wrap/logo.mjs` was traced from the restaurant’s printed menu.
- `photos/silvers/` holds photos and drawings from silversaspen.com. The `b-` bagels and `wheel` were cut out of one photo and matched to the menu by eye, and `b-poppy` is the plain bagel with seeds added. `three`, `six` and `dozen` are those same bagels laid out together. `skier`, `hat` and `speed` are its own mascot, taken apart so it can move. The logo and mountain in `custom/silvers/art.mjs` were traced from the website. The 3D bagel is an illustration.
- `photos/via-piel/` holds photos from viapiel.com, plus illustrations made for the demo: names starting with `pouch-`, `patch-` or `zoom-`. The pouches are illustrations, not photos of the real packaging.
- `photos/stock/` holds illustrative dish photos from Wikimedia Commons and from Flickr (through Google's Open Images dataset). `data/stock.json` lists the photographer and license for each, and the build writes them to `/credits/`. Keep that page: most of the licenses require it.
- In the data files, `'name'` is a business's own photo and `'@name'` is a stock photo. Each photo has a full version and a 520-pixel version ending in `-s`.

## Good to know

- Contact forms, orders and bookings are for show. Nothing is sent. Reviews on Taco Piña, Bangkok Happy Bowl and Phatt Pho n’ Sushi are kept only in the visitor’s own browser. Three things do lead somewhere real: Via Piel’s checkout opens viapiel.com with those items in the cart, “Find a table” on Mawa’s Kitchen opens its OpenTable page with the party, day and time filled in, and the order buttons on Silvers open its Toast pages.
- Events on Mawa’s Kitchen take themselves off the site after the date at the start of each one in the data file.
- Menus and prices come from each business's own site, its delivery listings or details supplied for the pitch. They change, so check them with the owner.
- For a menu that isn't final, add `note: 'Sample menu'` to the site in `data/sites.mjs` and a label appears above it.
- Every page says it's a demo and asks search engines not to list it.
- The build stops with an error if a photo or credit is missing, or if two sites share a feature or page structure.
