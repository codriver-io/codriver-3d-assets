# Basilique Notre-Dame-de-la-Victoire

Original procedural exterior, boulevard Félix-Martin, Saint-Raphaël, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The Romano-Byzantine basilica by the old port: a brown sandstone front with pale bands, a rose window and twin turrets with scaled stone caps, a gilded Virgin on the gable, and a dark ogival dome with a golden band over the crossing.

Architect: Pierre Aublé, 1883–1889 (historical). 

- [Wikipedia: Basilique Notre-Dame-de-la-Victoire de Saint-Raphaël](https://fr.wikipedia.org/wiki/Basilique_Notre-Dame-de-la-Victoire_de_Saint-Rapha%C3%ABl)
- [OSM mapped outline (way 130500659)](https://www.openstreetmap.org/way/130500659)
- [OSM mapped outline (way 130502248)](https://www.openstreetmap.org/way/130502248)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [02008 Kirche Notre Dame de la Victoire, Saint-Raphaël Var.jpg — Silar — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:02008_Kirche_Notre_Dame_de_la_Victoire,_Saint-Rapha%C3%ABl_Var.jpg)
- [Saint Raphael Notre Dame de la Victoire.jpg — MartinPutz — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint_Raphael_Notre_Dame_de_la_Victoire.jpg)
- [024F Saint-Raphaël (15184544644).jpg — Rüdiger Stehn from Kiel, Deutschland — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:024F_Saint-Rapha%C3%ABl_(15184544644).jpg)
- [Basilique de Saint-Raphaël durant la messe des Rameaux (2019).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_de_Saint-Rapha%C3%ABl_durant_la_messe_des_Rameaux_(2019).JPG)
- [Dôme de la basilique de Saint-Raphaël (avril 2019).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:D%C3%B4me_de_la_basilique_de_Saint-Rapha%C3%ABl_(avril_2019).JPG)
- [Dôme et clochetons de la basilique de St-Raphaël (2019).JPG — Florian Pépellin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:D%C3%B4me_et_clochetons_de_la_basilique_de_St-Rapha%C3%ABl_(2019).JPG)
- [Eglise de Saint-Raphaël.JPG — JLV photos — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Eglise_de_Saint-Rapha%C3%ABl.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.76664,43.42255]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | 51 × 25 m over the transept, turned 13° | IGN LiDAR HD sections |
| Front block | 17.8 m wide, cornice 22.4 m, gable 24 m, turrets 32.7 m | IGN LiDAR HD; storeys scaled on photographs |
| Nave eaves and ridge | 19.4 m, 21.9 m | IGN LiDAR HD |
| Dome | 11.6 m wide, 38 m, cross 40.7 m | IGN LiDAR HD |

Replaced provider ways: 130500659, 130502248. 

## Modelling choices and limits

The front follows three frontal photographs. The nave sides and the apse are seen only in part and repeat the bay that is visible.

Our Lady over the front is a plain gilded silhouette. The painted zigzag of the dome band is one gold ring. The ground falls about 3 m from the front to the apse; the walls run down to it.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-notre-dame-de-la-victoire-saint-raphael`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-notre-dame-de-la-victoire-saint-raphael/basilique-notre-dame-de-la-victoire-saint-raphael.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-notre-dame-de-la-victoire-saint-raphael --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8,141 | 10 | 129,876 |
| far | 3,384 | 8 | 58,816 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
