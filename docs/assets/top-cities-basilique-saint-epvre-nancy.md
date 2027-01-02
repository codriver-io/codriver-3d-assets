# Basilique Saint-Epvre

Original procedural exterior, Nancy, Meurthe-et-Moselle, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The neo-Gothic basilica of Saint-Epvre in Nancy, built 1864–1874 in Euville limestone: a single west tower with an 87 m stone spire over three gabled portals, nave and choir with flying buttresses, a ring of chapels, and green copper roofs with a slender fleche over the crossing.

**Architect:** Prosper Morey (1805–1886), 1864–1874.

- [Basilique Saint-Epvre, Wikipedia](https://fr.wikipedia.org/wiki/Basilique_Saint-Epvre_de_Nancy)
- [OSM mapped outline (way 40624491)](https://www.openstreetmap.org/way/40624491)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Basilique Saint-Epvre de Nancy et sculpture.JPG — Caroline Léna Becker — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Epvre_de_Nancy_et_sculpture.JPG)
- [Clocher de la basilique Saint Epvre de Nancy en contre plongée.jpg — Guillaume Bernard — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Clocher_de_la_basilique_Saint_Epvre_de_Nancy_en_contre_plong%C3%A9e.jpg)
- [7 place Joseph-Malval.jpg — Juliofsanguino — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:7_place_Joseph-Malval.jpg)
- [Basilique Saint Epvre - Nancy (FR54) - 2022-02-26 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Epvre_-_Nancy_(FR54)_-_2022-02-26_-_1.jpg)
- [Basilique Saint Epvre - Nancy (FR54) - 2022-02-26 - 4.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Epvre_-_Nancy_(FR54)_-_2022-02-26_-_4.jpg)
- [Basilique Saint Epvre - Nancy (FR54) - 2022-02-26 - 10.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Epvre_-_Nancy_(FR54)_-_2022-02-26_-_10.jpg)
- [Basilique Saint Epvre - Nancy (FR54) - 2022-02-26 - 13.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Epvre_-_Nancy_(FR54)_-_2022-02-26_-_13.jpg)
- [Basilique Saint Epvre - Nancy (FR54) - 2022-02-26 - 18.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Epvre_-_Nancy_(FR54)_-_2022-02-26_-_18.jpg)
- [Basilique Saint Epvre - Nancy (FR54) - 2022-02-26 - 21.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Epvre_-_Nancy_(FR54)_-_2022-02-26_-_21.jpg)
- [Basilique Saint-Epvre de Nancy (50770183597).jpg — Alexandre Prevot from Nancy, France — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Epvre_de_Nancy_(50770183597).jpg)
- [Eglise Saint-Epvre actuelle - Portail, par M. Morey.jpg — J. Royer (18..-19..) — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_Saint-Epvre_actuelle_-_Portail,_par_M._Morey.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.17994,48.69587]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | 81 × 39 m at the transept, axis turned 66° clockwise | OSM way 40624491; LiDAR HD |
| Spire | 87 m with the cross | Wikipedia; LiDAR 66.5 m on the narrow tip; stages from photograph 15 |
| Ridge / eaves | 32.2 / 26.5 m | LiDAR |
| Aisles and chapels | 13.8 m wall, 16.2 m inside | LiDAR |
| Crossing fleche | 57.8 m | Photograph 13 |

Replaced mapped objects: way 40624491. The church, its chapels and sacristies.

## Modelling choices and limits

The ground falls about 3 m from south to north; the walls go down to -2.9 m so that nothing floats in Full 3D world.

Portal heights are read from photographs. The scaffolding of photograph 1 is not shown.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-saint-epvre-nancy`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-saint-epvre-nancy/basilique-saint-epvre-nancy.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-saint-epvre-nancy --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18735 | 9 | 259824 |
| far | 4383 | 6 | 68620 |

**Cityscape: not tested. Full 3D world: not tested.**
