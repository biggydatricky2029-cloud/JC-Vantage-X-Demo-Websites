# A home you can walk through, made from its listing photos

Visitors tap, or press an arrow key, and walk to the next spot in one unbroken move. They can drag to look all the way around.
Every wall, floor and sofa takes its color from the photos that really saw it. Where no photo looked, the home's own paint, doors and floors carry on.
At each stop the real photo shows, whole and sharp.

**Never stretch a photo.** If a spot was only seen at a slant or from far off, the plain paint shows instead. That rule is what keeps it from looking blurry.

## What runs on the website

- `custom/pine-and-paul/stroll.js` draws the rooms from the photos and finds the way through the doors.
- `custom/pine-and-paul/house.js` is the camera: the walk, looking around, the model seen from above.
- `custom/pine-and-paul/walk.js` is everything around it: rooms list, tour, map, tape measure, furniture.
- `photos/<site>/<home>/` has the photos, plus what these tools make: `walk.json` (surfaces and routes), `light.webp` (paint and light), `floor.webp` (floors close up), `out.webp` (the view outside), `tint.bin` (evens out the photos' colors), and one `.bin` a photo (the shape of its furniture).

## Making a new home

Needs Python with `numpy scipy opencv-python-headless numba shapely pillow mapbox_earcut torch transformers`, and Node with Playwright. The outlines come from `facebook/sam-vit-base`, the matches between photos from `zju-community/efficientloftr`.

`bash tools/walkthrough/walk/start.sh <work folder> <site>` copies the tools into a work folder. Then, inside it, with `k` standing for the home:

1. **The rooms, `k.json`.**
   - With a floor plan: trace it (see `azinger.py`), then `match.py`, `ba.py` and `bend.py` settle the cameras and walls together.
   - Without one: `lens.py` works out how each camera was held from the straight edges in the photo. `measure.py` then reads real sizes off it. Check the scale against a door (6 ft 8), a counter (3 ft) or a table (2 ft 6). Write the rooms in a small file like `homes/plan-ba.py`, which three phone photos were enough for.
   - `lines.py k out.jpg 4` draws the model over every photo. The lines must sit on the real edges before you go on.
2. **Settings, `conf-k.py`.** What each floor is made of, a clean patch of each for its texture, and a photo of the view outside. `above.py` shows a floor from straight above: tiles must come out square. Then `detail.py k` and `env.py k`.
3. **Furniture, `spec-k.py`.** For each piece, a box around it in each photo and a few points on it, in percent. `embed.py` first, then `run.py k` outlines and places them (`run.jpg` shows how well). `builtin.py` does the same for cabinets and appliances, `fans.py` for ceiling fans. Empty rooms need almost nothing.
4. **Build.** `shapes.sh k`, then `every.sh k <stops>`. `paint.sh k` redoes only the colors.
5. **Look.** `tour2.sh k 6` photographs the whole walk. `round.sh k <stops>` looks all the way around from every stop. `holes.py k` finds any gap you could see daylight through. `BARE=1` leaves the photos out, which shows the plain paint underneath: if that looks like a clean house, the rest will too.
6. `put.sh k` copies it into the website and builds.

## What goes wrong, and why

- **A smear or a stripe:** a photo is being used where it barely saw the surface, or a wall is painted by a photo from the room behind it.
- **A picture of a door on a wall:** an open door in the photo that isn't in the model. Add it to `doors`.
- **Blue slits:** a gap between two walls or round a window. `holes.py` lists them.
- **Furniture that tears or hangs in the air:** its box is the wrong size. Look at `run.jpg`.
- **A room in the wrong color:** rooms painted differently need `ZONES` in the settings. An unfinished garage goes in `ROUGH`.

The other files here (`marks.py`, `solve.py`, `three.py`, `azinger.py`, `mk.py`, `fly.py`) made the first models and the fly-overs of the new developments. Running `azinger.py` or `three.py` again would overwrite the finished homes.
