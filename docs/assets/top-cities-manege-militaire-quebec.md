# Voltigeurs de Québec Armoury

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Québec, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Drill hall of 1887 beside the Plains of Abraham, burnt in 2008 and rebuilt in 2018: a long front of dark and pale stone with white dormers, a steep dark roof with an iron cresting, and a gate between two round turrets with tall cone roofs.

Architect: Eugène-Étienne Taché, 1887; rebuilt after the fire of 2008 by A49, DFS and STGM, 2018. The rights decision is the owner's.

- [Manège militaire Voltigeurs de Québec, Wikipédia](https://fr.wikipedia.org/wiki/Man%C3%A8ge_militaire_Voltigeurs_de_Qu%C3%A9bec)
- [Voltigeurs de Québec Armoury, Wikipedia](https://en.wikipedia.org/wiki/Voltigeurs_de_Qu%C3%A9bec_Armoury)
- [OSM mapped outline (way 30793055)](https://www.openstreetmap.org/way/30793055)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Manège militaire Voltigeurs de Québec, Canada.jpg — Wilfredo Rodríguez (Wilfredor) — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Man%C3%A8ge_militaire_Voltigeurs_de_Qu%C3%A9bec,_Canada.jpg)
- [Manege militaire de Quebec 07.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Manege_militaire_de_Quebec_07.jpg)
- [Manege militaire de Quebec 29.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Manege_militaire_de_Quebec_29.jpg)
- [Manege militaire de Quebec 50.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Manege_militaire_de_Quebec_50.jpg)
- [Manege militaire de Quebec 71.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Manege_militaire_de_Quebec_71.jpg)
- [Manege militaire de Quebec 93.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Manege_militaire_de_Quebec_93.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-71.214, 46.8063]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall | 80.6 × 31.6 m, eaves 11.2 m, ridge 21 m | LiDAR sections, aerial picture |
| Dormers | 5.27 m apart, thirteen on each side | aerial picture |
| Turrets | 11.4 m apart, 5.8 m across, tip 29.6 m | LiDAR 28.5 m, photograph |
| South annex | 80 × 12 m, 6.1 m high | LiDAR |
| East pavilion | 18 × 40 m, front gable 25 m | LiDAR |

Replaced provider ways: 30793055. 

## Modelling choices and limits

The rhythm of the dormers was counted on the aerial picture and on a frontal photograph.

The mixed dark and pale stonework is one plain tone. The two outer wings are simplified from the laser survey and two building-site photographs. The new flat-roofed block at the west end is not on the map and is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks manege-militaire-quebec`
- Focused test: `node --test src/peregrine/landmarks/top-cities/manege-militaire-quebec/manege-militaire-quebec.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids manege-militaire-quebec --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15,080 | 8 | 216,820 |
| far | 4,180 | 6 | 67,404 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
