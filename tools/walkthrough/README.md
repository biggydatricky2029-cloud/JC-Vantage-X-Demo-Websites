# Turning listing photos into a house you can walk through

These scripts made the homes in `custom/pine-and-paul/homes/`. They need Python with `numpy`, `scipy`, `pillow`, `shapely`, `mapbox_earcut` and `opencv-python-headless`.

**With a floor plan** (`azinger.py`): the walls are traced from the plan, and each photo's spot is solved by matching the plan's corners to the same corners in the photo.

**Without one** (`marks.py`, then `three.py`): mark a few corners in each photo, where walls meet the floor. `solve.py` works out the room's size and where the camera stood, using every photo of a room at once so they have to agree. A typical real estate lens sees 96 degrees across, and the tripod is a little over four feet high, so sizes come out within about a foot. Then place the rooms next to each other in `three.py`. `mk.py` puts walls around them.

**Developments** (`fly.py`): the artwork is kept as it is, and boxes stand up where the buildings, bridges and trees are.

To add a home: put its photos in `photos/<site>/<key>/` as `01.webp` and `01-s.webp`, mark and place its rooms, run the scripts, and list it in `homes.mjs`. The more overlap between photos and the more corners they show, the better it looks. A floor plan from the photographer makes it exact.
