# Gare de Perpignan

Original procedural exterior, Perpignan, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The old station of Perpignan on place Salvador-Dalí, the painter’s “centre of the world”: a brick and pale stone hall with five tall arches, paired windows and a clock under a rounded pediment, long low wings with tile roofs, a red and white canopy across the front, and the green iron train shed behind.

- [Gare de Perpignan, Wikipedia (French)](https://fr.wikipedia.org/wiki/Gare_de_Perpignan)
- [OSM mapped outline (way 81677019)](https://www.openstreetmap.org/way/81677019)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Perpignan gare.jpg — Cayambe — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Perpignan_gare.jpg)
- [Gare-de-perpignan.jpg — Warden (Björn Appel) — GFDL; comparison only](https://commons.wikimedia.org/wiki/File:Gare-de-perpignan.jpg)
- [130609-Perpignan-04.jpg — BlueBreezeWiki — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:130609-Perpignan-04.jpg)
- [202201 Platform 1-4 of Perpignan Station.jpg — MNXANL — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:202201_Platform_1-4_of_Perpignan_Station.jpg)
- [SNCF Gare de Perpignan (51032133398).jpg — Jorge Franganillo — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:SNCF_Gare_de_Perpignan_(51032133398).jpg)
- [Gare de Perpignan-2012.jpg — AirScott — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Perpignan-2012.jpg)
- [Perpignan Railroad Station Clock - panoramio.jpg — Mikhail Deynekin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Perpignan_Railroad_Station_Clock_-_panoramio.jpg)
- [202201 Platform 1,2 of Perpignan Station.jpg — MNXANL — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:202201_Platform_1,2_of_Perpignan_Station.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.879706,42.696258]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Central hall | 24.6 × 17.5 m, parapet 10.9 m, clock pediment 13.1 m | LiDAR, OSM way 81677019 and front photograph |
| Wings | 25 m each, ridge 8.7 m; outer ranges ridge 6.3 m | LiDAR |
| Train shed | 110 × 18 m, ridge 10.6 m | LiDAR and OSM way 81664427 |
| Canopy | 71 × 6 m at 6.9 m | LiDAR |
| Arches of the front | five, 2.3 m wide, 4.48 m apart, crown 4.5 m | estimated from the front photograph, scaled on the hall width |

Replaced provider ways: 81677019, 81664427. 

## Modelling choices and limits

The historic building is the one on the east side of the tracks. The canopy built in front of it in the 2010s is kept because every driver sees it. The iron arches of the shed are drawn at both ends and simplified inside.

The station lettering, the operator’s sign, the ramp and the forecourt furniture are left out. Tracks, platforms and the pale fabric platform shelters are not part of the model. The 2010 shopping and station block across the tracks is a separate building and stays as mapped.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-perpignan`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-perpignan/gare-de-perpignan.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-perpignan --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9043 | 12 | 136344 |
| far | 3146 | 8 | 52784 |

**Cityscape: verified. Full 3D world: verified.**
