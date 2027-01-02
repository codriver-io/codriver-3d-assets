# Paris La Défense Arena

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Nanterre, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The covered arena of 2017 beside the Grande Arche: a soft white membrane roof with a rounded brow over two staggered tiers of aluminium and glass scales, two giant screens round the forecourt entrance and an office wedge with courts along the north side.

Architect: Christian de Portzamparc (living), 2017.

- [Plenitude Arena](https://fr.wikipedia.org/wiki/Paris_La_D%C3%A9fense_Arena)
- [OSM mapped outline (relation 14479234)](https://www.openstreetmap.org/relation/14479234)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Enseignes Naming Plenitude Arena.jpg — Solts — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Enseignes_Naming_Plenitude_Arena.jpg)
- [Entrée 4 Paris Défense Arena - Nanterre (FR92) - 2022-07-24 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_4_Paris_D%C3%A9fense_Arena_-_Nanterre_(FR92)_-_2022-07-24_-_1.jpg)
- [Exercice "Arena 23" - Véhicules Protection Civile et Croix Rouge Française.jpg — Kevin.B — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Exercice_%22Arena_23%22_-_V%C3%A9hicules_Protection_Civile_et_Croix_Rouge_Fran%C3%A7aise.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.229554, 48.89565]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof | edge 27 to 32 m, crown 45 m above the southern forecourt | IGN LiDAR HD, sampled every 13 m round the rim |
| Outline | about 225 x 210 m | OpenStreetMap relation 14479234 |
| Office wedge | edge 33 to 42 m, two courts of 49 x 17 m and 19 x 14 m | IGN LiDAR HD, OpenStreetMap |
| Screens and portal | screens about 21 x 12 m, portal 27 m wide | estimated from photographs |
| Scales | 2.9 m apart, from the 6.4 m ledge to the brow | estimated from photographs |

Replaced provider objects: relation/14479234. The model owns the whole mapped outline of the arena.

## Modelling choices and limits



The sponsor's name on the portal is left out (the arena has been called Plenitude Arena since 2025). The scales follow the real rhythm of roughly 570 in staggered tiers, but not their individual lengths. The office front on the north side is simplified to glazed storeys: no free photograph shows it closely.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks paris-la-defense-arena`
- Focused test: `node --test src/peregrine/landmarks/top-cities/paris-la-defense-arena/paris-la-defense-arena.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids paris-la-defense-arena --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5195 | 10 | 94304 |
| far | 2075 | 6 | 43944 |

**Cityscape light, dark and with lane details, and Full 3D world: checked in the app on 2026-12-31, the ground, the neighbours and the roads read correctly.**
