# A home you can walk through, made from its listing photos

Visitors tap, or press an arrow key, and walk to the next spot in one unbroken move. They can drag to look all the way around.
Every wall, floor and sofa takes its color from the photos that really saw it. Where no photo looked, the home's own paint, doors and floors carry on.
At each stop the real photo shows, whole and sharp.

**Never stretch a photo.** If a spot was only seen at a slant or from far off, the plain paint shows instead. That rule is what keeps it from looking blurry.

## What runs on the website

- `custom/kit/walk/stroll.js` draws the rooms from the photos and finds the way through the doors.
- `custom/kit/walk/house.js` is the camera: the walk, looking around, the model seen from above.
- `custom/kit/walk/walk.js` is everything around it: rooms list, tour, map, tape measure, furniture.
- `photos/<site>/<home>/` has the photos, plus what these tools make: `walk.json` (surfaces and routes), `light.webp` (paint and light), `floor.webp` (floors close up), `out.webp` (the view outside), `tint.bin` (evens out the photos' colors), and one `.bin` a photo (the shape of its furniture).

## Making a new home

Needs Python with `numpy scipy opencv-python-headless numba shapely pillow mapbox_earcut torch transformers`, and Node with Playwright. The outlines come from `facebook/sam-vit-base`, the matches between photos from `zju-community/efficientloftr`.

`bash tools/walkthrough/walk/start.sh <work folder> <site>` copies the tools into a work folder. Then, inside it, with `k` standing for the home:

1. **The rooms, `k.json`.**
   - With a floor plan: trace it (see `azinger.py`), then `match.py`, `ba.py` and `bend.py` settle the cameras and walls together.
   - Without one: `lens.py` works out how each camera was held from the straight edges in the photo. `measure.py` then reads real sizes off it. Check the scale against a door (6 ft 8), a counter (3 ft) or a table (2 ft 6). Write the rooms in a small file like `homes/plan-ba.py`, which three phone photos were enough for.
   - **With nothing but the photos, this is the quickest way.** The computing takes a few minutes for a dozen photos. Reading the corners takes the rest.
     1. `first.py <folder> rough.txt k0.json` reads each photo's angle and lens off its own straight lines, into `angles.json`. `rough.txt` says roughly which way each photo looks.
     2. Read the corners by eye. `pxgrid.py k out.jpg 07` prints a photo with pixel numbers along the edges. Put each corner that shows in two or more photos into `marks-k.txt`. `homes/marks-harbor.txt` shows how: a name used twice means the same wall or the same height.
     3. `landmarks.py k marks-k.txt k1.json` solves the walls and cameras together. `seat.py` places one stubborn photo on its own.
     4. `tie.py k marks-k.txt k1.json k2.json` brings in the straight lines too. Run `flat.py` with those cameras to find hundreds of exact spots on each wall, then `tie.py` again with the spots added at the end. Under half a pixel is good. When a photo has few lines of its own, give it some you trust with `HAND=` (`homes/hand-harbor.txt`), pin a wall with `FIXED=`, or keep a camera inside its room with `INSIDE=`.
     5. `pts.py` measures any point seen twice, `plan2d.py` shows a floor or counter from straight above in every photo, and `dirs.py` tells you which way an edge really runs.
   - `colmap.py` and `meet.py` do the same without marks when the photos overlap a lot. Listing photos usually don't. Blinds, planks and tiles fool every automatic matcher.
   - `lines.py k out.jpg 4` draws the model over every photo. The lines must sit on the real edges before you go on. `grid2.py` does the same large, with a percent grid.
   - **Then make the cameras exact.** This is what stops ghosts and doubled edges when a visitor turns around:
     1. `lensall.py k` reads each photo's lens off its own straight lines. Photos in one listing can have been zoomed or cropped differently.
     2. `turn.py k k.json k.aim.json 0.454` gives every camera the angle those lines ask for. A few degrees off is common, and is not visible until someone looks around.
     3. `keys.py k k.aim.json keys-k.json` finds spots two photos share exactly. Ignore pairs with fewer than 40.
     4. `settle.py k k.aim.json keys-k.json k.new.json` makes lines, shared spots and walls agree at once. Aim for under 1 pixel on the shared spots.
     5. **Rooms with few shared spots, or none.** Two photos of one wall from different sides look too different for `keys.py`. `flat.py` turns each wall square-on first, so you go from a handful of shared spots to hundreds: `flat.py k.json flat-k.json <originals> 04,05,06 "x=33.2 0 11 0 8" "z=0 17 33 0 10"` (any plane within a foot of the real one will do). Then `joint.py k.json k.json flat-k.json k.new.json 04,05,06` moves the cameras and the plan together until they agree, and prints where every wall belongs. A photo zoomed in on its own needs `ZOOM=07`. Aim for a third of a pixel.
     6. **Read the plan off a ruler.** `flatrule.py k.new.json <originals> 100 "04,05,06 x=33.4 0 12 0 3.3"` stacks the same wall from several photos, square-on, with feet marked. When the rows line up, copy the numbers. `cloud.py` finds where a wall or cabinet front truly sits. `scale.py` sets the true size once a door or a dishwasher gives it away.
     7. A room with only one photo: read a few upright edges off it (`crops.py`), and `stand.py` finds where the camera stood.
   - To measure: `spot.py` (a point on the floor or a counter), `where.py` (a line on a wall), `tri.py` (a corner seen in two photos), `edges.py` (what the photo should show). In a tiled room, `tiles.py` checks the scale: tiles must be square, and the same size in every photo.
2. **Settings, `conf-k.py`.** What each floor is made of, a clean patch of each for its texture (or `draw='boards'`, `'tiles'` or `'hexes'` with the real sizes, which is cleaner than most patches), and a photo of the view outside. `above.py` shows a floor from straight above: tiles must come out square. Then `detail.py k` and `env.py k`.
3. **Furniture, `spec-k.py`.** For each piece, a box around it in each photo and a few points on it, in percent. `embed.py` first, then `run.py k` outlines and places them (`run.jpg` shows how well). Give kitchens and baths a style on their boxes (`s`: lower, upper, island, vanity, slab, fridge, range, micro, tile, mirror and so on, `fr` for the side the doors are on): they are then drawn sharp wherever no photo came close. `GRANITE=1` in the settings for speckled stone. Curtains are `sheer` or `drape`, plain cabinet doors `flat` and `flatup`, plank doors `plank`, and boards laid in a V `pine`. `own=1` keeps a counter its own color, whatever was standing on it. `builtin.py` helps place cabinets and appliances, `fans.py` for ceiling fans. Empty rooms need almost nothing.
4. **Build.** `shapes.sh k`, then `every.sh k <stops>`. `paint.sh k` redoes only the colors.
5. **Look.** `tour2.sh k 6` photographs the whole walk. `pano.sh k <stops>` looks all the way around from every stop, large enough to judge. `holes.py k` finds any gap you could see daylight through. `BARE=1` leaves the photos out, which shows the plain paint underneath: if that looks like a clean house, the rest will too.
6. `put.sh k` copies it into the website and builds.

## What goes wrong, and why

- **Doubled edges, a clock or lamp seen twice, stripes beside furniture:** a camera is turned slightly wrong, or its lens is. Run the exact-camera steps above.
- **A smear or a stripe:** a photo is being used where it barely saw the surface, or a wall is painted by a photo from the room behind it.
- **A picture of a door on a wall:** an open door in the photo that isn't in the model. Add it to `doors`.
- **Blue slits:** a gap between two walls or round a window. `holes.py` lists them.
- **Furniture that tears or hangs in the air:** its box is the wrong size. Look at `run.jpg`.
- **A door shut in one photo and open in another:** `BAN={'05':['04']}` in the settings keeps photo 04 from helping at stop 05.
- **Ghosts of a chandelier on the ceiling:** its arms are too thin to outline. Give that patch of the photo a `VEIL`.
- **A frame or a reflection at the edge of a photo gets painted on a wall:** put it in `HIDE`.
- **A hall seen from a bright room comes out dark:** `LIFT` lightens it. **Trim looks blue beside warm walls:** set `WHITE` to the trim's real color.
- **A thin piece (an open door, a fireplace leg) stays plain:** add `pic=1` to its box so it takes the photos.
- **A wall that nobody photographed borrows the wrong color from its neighbor:** say what it should be with `PAINT`. `SEE=True` shows the real view through a glass door instead of a picture of it.
- **A room in the wrong color:** rooms painted differently need `ZONES` in the settings. An unfinished garage goes in `ROUGH`.

The other files here (`marks.py`, `solve.py`, `three.py`, `azinger.py`, `mk.py`, `fly.py`) made the first models and the fly-overs of the new developments. Running `azinger.py` or `three.py` again would overwrite the finished homes.
