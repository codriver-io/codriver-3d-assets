# Gare de Lyon-Perrache

Original procedural exterior, Lyon, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

Lyon's first great station, opened in 1857 to the plans of Alexis Cendrier: a long stone passenger building facing north-east with gabled end pavilions and a taller centre block with arched windows and a clock, and two iron and glass train sheds behind it. The model shows the building, its marquise, both sheds and the platform roofs; the 1976 transport interchange is not part of it.

- [Gare de Lyon-Perrache](https://fr.wikipedia.org/wiki/Gare_de_Lyon-Perrache)
- [Wikimedia Commons category Gare de Lyon-Perrache](https://commons.wikimedia.org/wiki/Category:Gare_de_Lyon-Perrache)
- [OSM mapped outline (35143415, 35143414, 224791805, 224791817, 1166166382, 224791804, 224791813, 224791814, 1333740635)](https://www.openstreetmap.org/way/35143415)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lyon Perrache railway station north entrance overview.jpg — MartinD — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Perrache_railway_station_north_entrance_overview.jpg)
- [Gare de Lyon-Perrache (2026).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Lyon-Perrache_%282026%29.jpg)
- [Gare de Lyon-Perrache (32826533305).jpg — Jorge Franganillo — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Lyon-Perrache_%2832826533305%29.jpg)
- [Lyon Perrache railway station south entrance.jpg — MartinD — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Perrache_railway_station_south_entrance.jpg)
- [Gare Lyon Perrache - Lyon II (FR69) - 2024-12-21 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Lyon_Perrache_-_Lyon_II_%28FR69%29_-_2024-12-21_-_1.jpg)
- [Gare Perrache Lyon 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Perrache_Lyon_1.jpg)
- [Lyon-gare de Perrache.jpg — Pymouss — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon-gare_de_Perrache.jpg)
- [Gare Lyon Perrache.jpg — Mechtraveller — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Lyon_Perrache.jpg)
- [Gare Perrache + UCLY.jpg — SashiRolls — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Perrache_%2B_UCLY.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.8259, 45.7486]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Station building | 218 m long, 22 m deep | mapped (OSM way 35143415) and LiDAR |
| Train sheds | 207 m long; great shed ridge about 20.5 to 21 m, eaves 10 to 12 m; second shed ridge about 13.5 m | measured on LiDAR, extent mapped (OSM way 35143414) |
| End pavilions | three gabled bays each, peaks about 11 m | measured on LiDAR, bays from photos |
| Centre block | 32 m wide, attic about 17 m, clock pediment to about 21 m | plan and roof on LiDAR, facade from photos |
| Windows, arches, marquise | arches about 8 m wide | estimated from photos |

Replaced provider ways: 35143415, 35143414, 224791805, 224791817, 1166166382, 224791804, 224791813, 224791814, 1333740635. The station building, the shed roof way, the marquise and platform roof ways along it. The 1976 Centre d'échanges, the covered footbridges and the south entrance glass roofs stay with the base map.

## Modelling choices and limits

y=0 is the station and forecourt level on the embankment (the LiDAR ground there varies by under 1 m); the streets below, about 6 m lower, are left to the terrain. In Full 3D world the terrain pad follows the outlines at the level of the forecourt before the main doors; the app's coarse terrain does not show the embankment.

Facade detail is simplified: carved relief is a few faceted bosses, the clock has no numerals, the lettering is omitted. The rear of the building and the far (south-west) facades are plain. The sheds are drawn as pitched roofs on columns with flat glazed gable screens; the iron trusses are only suggested. The arcaded east wing and the low west wing are regularised. The embankment walls and ramps are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-lyon-perrache`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-lyon-perrache/gare-de-lyon-perrache.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-lyon-perrache --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6308 | 9 | 93868 |
| far | 2034 | 8 | 38124 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
