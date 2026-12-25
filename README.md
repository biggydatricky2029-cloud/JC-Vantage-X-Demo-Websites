# JC Vantage X Demo Websites

Static site. Vercel needs no build step: the generated pages are committed.

- `index.html`: searchable home page
- `data/sites.mjs`: content and theme for every demo. Edit this.
- `build.mjs`: regenerates `sites/`, `site.css` and `restaurants.json`. Run `node build.mjs` after an edit.
- `photos/<slug>/`: photos, referenced by file name without `.jpg` as a menu item's fifth value, or in `photo` and `gallery`.

Photos come from each business's own website and belong to that business. Get permission before using them beyond a demo. To take a site's photos down, delete its folder and its `photo`, `gallery` and menu photo references.
