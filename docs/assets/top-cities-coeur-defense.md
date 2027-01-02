# Cœur Défense

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Courbevoie, La Défense, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The twin round-ended slabs of Cœur Défense, 161 m high and slipped past each other on a shared core, wrapped in white strips and scattered white panels, above lower rounded blocks gathered under one great sloping glass roof.

**Architect:** Jean-Paul Viguier (born 1946, living), completed in 2001.

- [Cœur Défense (Wikipédia)](https://fr.wikipedia.org/wiki/C%C5%93ur_D%C3%A9fense)
- [OSM mapped outline (relation 3071676)](https://www.openstreetmap.org/relation/3071676)
- [OSM mapped outline (way 229148698)](https://www.openstreetmap.org/way/229148698)
- [OSM mapped outline (way 1158726204)](https://www.openstreetmap.org/way/1158726204)
- [OSM mapped outline (way 1158726203)](https://www.openstreetmap.org/way/1158726203)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cœur Défense and buildings around it, La Défense, Paris.jpg — Daniel Case — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:C%C5%93ur_D%C3%A9fense_and_buildings_around_it%2C_La_D%C3%A9fense%2C_Paris.jpg)
- [Cœur Défense Arthur W.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:C%C5%93ur_D%C3%A9fense_Arthur_W.JPG)
- [Coeur défense.jpg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Coeur_d%C3%A9fense.jpg)
- [Coeur défense2.jpg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Coeur_d%C3%A9fense2.jpg)
- [Tour Coeur Defense.JPG — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Tour_Coeur_Defense.JPG)
- [La Défense, April 2011 001.jpg — Cristian Bortes from Cluj-Napoca, Romania — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:La_D%C3%A9fense%2C_April_2011_001.jpg)
- [La Defense 2007 1.jpg — Luctor — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:La_Defense_2007_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.2435, 48.8906]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Slabs | 23.9 by 79.1 m and 23.9 by 78.2 m | OSM ways 1158726204 and 1158726203 |
| Slab roofs | 158.6 m, screen to 161 m | LiDAR 158 to 160 m; published 161 m |
| Core | 152.6 m | LiDAR 153 m |
| Glass roof | 37.6 m rising to 52.1 m | LiDAR 37 to 52 m |
| Fingers | 18.6 m wide, 36 to 37 m high | OSM relation 3071676, LiDAR |

Replaced provider ways: r3071676, 229148699, 229148701, 229148697, 229148702, 229148690, 229148674, 229148667, 229148680, 229148693, 229148705, 229148676, 229148694, 229148669, 229148683, 229148681, 229148704, 229148670, 229148689, 229148666, 229148672, 229148700, 229148703, 229148687, 229148706, 229148668, 229148685, 288125073, 229148698, 1158726204, 1158726203.

## Modelling choices and limits

The irregular pattern of white panels is generated, not copied. The atrium between the low blocks is closed by its roof and not modelled inside.

The rooftop name, the restaurant pavilions on the esplanade, planting and neighbouring decks are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks coeur-defense`
- Focused test: `node --test src/peregrine/landmarks/top-cities/coeur-defense/coeur-defense.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids coeur-defense --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 22543 | 5 | 306520 |
| far | 4260 | 5 | 71256 |

**Cityscape: verified. Full 3D world: verified.**
