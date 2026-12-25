# JC Vantage X Demo Websites

Static site. Vercel needs no build step: the generated pages are committed.

- `index.html`: searchable home page
- `data/sites.mjs`: content and theme for every demo. Edit this.
- `build.mjs`: regenerates `sites/`, `site.css` and `restaurants.json`. Run `node build.mjs` after an edit.
- `photos/`: food photos. Reference one as the fifth value of a menu item, e.g. `'/photos/suerte-suadero.jpg'`.
