# Cathédrale Saint-Louis de Versailles

Original procedural exterior, Versailles, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The cathedral of Versailles (Jacques Hardouin-Mansart de Sagonne, 1743–1754): a two-order column front between twin bell stages with leaded caps, a slate dome over the crossing with a tall lantern, rounded transepts and ambulatory, and the domed axial chapel behind.

- [Cathédrale Saint-Louis de Versailles (Wikipédia)](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Louis_de_Versailles)
- [OSM mapped outline (way 74627467)](https://www.openstreetmap.org/way/74627467)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cathédrale Saint-Louis de Versailles 2018a.jpg — Antony-22 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Louis_de_Versailles_2018a.jpg)
- [Facade st louis versailles.jpg — Annesov — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Facade_st_louis_versailles.jpg)
- [Cathedrale saint louis versailles arriere.jpg — No machine-readable author provided. BenP assumed (based on copyright claims). — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Cathedrale_saint_louis_versailles_arriere.jpg)
- [Cathédrale Saint Louis - Versailles (FR78) - 2024-06-08 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint_Louis_-_Versailles_%28FR78%29_-_2024-06-08_-_1.jpg)
- [Cathédrale Saint-Louis de Versailles - extérieur 01.jpg — Giogo — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Louis_de_Versailles_-_ext%C3%A9rieur_01.jpg)
- [Exterior Cathédrale Saint Louis de Versailles.jpeg — Abderrahman Ait Ali — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Exterior_Cath%C3%A9drale_Saint_Louis_de_Versailles.jpeg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.124, 48.7986]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | 40 m wide at the front, 88 m long with the chapel, axis 23° from north | OSM way 74627467 |
| Nave | eaves 26 m, ridge 32 m | LiDAR |
| Aisles | 14.8 m | LiDAR |
| Bell stages | 28.4 m, caps to 41 m | LiDAR 37.8 m on the cap, finial from photographs |
| Dome and cross | lantern 47 m, cross 60.3 m | LiDAR peak 60.0 m |
| Axial chapel | dome 22.6 m, lantern 31 m | LiDAR; lantern from photographs |

Replaced provider ways: 74627467.

## Modelling choices and limits

The dome keeps its small round windows as dark insets. Buttress walls stand on the aisle roofs as in the aerial photograph.

Capitals, urn carving and the chapel interiors are left out. The low sacristy buildings are plain.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-louis-de-versailles`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-louis-de-versailles/cathedrale-saint-louis-de-versailles.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-louis-de-versailles --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15230 | 9 | 214220 |
| far | 4076 | 6 | 64296 |

**Cityscape: verified. Full 3D world: verified.**
