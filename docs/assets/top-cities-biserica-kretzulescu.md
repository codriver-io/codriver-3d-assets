# Kretzulescu Church

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Bucharest, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The Kretzulescu church of 1722 on Calea Victoriei: a red brick church with a three-sided porch on stone columns, blind arcades under wide tiled eaves, and two tall brick towers under ribbed domes.

Architect: Unknown builders, 1720-1722; restored by Stefan Bals, 1935-1936 (death year not found).

- [Kretzulescu Church](https://en.wikipedia.org/wiki/Kretzulescu_Church)
- [OSM mapped outline (way 1476760553)](https://www.openstreetmap.org/way/1476760553)
- [Biserica Kreţulescu.JPG — Crysanta — CC BY-SA 3.0 ro; comparison only](https://commons.wikimedia.org/wiki/File:Biserica_Kre%C5%A3ulescu.JPG)
- [Bucuresti, Romania, Biserica Kretzulescu (2); B-II-m-A-19855.JPG — Britchi Mirela — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bucuresti%2C_Romania%2C_Biserica_Kretzulescu_(2)%3B_B-II-m-A-19855.JPG)
- [Cretulescu Church.jpg — Joe Mabel — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cretulescu_Church.jpg)
- [Flickr - fusion-of-horizons - Biserica Crețulescu (34).jpg — fusion-of-horizons — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Flickr_-_fusion-of-horizons_-_Biserica_Cre%C8%9Bulescu_(34).jpg)
- [Iglesia Kretzulescu, Bucarest, Rumanía, 2016-05-29, DD 69.jpg — Diego Delso — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Iglesia_Kretzulescu%2C_Bucarest%2C_Ruman%C3%ADa%2C_2016-05-29%2C_DD_69.jpg)
- [20140702 Bucureşti 160.jpg — Mark Ahsmann — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20140702_Bucure%C5%9Fti_160.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [26.0963, 44.4384]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 29.8 x 15.6 m over the side apses | OSM mapped outline |
| Walls to the eaves | 13.5 m | estimated from a frontal photograph scaled on the mapped width |
| Belt moulding | 7.4 to 8.1 m | estimated from the same photograph |
| Naos tower | eaves 30.4 m, dome 34.4 m, cross 37.5 m | estimated from photographs, +/- 2 m |
| Porch tower | eaves 28.5 m, dome 32.2 m, cross 35.1 m | estimated from photographs, +/- 2 m |

Replaced provider objects: way/1476760553. The model owns the church's mapped outline (way 1476760553).

## Modelling choices and limits



There is no open height survey here: the plan is the mapped outline, and every height is estimated from photographs scaled on that outline, so the towers may be a metre or two off. The carved window frames, the painted porch and the lattice windows are suggested or left out. The garden, the bust and the crosses in it stay with the map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks biserica-kretzulescu`
- Focused test: `node --test src/peregrine/landmarks/top-cities/biserica-kretzulescu/biserica-kretzulescu.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids biserica-kretzulescu --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9524 | 9 | 130240 |
| far | 2007 | 6 | 33884 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
