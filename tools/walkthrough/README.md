# Turning listing photos into a house you can walk through

**The rule for every real estate site: never stretch a photo.** A listing photo is flat. Thrown onto walls and boxes it only looks right from the exact spot where it was taken, and smears from anywhere else. So:

- Inside, visitors only ever see whole, real photos at full size. Use `walk.js` and `house.js` with `steps: true`, which is what `walk()` does.
- Tapping anywhere, or an arrow key, walks to the next spot. No dots to aim for.
- Put the stops in the order you'd walk the house (`stops` in `homes.mjs`).
- The model seen from above stays plain, with no photos on it.
- Ask the broker for the photographer's originals, at least 2,400 pixels wide, so they stay sharp on big screens. The walls and camera spots made here are only for the little map, the tape measure and the furniture.
- For a home people can wander freely, looking every way, the photographer needs a 360 camera. Ordinary listing photos can't do it.

These scripts made the homes in `custom/pine-and-paul/homes/`. They need Python with `numpy`, `scipy`, `pillow`, `shapely`, `mapbox_earcut` and `opencv-python-headless`.

**With a floor plan** (`azinger.py`): the walls are traced from the plan, and each photo's spot is solved by matching the plan's corners to the same corners in the photo.

**Without one** (`marks.py`, then `three.py`): mark a few corners in each photo, where walls meet the floor. `solve.py` works out the room's size and where the camera stood, using every photo of a room at once so they have to agree. A typical real estate lens sees 96 degrees across, and the tripod is a little over four feet high, so sizes come out within about a foot. Then place the rooms next to each other in `three.py`. `mk.py` puts walls around them.

**Developments** (`fly.py`): the artwork is kept as it is, and boxes stand up where the buildings, bridges and trees are.

To add a home: put its photos in `photos/<site>/<key>/` as `01.webp` and `01-s.webp`, mark and place its rooms, run the scripts, and list it in `homes.mjs`. The more overlap between photos and the more corners they show, the better it looks. A floor plan from the photographer makes it exact.
