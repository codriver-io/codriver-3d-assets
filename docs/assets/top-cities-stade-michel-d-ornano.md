# Stade Michel-d’Ornano

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Caen, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The football ground of Caen: four covered stands in one closed ring under a dark roof with rows of long pale rooflights, a concrete skin with blue steelwork and square concrete stair towers standing round the outside.

**Architect:** Mathieu Lucet with Marc Nguyen The and Alain Duhamel, 1993.

- [Stade Michel-d'Ornano (Wikipédia)](https://fr.wikipedia.org/wiki/Stade_Michel-d'Ornano)
- [OSM mapped outline (way 155692708)](https://www.openstreetmap.org/way/155692708)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Photo du Stade Michel d'Ornano vue d'un drone, match contre Laval le 03-05-2024.jpg — Lub1.le — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Photo_du_Stade_Michel_d'Ornano_vue_d'un_drone%2C_match_contre_Laval_le_03-05-2024.jpg)
- [Stade Michel Ornano - Caen (FR14) - 2021-11-13 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Michel_Ornano_-_Caen_%28FR14%29_-_2021-11-13_-_1.jpg)
- [Stade Michel Ornano - Caen (FR14) - 2021-11-13 - 4.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Michel_Ornano_-_Caen_%28FR14%29_-_2021-11-13_-_4.jpg)
- [Stade Michel Ornano - Caen (FR14) - 2021-11-13 - 8.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Michel_Ornano_-_Caen_%28FR14%29_-_2021-11-13_-_8.jpg)
- [Stade Michel Ornano - Caen (FR14) - 2021-11-13 - 12.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Michel_Ornano_-_Caen_%28FR14%29_-_2021-11-13_-_12.jpg)
- [Vue densemble dornano.JPG — Killian Hoorelbeke — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_densemble_dornano.JPG)
- [Esplanade stade Michel d'Ornano.JPG — Benoit-caen — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Esplanade_stade_Michel_d'Ornano.JPG)
- [Tribune presidentielle stade michel d'orano.jpg — Benoit-caen — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Tribune_presidentielle_stade_michel_d'orano.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.39687, 49.1795]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Ring | 134 by 162 m | OSM ways 1317329337 to 1317329340, LiDAR surface |
| Opening | 81.5 by 115.5 m | LiDAR |
| Roof | 22.3 m inside, 15.4 m outside | LiDAR 22.2 and 15.4 m |
| Stair towers | 18.6 m | LiDAR 18.4 to 18.8 m |
| Pitch | 105 by 68 m | standard size, orthophoto |

Replaced provider ways: 155692708, 1317329337, 1317329338, 1317329339, 1317329340, 155644164.

## Modelling choices and limits

The bowed sides are drawn as two straight runs each. The number of blue steel ties between the towers is reduced. The western reception buildings follow the map, their windows are a plausible arrangement.

Club badges, banners, names, stand letters, floodlights, screens and railings are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks stade-michel-d-ornano`
- Focused test: `node --test src/peregrine/landmarks/top-cities/stade-michel-d-ornano/stade-michel-d-ornano.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids stade-michel-d-ornano --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7386 | 14 | 126880 |
| far | 2008 | 8 | 41180 |

**Cityscape: verified. Full 3D world: verified.**
