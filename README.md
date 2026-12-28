# JC Vantage X Demo Websites

Demo websites for Austin restaurants and services, plus seven restaurants in Aspen and an online shop in San Diego. The home page is split in two, Austin and Aspen, and each half opens that city's own page. Its search covers every demo. Every site has its own layout, artwork, colors, fonts and interactive feature. Plain HTML, CSS and JavaScript: Vercel serves the files as they are, with no build step.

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
| Taco Piña, which is fully custom and has ten pages | Facts, menu, prices, choices and which photo goes with each dish: `data/added/taco-pina.mjs`. Words on the pages: `custom/taco-pina/site.mjs`. Spanish: `custom/taco-pina/es.js`. Looks: `custom/taco-pina/style.css`. Each page has its own script in the same folder. Today’s prices from Toast: see below |
| Bangkok Happy Bowl, which is fully custom and has nine pages | Facts, menu, Thai names and which photo goes with each dish: `data/added/bangkok-happy-bowl.mjs`. What’s in each 3D dish: `custom/happy-bowl/recipes.js`. The stacking game: `custom/happy-bowl/stack.js` and `tower.js`. Words on the pages: `custom/happy-bowl/site.mjs`. Looks: `custom/happy-bowl/style.css` |
| Phatt Pho n’ Sushi, which is fully custom and has eight pages | Facts, menu, what floats in each pho and which photo goes with each dish: `data/added/phatt-pho.mjs`. Words on the pages: `custom/phatt-pho/site.mjs`. Looks: `custom/phatt-pho/style.css`. The soup itself: `custom/phatt-pho/broth.js`. The noodle letters: `custom/phatt-pho/letters.js` and `alphabet.js`. The snowboard that reviews go on: `custom/phatt-pho/reviews.js`. The stickers that came with it: `DECALS` in `custom/phatt-pho/site.mjs` |
| Mawa’s Kitchen, which is fully custom and has ten pages | The chef’s book: `BOOK` in `custom/mawas-kitchen/site.mjs`. Facts, menus, prices, the pantry, press and events: `data/added/mawas-kitchen.mjs`. `plates` in that file says which photo goes with each dish. Words on the pages: `custom/mawas-kitchen/site.mjs`. Looks: `custom/mawas-kitchen/style.css`. The curtain: `custom/mawas-kitchen/curtain.js`. The chocolate writing: `custom/mawas-kitchen/celebrate.js`. The fire on the Crêpe Suzette: `custom/mawas-kitchen/flambe.js`. It burns wherever `photos/mawas-kitchen/flames.webp` is white, so a new photo of the dish needs a new map. `roots` in the data file says how much of each dinner dish comes from Côte d’Ivoire, France and Aspen |
| Aspen Public House, which is fully custom and has ten pages | Facts, menus, prices, the timeline and the opera house’s shows: `data/added/public-house.mjs`. Words on the pages: `custom/public-house/site.mjs`. Looks: `custom/public-house/style.css`. The bill splitter and its cheque: `custom/public-house/teller.js`. The playbill on the invitation page: `custom/public-house/playbill.js`. The place cards: `custom/public-house/parties.js`. The Wheeler’s shows run out in April 2027, so add new ones to `shows` |
| The Big Wrap, which is fully custom, in eight pages | Facts, menu, photos, what’s in each wrap, the hikes, and the names for wraps people roll themselves: `data/added/big-wrap.mjs`. The pages: `custom/big-wrap/site.mjs`. The rolling drawings: `custom/big-wrap/roll.js`. Everything else: `custom/big-wrap/`, with one script per page |
| Silvers, which is fully custom and has nine pages | Facts, menus, builder choices, catering prices and which photo goes with each dish: `data/added/silvers.mjs`. Words on the pages: `custom/silvers/site.mjs`. The 3D bagel: `custom/silvers/bagel.js`. The ski run: `custom/silvers/ski.js`. The season pass: `custom/silvers/pass.js`. The skier and the gondola: `custom/silvers/run.js`. Everything else: `custom/silvers/`, with one script per page |
| Via Piel, which is fully custom and has five pages | Products, prices and contact details: `data/added/via-piel.mjs`. Words on the pages: `custom/via-piel/site.mjs`. Looks: `custom/via-piel/style.css` |
| Las Trancas, which is fully custom and has five pages | Facts, meats, prices, photos and how to ask for each thing in Spanish: `data/added/las-trancas.mjs`. Words on the pages: `custom/las-trancas/site.mjs`. The sentence itself is put together in `custom/las-trancas/order.js`. The branding iron, where guests burn their own brand and it shows up on the front gate: `custom/las-trancas/brand.js`, with the shapes in `mark.js` |
| AustinMed Break, which is fully custom and has five pages | Facts, the star’s eight tiles, sides, prices and photos: `data/added/austinmed-break.mjs`. Words on the pages: `custom/austinmed-break/site.mjs`. The painted pot: `tajine.js`. The skyline, sun, moon and bats: `sky.js`. The tile geometry: `zellige.js`, all in `custom/austinmed-break/` |
| Oragon ATX, which is fully custom and has five pages | Facts, dishes, prices and photos: `data/added/oragon-atx.mjs`. Words on the pages: `custom/oragon-atx/site.mjs`. The jeepney is drawn in `jeepney.mjs`, and the glass you stir is `halo.js`, both in `custom/oragon-atx/` |
| Rosita’s Al Pastor, which is fully custom and has five pages | Facts, the four layers of the menu, prices and photos: `data/added/rositas-al-pastor.mjs`. Words on the pages: `custom/rositas-al-pastor/site.mjs`. The meat you carve: `trompo.js`. The menu you spin: `menu.js`, both in `custom/rositas-al-pastor/` |
| El Borrego de Oro, which is fully custom and has five pages | Facts, the bands of the serape, prices and photos: `data/added/el-borrego-de-oro.mjs`. Words on the pages: `custom/el-borrego-de-oro/site.mjs`. The gold thread: `thread.js`. The ram and the flowers: `shapes.js`, both in `custom/el-borrego-de-oro/` |
| Angie’s, which is fully custom and has five pages | Facts, the spreads of the menu, prices and photos: `data/added/angies.mjs`. Words on the pages: `custom/angies/site.mjs`. The paper city, with the year each building goes up: `street.mjs`. The tortilla: `tortilla.js`. The family table, with who's coming and what they always order: `people.mjs` and `table.js`. All of them are in `custom/angies/` |
| El Pachango, which is fully custom and has five pages | Facts, the four kinds of dish, prices and photos: `data/added/el-pachango.mjs`. Words on the pages: `custom/el-pachango/site.mjs`. The falling dominoes: `dominoes.js`. The game: `play.js`, both in `custom/el-pachango/`. Add `?deal=5` to the game’s address to deal the same hand every time |
| Tan My, which is fully custom and has five pages | Facts, the four panels of the menu, prices and photos, and what’s in each phở: `data/added/tan-my.mjs`. Words on the pages: `custom/tan-my/site.mjs`. The lacquer: `lacquer.js`. The dragon, the bowl and the four seasons: `art.js`, both in `custom/tan-my/` |
| Sabor Cubano El Habanero, which is fully custom and has five pages | Facts, the ten dishes and prices: `data/added/el-habanero.mjs`, in the order they sit in the window. Words on the pages: `custom/el-habanero/site.mjs`. The glass, shutters, tiles and palm: `glass.js`. The room and its sunlight: `room.js`, both in `custom/el-habanero/` |
| ZZIM Korean Grill, which is fully custom and has five pages | Facts, the four shelves, prices and photos: `data/added/zzim.mjs`. A dish that starts with “Lunch” is a lunch special. Words on the pages: `custom/zzim/site.mjs`. The tiger, his pot, the ingredients and the shelf ornaments: `tiger.mjs`. What he says when he’s fed: `feed.js`, both in `custom/zzim/` |
| Lily’s Sandwich, which is fully custom and has five pages | Facts, menu, prices, photos and the tax rate the cash page uses: `data/added/lilys.mjs`. Words on the pages: `custom/lilys/site.mjs`. The water, the ripples and the koi: `pond.js`. What floats where on the home page: `scene.js`. Counting out the bills: `cash.js`, all in `custom/lilys/` |
| Arepera Tu Rincón Venezolano, which is fully custom and has five pages | Facts, the three houses, prices, photos, and which fillings make which arepa: `data/added/tu-rincon.mjs`. Words on the pages: `custom/tu-rincon/site.mjs`. The storm: `storm.js`. The houses, the thatch and the arepa with its fillings: `paint.js`, both in `custom/tu-rincon/` |
| Abo Youssef, which is fully custom and has five pages | Facts, the three scrolls, prices, photos, Arabic names, and how each dish is spelled in hieroglyphs: `data/added/abo-youssef.mjs`. Words on the pages: `custom/abo-youssef/site.mjs`. The sea, the lamp and the beam: `pharos.js`. The carved stone: `stone.js`. The lighthouse, the truck, the papyrus and the library: `paint.js`, all in `custom/abo-youssef/`. The lamp follows the opening hours |
| Taqueria Morales, which is fully custom and has five pages | Facts, the four branches of the menu, prices, photos, and how each dish is said at the window: `data/added/taqueria-morales.mjs`. Words on the pages: `custom/taqueria-morales/site.mjs`. The 3D tree, its shadows and lamps: `tree.js`. The tree is grown by `grow.mjs`, and the leaf frames, vine and branches are drawn by `draw.mjs`; run those only to change the shapes. The game where dinner falls out of the tree: `shake.js`. It gets dark on the page when it gets dark in Austin: `dusk.js` |
| African Market / Nigerian Restaurant, which is fully custom and has five pages | Facts, the menu, prices, photos, and which square of cloth belongs to which dish: `data/added/african-market.mjs`. Words on the pages: `custom/african-market/site.mjs`. The drawings, one for each dish: `motifs.js`. The cloth that hangs, dyes and lights up: `cloth.js`. How the squares are laid out on the home page: `home.js`. The page that turns an order into cloth: `dye.js` |
| Shahi Cafe, which is fully custom and has five pages | Facts, the three halls of the menu, prices and photos: `data/added/shahi-cafe.mjs`. Words on the pages: `custom/shahi-cafe/site.mjs`. The copper pot, its dough seal, the lamps and the steam: `deg.js`. The page where the seal gets broken: `open.js`. The marble flowers and arches: `inlay.js`. The palace wall and the pot’s engraving: `paint.js`. The menu’s arches and the border: `draw.mjs`. The tehari note on the home page knows what day it is: `home.js` |
| Ceviche Love (`custom/ceviche-love/`) | Two shrimp curled into a heart, floating in lime and chile. Click them to squeeze a lime, and they turn from glassy gray to coral where the juice lands. `shrimp.js` is the 3D scene and `paint.js` paints the limes, cucumber, onion, serrano and cilantro into `garnish.webp`. The menu puts each dish inside a slice of citrus. `chemistry/` is a slider from lime to fire: the shrimp cooks as you drag, and it lists the dishes that are raw, cured, mixed or cooked (the last number on each dish in `data/added/ceviche-love.mjs`). |
| El Buen Sazón Nica (`custom/el-buen-sazon-nica/`) | La Gigantona, the giant puppet who dances through Nicaraguan streets at night, with her friend El Enano Cabezón. Drag her or press the button and she spins: her loose arms, skirt, ringlets and ribbons fly, and fireworks go off. When she stops she faces you and says a rhyme about a dish. `gigantona.js` is the 3D scene, and `paint.js` paints the street, the dress and the faces. The menu serves everything on banana leaves and says which dishes are on today. `coplas/` draws a postcard with a rhyme and a name on it, to send or save. The rhymes are in `data/added/el-buen-sazon-nica.mjs`. |
| La Sanguchería (`custom/la-sangucheria/`) | Peruvian chicha posters: hand lettering in fluorescent ink on black paper. The front page is a brick wall of them at night, and you carry a black light. Ink glows where the light falls, and notes in invisible ink show up. `poster.js` draws every poster as four separate inks, `paste.js` pastes them on the wall, and `wall.js` is the light. On `print/` you pull a squeegee down once for each ink, then save the finished poster. Each menu dish is its own small poster. |
| Ben & Lynn’s (`custom/ben-and-lynns/`) | Fried chicken sandwiches, and lettering cut from wood like the restaurant’s own sign. The front page has their real sandwich on the counter, next to a steel pan of YamYum. Drag the chicken in (or press the button) and it comes back glazed and dripping, at the new price, while the headline fills with sauce. `dunk.js` is the counter. On `sauces/` you drag a nugget through four thick sauces (`stir.js`, WebGL2), `club/` walks a hen across 50 stripes to show how many visits a reward takes, and `visit/` answers “Are we open?” for any day and time. The menu keeps a ticket to show at the counter (`ticket.js`). |
| Oye Taquito (`custom/oye-taquito/`) | A mini taco truck whose name means “Hey!”, so everything is about how loud you say it. Hold the button (or use your voice) and ¡OYE! swells to fill the screen while taquitos come running. `voice.js` draws the letters from outlines in `glyphs.js`, and `home.js` is the wall of dots and the tacos. `names/` tells you what a taco is called from what’s in it. `shout/` makes a poster with a friend’s name on it, from a whisper to a shout, to text them: `shout.js` picks the words and `poster.js` draws it. `visit/` is a map of the real streets around the truck, from `streets.mjs`. Menu and prices: `data/added/oye-taquito.mjs` |
| Togi’s Tiny Trucks (`custom/togis-tiny-trucks/`) | Kei trucks on Burnet Road, with nothing but 3D. The front page is a blue lot with the name painted across it and six trucks you can pick up, drop, flick and write on. `shapes.js` models the trucks to their real sizes, `world.js` is the light, shadows and camera, and `lot.js` is the lot. `size/` parks one next to a full-size pickup, to scale. `load/` drops things in the bed until the windshield says no. `terms/` is the fine print in big print, and on `visit/` the tube man only stands up when the lot is open. |
| What the newer Austin sites have in common | `custom/kit/`: the page around the page, opening hours, tabs, maps and forms. Looks, words and behavior belong to each site |
| The owner’s desk, linked at the bottom of each page on the sites that have one | `custom/desk/`. Changes made at a desk stay in the visitor’s own browser. It also prints the menu and QR cards for the tables |
| The picture a link shows in a message, and the icon a site gets on a phone’s home screen | `photos/share/<site>.jpg` and `photos/share/<site>-icon.png`. A site without its own picture uses its card photo |
| The home page and the two city pages, which the build writes to `index.html`, `austin/` and `aspen/` | Words, and which sites come first: `home/home.mjs`. The first ten in Austin drive across the bridge, and every Aspen site has a gondola cabin. The skyline and the mountains: `home/scenes.mjs`. Looks: `home/home.css`. Search, filter buttons, bats and snow: `home/home.js`. The cards: `home/card.mjs`. The pictures their links show: `photos/share/home.jpg`, `austin.jpg` and `aspen.jpg` |
| Which city a demo is in | Its `area`. If that mentions Aspen, it goes on the Aspen page. An online shop is on neither, and gets a line under the two halves |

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
- `photos/taco-pina/` holds the photos the restaurant supplied, cropped so guests and staff aren’t in them. The ones without `p-` that show a whole scene came from screenshots about 400 pixels wide, enlarged twofold: replace them with the originals, under the same names, when you have them. A caption was taken off `molcajete`. `birriamen`, `camarones`, `ceviche`, `chilerim`, `frozen`, `guac`, `menudo`, `pozole`, `quesabirrias`, `sandwich` and `tuna` are the `p-` photos with the background cut away. `wall`, `sun`, `marble` and `planks` were made for the site, and `custom/taco-pina/tile.svg` was redrawn from the tile on the bar.
- `photos/bangkok-happy-bowl/` and `photos/phatt-pho/` hold photos from the restaurants’ online ordering pages, most of them with the background cut away. `bowl`, `card` and `soup` are pictures of the 3D scenes. The 3D dishes are illustrations, not photos of the real food.
- `photos/mawas-kitchen/` and `photos/public-house/` hold photos from the restaurants’ own websites, cropped and color corrected. Some were extended to make room for a title: `opening` has more of the same curtain, and `gallery` has more of the same painted wall. `velvet`, the strip that passes between pages, was cut from that curtain. Public House’s `frame` and `plaster` were made from that same photo of its wall, `teller` was engraved from the public-domain photo of the old bank, and `map/` holds the 1893 map from the Library of Congress in tiles. Nothing about the people in the photos was changed. These two sites use photographs only. Photos in `photos/stock/` that start with `ph-` are stand-in dishes and public-archive pictures for Public House, and the ones that start with `mk-` are stand-in plates and pantry ingredients for Mawa’s Kitchen, the ones that start with `tp-` are stand-in dishes for Taco Piña, the ones that start with `hb-` are stand-in dishes for Bangkok Happy Bowl, the ones that start with `pp-` are stand-in dishes for Phatt Pho, the ones that start with `bw-` are stand-in dishes for the Big Wrap, and the ones that start with `sv-` are stand-in dishes for Silvers. On Mawa’s Kitchen, `paper` is the restaurant’s wallpaper, pieced together from three of its own photos, `evening` is its private room relit as if by lamplight, and `plates/` holds its own dishes.
- `photos/las-trancas/` holds the gate. The poles, posts, painted planks and lettering were drawn for this site. The plate is cut out of a credited stand-in, `lt-cabeza` in `data/stock.json`.
- `photos/rositas-al-pastor/` holds pictures of the pineapple and the slices, taken from the site’s own 3D scene (`still` in `trompo.js`).
- `photos/el-borrego-de-oro/` holds still pictures of the site’s own embroidery, and the felt and the weave, which are generated.
- `photos/la-sangucheria/` holds the wall of posters in two shapes, the invisible-ink notes for each, three posters side by side, and the card. The food photos are credited stand-ins in `photos/stock/`.
- `photos/ben-and-lynns/` comes from the restaurant’s own website. `bun`, `chicken` and `base` are one photo cut into three layers, `glazed` is the same chicken recolored to match their dipped one, and the `nug` pictures are its end piece, plain and in each sauce. The `m-` pictures are their menu photos on pure white, so CSS can blend them into the page. The drinks and soft serve are credited stand-ins in `photos/stock/`.
- `photos/togis-tiny-trucks/` holds pictures rendered from the site’s own 3D scenes. There are no photos.
- `photos/el-buen-sazon-nica/` holds the painted street, dress and faces, the banana leaf, and pictures taken of the 3D scene for the postcard, the story and the card. The food photos are credited stand-ins in `photos/stock/`.
- `photos/ceviche-love/` holds the painted garnishes, the lime you squeeze, and the card pictures. The food photos are credited stand-ins in `photos/stock/`.
- `photos/shahi-cafe/` holds the palace wall, the pot’s engraving, and the menu’s arches and border, all drawn by the scripts in `custom/shahi-cafe/`. The food photos are stand-ins from `photos/stock/`.
- `photos/african-market/` holds only the pictures for links and the home page. The cloth is drawn live by `custom/african-market/motifs.js` and `cloth.js`, and the food photos are stand-ins from `photos/stock/`.
- `photos/taqueria-morales/` holds the grown tree, the trailer’s painted side, the leaf shade, and the leaf, vine and branch drawings, all made by the scripts in `custom/taqueria-morales/`. The food photos are stand-ins from `photos/stock/`.
- `photos/abo-youssef/` holds the lighthouse by day, its lights by night, the papyrus and the library, all drawn by `custom/abo-youssef/paint.js`. The food photos are stand-ins from `photos/stock/`.
- `photos/tu-rincon/` holds the stilt houses, the thatch and the planks, all drawn by `custom/tu-rincon/paint.js`. The food photos are stand-ins from `photos/stock/`.
- `photos/lilys/` holds the lilies, pads, boats, koi and folded banknotes, all drawn by `custom/lilys/paint.js`, and stills of the pond that show until the live one starts. The food photos are stand-ins from `photos/stock/`.
- `photos/zzim/` holds the folding screen and the paper. The screen was painted by `custom/zzim/paint.js`, in a wide version and a tall one for phones. The food photos are stand-ins from `photos/stock/`.
- `photos/tan-my/`, `photos/el-habanero/`, `photos/el-pachango/` and `photos/angies/` hold textures and stills that were generated for those sites. The food photos on all four are stand-ins from `photos/stock/`.
- `photos/big-wrap/` holds photos from eatAspen.com, enlarged and sharpened. `basket` joins two versions of the same photo and has the background cut away; a missing corner of the paper was filled in. The logo in `custom/big-wrap/logo.mjs` was traced from the restaurant’s printed menu.
- `photos/silvers/` holds photos and drawings from silversaspen.com. The `b-` bagels and `wheel` were cut out of one photo and matched to the menu by eye, and `b-poppy` is the plain bagel with seeds added. `three`, `six` and `dozen` are those same bagels laid out together. `skier`, `hat` and `speed` are its own mascot, taken apart so it can move. The logo and mountain in `custom/silvers/art.mjs` were traced from the website. The 3D bagel is an illustration.
- `photos/via-piel/` holds photos from viapiel.com, plus illustrations made for the demo: names starting with `pouch-`, `patch-` or `zoom-`. The pouches are illustrations, not photos of the real packaging.
- `photos/stock/` holds illustrative dish photos from Wikimedia Commons and from Flickr (through Google's Open Images dataset). `data/stock.json` lists the photographer and license for each, and the build writes them to `/credits/`. Keep that page: most of the licenses require it.
- In the data files, `'name'` is a business's own photo and `'@name'` is a stock photo. Each photo has a full version and a 520-pixel version ending in `-s`.

## Taco Piña and Toast

Guests order and pay on the restaurant's own Toast page, so orders reach the kitchen the way they always have. Every order button opens that page, always in the same tab, so a guest's cart there keeps filling up. This needs no setup.

**With a key from the restaurant's Toast account**, the website also shows today's prices from Toast, marks what's sold out, and opens each dish directly. The key can only read. It can't change anything in Toast.

**To add it**, the restaurant's owner should:

1. Sign in to Toast Web and open **Integrations → Toast API access → Manage credentials**. Toast only shows this with its Restaurant Management Suite Essentials plan or higher, and to people with the "Manage Integrations" permission.
2. Choose **Create new credentials → Standard API**. Call it "Website", tick only `menus:read` and `stock:read`, choose the location, and confirm.
3. In Vercel, open this project, then **Settings → Environment Variables**. Add `TACO_PINA_TOAST_ID` with the client ID and `TACO_PINA_TOAST_SECRET` with the client secret. Then redeploy.
4. Open `/sites/taco-pina/desk/` and scroll down to **Toast**. It says whether the key works, and lists every dish, its name and price in Toast, and what's missing.

Paste both parts straight into Vercel. Toast turns off a secret that's been emailed, texted or put in a repository.

**How it behaves**

- Changes in Toast show up here within a few minutes.
- Dishes are matched by name. If Toast calls a dish something else, add that name to its `also` list in `data/added/taco-pina.mjs`.
- A dish that isn't in Toast keeps the website's own price, and its button opens the whole ordering page. A dish that Toast doesn't sell online loses its button.
- If Toast is down or the key stops working, the website goes back to its own prices.
- Guests can't pay on the website itself. Toast only takes orders from integrations it has approved. To ask for that, the owner contacts their Toast representative about a [custom integration](https://doc.toasttab.com/doc/devguide/apiCustomIntegrationOverview.html).

| Setting | What it's for |
| --- | --- |
| `TACO_PINA_TOAST_ID` and `TACO_PINA_TOAST_SECRET` | The two parts of the key |
| `TACO_PINA_TOAST_RESTAURANT` | Optional. The restaurant's ID in Toast, if it isn't the one in `server/taco-pina.mjs`. Toast emails it when the key is made |
| `TACO_PINA_TOAST_HOST` | Optional. Toast's API address, if it isn't `https://ws-api.toasttab.com` |

The code is in `server/` and `api/taco-pina/`. To connect another restaurant, copy `server/taco-pina.mjs` and `api/taco-pina/menu.mjs`.

## Good to know

- Contact forms, orders and bookings are for show. Nothing is sent. Reviews on Bangkok Happy Bowl and Phatt Pho n’ Sushi are kept only in the visitor’s own browser. A few things do lead somewhere real: Taco Piña’s order buttons open its Toast page, its catering form writes an email to the restaurant, and its review page opens Google; Via Piel’s checkout opens viapiel.com with those items in the cart, “Find a table” on Mawa’s Kitchen opens its OpenTable page with the party, day and time filled in, and the order buttons on Silvers open its Toast pages.
- Events on Mawa’s Kitchen take themselves off the site after the date at the start of each one in the data file.
- Menus and prices come from each business's own site, its delivery listings or details supplied for the pitch. They change, so check them with the owner.
- For a menu that isn't final, add `note: 'Sample menu'` to the site in `data/sites.mjs` and a label appears above it.
- Every page says it's a demo and asks search engines not to list it.
- The build stops with an error if a photo or credit is missing, or if two sites share a feature or page structure.
