# Château d'If

Original procedural exterior, Île d'If, Marseille, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The island fortress in the bay of Marseille: a square castle round a small court with three round towers, the north-west one taller, on a white limestone rock ringed by ramparts, with the lighthouse at its eastern tip.

Architect: unrecorded; royal fortress ordered by François I, begun 1529 and garrisoned in 1531, outer rampart by Florentine troops 1591–1598. 

- [Wikipedia: Château d'If](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_d%27If)
- [OSM mapped outline (way 70047694)](https://www.openstreetmap.org/way/70047694)
- [OSM mapped outline (way 463554548)](https://www.openstreetmap.org/way/463554548)
- [OSM mapped outline (way 463554550)](https://www.openstreetmap.org/way/463554550)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Château d'If @ Baie de Marseille 01.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_d%27If_@_Baie_de_Marseille_01.jpg)
- ["Die Aussicht von Notre Dame de la Garde auf Marseille ist atemberaubend". 09.jpg — Holger Uwe Schmitt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%22Die_Aussicht_von_Notre_Dame_de_la_Garde_auf_Marseille_ist_atemberaubend%22._09.jpg)
- [01Marsele 8.jpg — Orgio89 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:01Marsele_8.jpg)
- [13-Marseille-IF-17-08-2010 (17).jpg — ALLEE — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:13-Marseille-IF-17-08-2010_(17).jpg)
- [13-Marseille-IF-17-08-2010 (78).jpg — ALLEE — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:13-Marseille-IF-17-08-2010_(78).jpg)
- [20030614-204 Marseille Château d'If From Ferry.jpg — wpopp — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:20030614-204_Marseille_Ch%C3%A2teau_d%27If_From_Ferry.jpg)
- [20030614-224 Marseille Château d'If.jpg — ? — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:20030614-224_Marseille_Ch%C3%A2teau_d%27If.jpg)
- [Bouches-Du-Rhone Marseille Chateau D'If 071989 - panoramio (1).jpg — rene boulay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bouches-Du-Rhone_Marseille_Chateau_D%27If_071989_-_panoramio_(1).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.326278,43.279722]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Island | 270 × 165 m, plateau 12 to 23 m above the sea | IGN LiDAR HD |
| Castle | 27.6 × 27.6 m, terrace 34.9 m, court floor 23.7 m | IGN LiDAR HD |
| Towers | platforms 43.1, 35.1 and 35.2 m; radii 7.9, 5.8 and 6.8 m | IGN LiDAR HD |
| Gun ports | sills near 28 m | scaled on photograph 6 |
| Lighthouse | top 24.2 m | estimated on photographs 7 and 10 |

Replaced provider ways: 70047694, 463554548, 463554550, 463555831, 643365984, 643365986. 

## Modelling choices and limits

Gun ports on the sides away from the entrance are placed by rule: the photographs show only a few of them. The lighthouse height is an estimate.

The whole island is one model standing on the sea: rock, scrub and ramparts are simplified from the public height model. Left out: garden walls, railings, solar panels, the cistern slab, paths, signs and mooring gear. Rubble masonry is plain colour.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-d-if`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-d-if/chateau-d-if.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-d-if --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10889 | 12 | 189100 |
| far | 4596 | 7 | 83476 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
