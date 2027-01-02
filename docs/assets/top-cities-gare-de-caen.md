# Gare de Caen

Original procedural exterior, Caen, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The 1934 station of Caen: a long pale two-storey bar under a flat roof, a porch of thin concrete piers along the square, and a tall hall whose bowed front is made of dark metal fins.

Architect: Henri Pacon (d. 1946), 1934.

- [Gare de Caen](https://fr.wikipedia.org/wiki/Gare_de_Caen)
- [OSM mapped outline (way 155643737)](https://www.openstreetmap.org/way/155643737)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Caen gare bv.jpg — Karldupart — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Caen_gare_bv.jpg)
- [Gare Caen - Caen (FR14) - 2021-11-11 - 11.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Caen_-_Caen_(FR14)_-_2021-11-11_-_11.jpg)
- [Gare de Caen 2025-03-30.jpg — Andy Li — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Caen_2025-03-30.jpg)
- [Gare de Caen janvier 2011.JPG — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Caen_janvier_2011.JPG)
- [Main building at Gare de Caen.JPG — Nick-D — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Main_building_at_Gare_de_Caen.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.34789, 49.176677]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Long bar | 126 x 10.4 m, roof 8.7 m | IGN LiDAR HD profiles, mapped outline |
| Hall | 20.6 m wide, 14.8 m high, front bowed 3.3 m | IGN LiDAR HD, mapped outline |
| Porch | 86 m long, canopy 5.3 m above the square | IGN LiDAR HD |
| East wing | 10 m wide, brought forward to the porch line | IGN LiDAR HD, mapped outline |
| Piers and fins | 31 bays of 2.8 m; ten bays of fins | estimated from photographs |

Replaced provider objects: way/155643737. The model owns the station's mapped outline (way 155643737).

## Modelling choices and limits



The canopies over the platforms, the bus station to the east and the older offices to the west stay with the map. The lettering, the operator's sign and the clocks are left out. The heights are measured; the pier spacing and the fins are counted and estimated from photographs.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-caen`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-caen/gare-de-caen.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-caen --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3007 | 11 | 57420 |
| far | 961 | 7 | 23612 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
