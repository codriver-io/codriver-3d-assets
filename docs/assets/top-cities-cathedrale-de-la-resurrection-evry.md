# Cathédrale de la Résurrection

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Évry-Courcouronnes, France, paris-region-north batch 2026-12-31.

## Identity and evidence

Mario Botta’s cathedral at Évry: a cylinder of red brick cut by a sloping plane and crowned by twenty-four lime trees, with a black steel bell frame and cross on its high side above a great half-round doorway.

**Architect:** Mario Botta (born 1943, living), 1992–1995.

- [Cathédrale de la Résurrection d'Évry (Wikipédia)](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_de_la_R%C3%A9surrection_d'%C3%89vry)
- [OSM mapped outline (way 299039706)](https://www.openstreetmap.org/way/299039706)
- [OSM mapped outline (way 63746934)](https://www.openstreetmap.org/way/63746934)
- [OSM mapped outline (way 1464444161)](https://www.openstreetmap.org/way/1464444161)
- [OSM mapped outline (way 1464206924)](https://www.openstreetmap.org/way/1464206924)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [1 Evry Cathedral.jpg — Pino Musi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:1_Evry_Cathedral.jpg)
- [2 Evry Cathedral.jpg — Pino Musi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2_Evry_Cathedral.jpg)
- [Cathedrale-Evry IMG 6564.jpg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Cathedrale-Evry_IMG_6564.jpg)
- [Cathedrale-Evry IMG 6573.jpg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Cathedrale-Evry_IMG_6573.jpg)
- [Cathedrale-Evry IMG 6581.jpg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Cathedrale-Evry_IMG_6581.jpg)
- [Cathédrale Résurrection Saint Corbinien - Évry-Courcouronnes (FR91) - 2026-08-15 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_R%C3%A9surrection_Saint_Corbinien_-_%C3%89vry-Courcouronnes_%28FR91%29_-_2026-08-15_-_1.jpg)
- [Town hall and cathedral of Evry.jpg — see file page — licence on the file page; comparison only](https://fr.wikipedia.org/wiki/Fichier:Town_hall_and_cathedral_of_Evry.jpg)
- [2 Evry photo Pino-Musi.jpg — Photograph by Pino Musi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2_Evry_photo_Pino-Musi.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.4285, 48.6239]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Cylinder | 38.4 m across | OSM ring, 38.1 to 38.4 m |
| Brick crown | 18 m on the low side, 33 m on the high side | LiDAR ring peaks less the tree crowns; published figures 17 and 34 m |
| Inner roof | 26 m falling to 14 m | LiDAR |
| Bell frame | 35 m | OSM and photographs |
| Cross | 40 m | OSM |

Replaced provider ways: 299039706, 63746934, 1464444161, 1464206924, 1464444162, 1464444163, 244776073, 1464444164, 244776058, 1464444160, 1464444159, 258479687, 244776070, 244776065, 244776075, 1464206925, 244776066, 244776064.

## Modelling choices and limits

The brick courses are drawn as every eighth band. The trees are part of the building’s design and are modelled as simple crowns. The slits on the south-east side are placed by analogy with the photographed north side.

The interior, the brick offices and flats that wrap the square, and the street furniture are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-de-la-resurrection-evry`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-de-la-resurrection-evry/cathedrale-de-la-resurrection-evry.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-de-la-resurrection-evry --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5684 | 11 | 95488 |
| far | 1355 | 6 | 29848 |

**Cityscape: verified. Full 3D world: verified.**
