# Porte de Bourgogne

Original procedural exterior, Bordeaux, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The Doric triumphal gate at the city end of the Pont de Pierre: one tall arch in warm limestone, paired engaged columns towards the river, paired pilasters towards the old town, a triglyph frieze under a deep cornice on mutules, and a plain attic.

**Architect:** André Portier with Ange-Jacques Gabriel’s approval, 1750–1755; altered in 1807 (public domain).

- [Porte de Bourgogne, Wikipedia](https://fr.wikipedia.org/wiki/Porte_de_Bourgogne)
- [OSM mapped outline (way 496949277)](https://www.openstreetmap.org/way/496949277)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Porte Bourgogne - Bordeaux (FR33) - 2022-09-10 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Bourgogne_-_Bordeaux_(FR33)_-_2022-09-10_-_1.jpg)
- [Porte Bourgogne - Bordeaux (FR33) - 2022-09-10 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Bourgogne_-_Bordeaux_(FR33)_-_2022-09-10_-_3.jpg)
- [Porte Bourgogne - Bordeaux (FR33) - 2022-09-10 - 4.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Bourgogne_-_Bordeaux_(FR33)_-_2022-09-10_-_4.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.566259,44.836332]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Overall | cornice 19.4 × 9.4 m; 21.0 m to the top of the attic | IGN LiDAR HD, BD ORTHO |
| Cornice | top 17.35 m above the paving | LiDAR HD step at 17–17.5 m |
| Attic | 16.1 × 4.7 m, 3.7 m high | LiDAR HD, BD ORTHO |
| Passage | 5.5 m wide, crown 13.4 m | estimated from photographs against the measured height |
| Order | columns 1.5 m at the foot, 12.6 m tall with plinth | estimated from photographs |

Replaced mapped objects: way 496949277. 

## Modelling choices and limits

The two fronts differ, as they do in the photographs. The passage is open through the full depth, so the road under it stays visible. Rustication is a set of proud courses near and is dropped far.

Opening width, order proportions, triglyph count and colour are estimated from photographs. Carved capitals and damage to the stone are not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks porte-de-bourgogne-bordeaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/porte-de-bourgogne-bordeaux/porte-de-bourgogne-bordeaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids porte-de-bourgogne-bordeaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2,318 | 3 | 38,784 |
| far | 518 | 1 | 10,348 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
