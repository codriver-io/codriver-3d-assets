# Tour Majunga

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Puteaux, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The 195 m office tower of three folded glass leaves standing side by side at La Défense: their edges lean out and in as they climb, their tops slope to different heights, and sixteen two-storey planted loggias zigzag up the garden face.

**Architect:** Jean-Paul Viguier (living), completed in 2014.

- [Tour Majunga (Wikipédia)](https://fr.wikipedia.org/wiki/Tour_Majunga)
- [OSM mapped outline (way 158760559)](https://www.openstreetmap.org/way/158760559)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [L'arrière de la tour Majunga.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:L'arri%C3%A8re_de_la_tour_Majunga.jpg)
- [Tour Majunga Février 2020.jpeg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Tour_Majunga_F%C3%A9vrier_2020.jpeg)
- [Tour Majunga Octobre 2022.jpeg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Tour_Majunga_Octobre_2022.jpeg)
- [Sun reflection in high rises (Unsplash).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Sun_reflection_in_high_rises_%28Unsplash%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.2432, 48.8887]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tallest leaf | 187 to 198 m | LiDAR |
| Garden leaf | 176 to 193 m | LiDAR |
| Rear leaf | 181 to 176 m | LiDAR |
| Plan | about 54 by 33 m | OSM and LiDAR |

Replaced provider ways: 158760559.

## Modelling choices and limits

Each leaf is one closed folded solid. Floors are drawn two storeys per loggia as on the photograph; the exact line of each fold is read from two photographs.

Tenant names and lettering on the crown are left out, as are the walkway and the garden terraces around the foot.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-majunga`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-majunga/tour-majunga.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-majunga --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5386 | 6 | 72944 |
| far | 402 | 5 | 15120 |

**Cityscape: verified. Full 3D world: verified.**
