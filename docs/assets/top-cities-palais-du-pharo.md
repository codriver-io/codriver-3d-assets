# Palais du Pharo

Original procedural exterior, 58 boulevard Charles-Livon, Marseille, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The imperial residence on the headland above the Vieux-Port: a U-shaped palace in pale stone, eleven bays under a pediment between two taller wings, arched ground-floor windows, bracketed cornices and low tiled roofs.

Architect: Samuel Vaucher (died 1877) with Hector-Martin Lefuel (died 1880), begun 1858; continued by Henri-Jacques Espérandieu (died 1874). 

- [Wikipedia: Palais du Pharo](https://fr.wikipedia.org/wiki/Palais_du_Pharo)
- [OSM mapped outline (way 265247086)](https://www.openstreetmap.org/way/265247086)
- [OSM mapped outline (way 265247089)](https://www.openstreetmap.org/way/265247089)
- [OSM mapped outline (way 265247090)](https://www.openstreetmap.org/way/265247090)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Le palais du Pharo.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_palais_du_Pharo.jpg)
- [Boat from Frioul Archipelago to Marseille (8260387388).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Boat_from_Frioul_Archipelago_to_Marseille_(8260387388).jpg)
- [Edmond Dantes 20130630 Marseille 1.jpg — Georges Seguin (Okki) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edmond_Dantes_20130630_Marseille_1.jpg)
- [File by Alexander Baranov - IMG 3499 (16164297105).jpg — Alexander Baranov from Montpellier, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:File_by_Alexander_Baranov_-_IMG_3499_(16164297105).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.3583,43.29417]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 67 × 38 m, wings 9.8 m wide | OSM way 265247086 |
| Middle range | eaves 17.4 m, ridge 19.6 m | IGN LiDAR HD over the forecourt at 26.0 m |
| Wings | eaves 21.1 m, ridge 22.7 m | IGN LiDAR HD |
| Storeys and windows | 11 bays; sills 1.6, 8.5 and 15 m | scaled on photograph 1 |

Replaced provider ways: 265247086, 265247089, 265247090, 265247091, 265247094, 265247095, 265247096, 265247097, 265247098, 265247100. 

## Modelling choices and limits

Nine bays on the long outer sides and five on the court sides are counted from oblique photographs.

Arms in the pediment, balcony ironwork and carved keystones are simplified. The bronze sea monument north of the palace, the underground congress centre and its glazed light wells in the lawn are left out. The rocky headland is left to the ground.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-du-pharo`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-du-pharo/palais-du-pharo.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-du-pharo --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 22644 | 7 | 297240 |
| far | 3133 | 5 | 41156 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
