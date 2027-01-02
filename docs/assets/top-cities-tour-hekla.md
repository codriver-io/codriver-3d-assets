# Tour Hekla

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Puteaux, La Défense, France, paris-region-north batch 2026-12-31.

## Identity and evidence

Jean Nouvel’s 220 m tower at La Défense, cut like a crystal: seven leaning folds that swell to a shoulder and close on an open steel crown, each facet hatched with level or upright metal fins, with loggias stacked up the western edge.

**Architect:** Jean Nouvel (born 1945, living), completed in 2022.

- [Tour Hekla (Wikipédia)](https://fr.wikipedia.org/wiki/Tour_Hekla)
- [OSM mapped outline (way 1112248133)](https://www.openstreetmap.org/way/1112248133)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Photo tour Hekla janvier 2022.jpg — TheElderDog — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Photo_tour_Hekla_janvier_2022.jpg)
- [Tour Hekla Avril 2024 1.jpeg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Tour_Hekla_Avril_2024_1.jpeg)
- [Tour Hekla Mars 2024 1.jpeg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Tour_Hekla_Mars_2024_1.jpeg)
- [Tour Hekla Mars 2024 2.jpeg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Tour_Hekla_Mars_2024_2.jpeg)
- [La Défense depuis l'Arc de Triomphe Janvier 2023 (cropped).jpg — Arthur Weidmann — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_D%C3%A9fense_depuis_l'Arc_de_Triomphe_Janvier_2023_%28cropped%29.jpg)
- [Hekla Tower in construction - 2021-07-31.jpg — Bretwa — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Hekla_Tower_in_construction_-_2021-07-31.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.2352, 48.889]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Foot | 49 by 76 m | OSM way 1112248133 |
| Shaft at 200 m | 42 by 60 m | LiDAR taken while the crown was unfinished |
| Roof slab | 204.5 m | LiDAR 203 to 206 m |
| Crown | 220 m | published height |
| Lobby | 8 m | photographs |

Replaced provider ways: 1112248133.

## Modelling choices and limits

The real tower has more and smaller facets; this model keeps seven edges of four points each, so the main folds and the crown read from every side. The heights of the shoulders were read from photographs.

Signs, neighbouring decks, footbridges and the planting inside the loggias are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-hekla`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-hekla/tour-hekla.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-hekla --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3931 | 6 | 62668 |
| far | 1151 | 6 | 28336 |

**Cityscape: verified. Full 3D world: verified.**
