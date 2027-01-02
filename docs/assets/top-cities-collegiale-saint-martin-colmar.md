# Collégiale Saint-Martin

Original procedural exterior, Colmar, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

Colmar’s collegiate church of Saint Martin, built from 1235 to about 1365 in yellow and red Vosges sandstone: high nave and choir under a patterned tile roof, a transept with a great south window, one bell tower of 71 m with the lantern of 1575 and the unfinished north tower.

**Architect:** Maître Humbert (nave, transept, 13th century); Guillaume de Marbourg (choir, died 1366).

- [Collégiale Saint-Martin, Wikipedia](https://fr.wikipedia.org/wiki/Coll%C3%A9giale_Saint-Martin_de_Colmar)
- [OSM mapped outline (way 25022217)](https://www.openstreetmap.org/way/25022217)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cathédrale St.-Martin - btv1b10214428t.jpg — Gerst, J.-B ((photogr)). Fonction indéterminée Schmidt, V. ((photogr)). Fonction indéterminée — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_St.-Martin_-_btv1b10214428t.jpg)
- [Suedliche Façade der St. Martinskirche zu Colmar - btv1b10215210d.jpg — Saile, François Xavier (1840-1905). Fonction indéterminée — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Suedliche_Fa%C3%A7ade_der_St._Martinskirche_zu_Colmar_-_btv1b10215210d.jpg)
- [Colmar - Collégiale Saint-Martin de Colmar - 2025-10-05 14-42-09 001.JPG — BelPatty86 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colmar_-_Coll%C3%A9giale_Saint-Martin_de_Colmar_-_2025-10-05_14-42-09_001.JPG)
- [Colmar - Collégiale Saint-Martin de Colmar - 2025-10-05 14-42-09 002.JPG — BelPatty86 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colmar_-_Coll%C3%A9giale_Saint-Martin_de_Colmar_-_2025-10-05_14-42-09_002.JPG)
- [Colmar - Collégiale Saint-Martin de Colmar - 2025-10-05 14-42-09 003.JPG — BelPatty86 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colmar_-_Coll%C3%A9giale_Saint-Martin_de_Colmar_-_2025-10-05_14-42-09_003.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.35821,48.07735]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| South tower | 71 m to the vane; gallery 48.6 m, first gallery 28 m | Published height (Wikipedia, OSM); LiDAR HD 63.8 m on the lantern, ground 192.6 m |
| Nave and choir | 71 m long, ridge 33.6 m, eaves 24.4 m | OSM way 25022217; LiDAR |
| Transept | 35.6 × 14 m, ridge 31.4 m | OSM; LiDAR |
| North tower | 28 m, flat | LiDAR |

Replaced mapped objects: way 25022217. Only the church. The square, its trees and the neighbouring houses stay with the base map.

## Modelling choices and limits

The transept ridge is a little lower than the nave ridge, as measured. The glazed-tile lozenges are wider than the real ones so they survive at distance.

Window tracery is reduced to bars, statues, gargoyles and the portal reliefs are left out, the red and yellow stone patchwork is one mean colour.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks collegiale-saint-martin-colmar`
- Focused test: `node --test src/peregrine/landmarks/top-cities/collegiale-saint-martin-colmar/collegiale-saint-martin-colmar.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids collegiale-saint-martin-colmar --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8879 | 9 | 135484 |
| far | 2491 | 5 | 40484 |

**Cityscape: not tested. Full 3D world: not tested.**
