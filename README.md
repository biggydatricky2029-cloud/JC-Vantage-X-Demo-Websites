# JC Vantage X Demo Websites

Demo websites for Austin restaurants and services (and one in Aspen), plus a searchable home page. Every site has its own layout, artwork, colors, fonts and interactive feature. Plain HTML, CSS and JavaScript: Vercel serves the files as they are, with no build step.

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
| Taco Piña, which is fully custom | Facts and menu: `data/added/taco-pina.mjs`. Everything else: `custom/taco-pina/` |

A site can skip the shared layouts and have a page of its own: export a `page` function from its data file, the way `data/added/taco-pina.mjs` does.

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
- `photos/stock/` holds illustrative dish photos from Wikimedia Commons and from Flickr (through Google's Open Images dataset). `data/stock.json` lists the photographer and license for each, and the build writes them to `/credits/`. Keep that page: most of the licenses require it.
- In the data files, `'name'` is a business's own photo and `'@name'` is a stock photo. Each photo has a full version and a 520-pixel version ending in `-s`.

## Good to know

- Contact forms, orders and bookings are for show. Nothing is sent. Taco Piña’s reviews are kept only in the visitor’s own browser.
- Menus and prices come from each business's own site, its delivery listings or details supplied for the pitch. They change, so check them with the owner.
- For a menu that isn't final, add `note: 'Sample menu'` to the site in `data/sites.mjs` and a label appears above it.
- Every page says it's a demo and asks search engines not to list it.
- The build stops with an error if a photo or credit is missing, or if two sites share a feature or page structure.
