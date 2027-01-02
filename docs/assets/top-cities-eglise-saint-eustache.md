# Église Saint-Eustache

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The great parish church of Les Halles, built from 1532 to 1637 on a Gothic plan with Renaissance detail: a very long, tall nave under a steep slate roof held by two tiers of flying buttresses, transept fronts with rose windows between stair turrets, a slim lantern over the crossing, a ring of chapels ending in the Lady Chapel, and a classical west front of 1754-1788 of which only the north tower was finished.

- [Wikipedia: Église Saint-Eustache de Paris](https://fr.wikipedia.org/wiki/%C3%89glise_Saint-Eustache_de_Paris)
- [OSM mapped outline (way 53762963)](https://www.openstreetmap.org/way/53762963)
- [OSM mapped outline (way 273063681)](https://www.openstreetmap.org/way/273063681)
- [OSM mapped outline (way 273063682)](https://www.openstreetmap.org/way/273063682)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Eglise Saint-Eustache 20070404 2.jpg — Georges Seguin (Okki) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_Saint-Eustache_20070404_2.jpg)
- [St.Eustache.JPG —  — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:St.Eustache.JPG)
- [St.-Eustache.jpg — Pavel Krok — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:St.-Eustache.jpg)
- [South facade of Église Saint-Eustache de Paris (25635567157).jpg — Andrew H — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:South_facade_of_%C3%89glise_Saint-Eustache_de_Paris_(25635567157).jpg)
- [Saint Eustache P1150826.jpg — David Monniaux — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint_Eustache_P1150826.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3451, 48.8633]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Nave and choir ridge | 47.8 m and 46.6 m | LiDAR |
| High cornice | 36.4 m | LiDAR |
| Aisle and chapel roofs | 19.6 m | LiDAR |
| North tower | about 52 m | LiDAR |
| Plan of transept, apse and Lady Chapel | as mapped | OSM |
| Crossing lantern | 62.6 m | estimated from photographs (LiDAR does not record it) |
| Window, rose and column sizes | proportional | estimated from photographs |

Replaced provider ways: 53762963, 273063681, 273063682, 273063678, 273063679, 664172088, 273063680, 273063697, 273063700, 273063683, 273063684, 273063685, 273063686, 273063687, 273063688, 273063689, 273063690, 273063691, 273063692, 273063693, 273063694, 273063695, 273063696, 273063698, 273063699, 273063701, 273063702, 273063703, 273063779.

## Modelling choices and limits

Set out on the nave axis, turned 9 degrees, from LiDAR heights and the mapped building parts.

Carving, statues, tracery and capitals are simplified or left out; the double aisles are drawn as one flat-roofed storey; the sacristies and annexes against the east and north are plain ranges.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks eglise-saint-eustache`
- Focused test: `node --test src/peregrine/landmarks/top-cities/eglise-saint-eustache/eglise-saint-eustache.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids eglise-saint-eustache --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 35945 | 10 | 474328 |
| far | 11643 | 7 | 162260 |

**Cityscape: verified. Full 3D world: verified.**
