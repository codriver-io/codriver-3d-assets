# Cathédrale Saint-Maclou de Pontoise

Original procedural exterior, Pontoise, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The cathedral above the old town of Pontoise (12th to 16th centuries): one tall Flamboyant tower with a small Renaissance crown beside a gabled west front with a rose, a high slate nave between two rows of pointed chapel roofs, and a rounded east end ringed with chapels under brown tiles.

- [Cathédrale Saint-Maclou de Pontoise (Wikipédia)](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Saint-Maclou_de_Pontoise)
- [OSM mapped outline (way 27758761)](https://www.openstreetmap.org/way/27758761)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cathédrale Pontoise.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Pontoise.jpg)
- [Cathédrale Saint-Maclou - façade occidentale.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Maclou_-_fa%C3%A7ade_occidentale.jpg)
- [Clocher place Grand Martroy.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Clocher_place_Grand_Martroy.jpg)
- [Façade méridionale.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_m%C3%A9ridionale.jpg)
- [Façade septentrionale.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_septentrionale.jpg)
- [Pontoise (95), cathédrale Saint-Maclou, depuis la place du Grand-Martroy.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pontoise_%2895%29%2C_cath%C3%A9drale_Saint-Maclou%2C_depuis_la_place_du_Grand-Martroy.jpg)
- [Pontoise (95), cathédrale Saint-Maclou, depuis la rue Thiers au sud (1).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pontoise_%2895%29%2C_cath%C3%A9drale_Saint-Maclou%2C_depuis_la_rue_Thiers_au_sud_%281%29.jpg)
- [Pontoise (95), cathédrale St-Maclou, chevet 1.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pontoise_%2895%29%2C_cath%C3%A9drale_St-Maclou%2C_chevet_1.JPG)
- [Abside et toits chapelles.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Abside_et_toits_chapelles.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.0972, 49.0506]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tower | 37.4 m to its balustrade, 46.2 m to the crown, 48.7 m with the cross | LiDAR 38 to 39 m and 44 m, photographs |
| Nave ridge | 23.6 m | LiDAR 23 to 24 m |
| Aisle roofs | 14.4 m north, 15 m south | LiDAR |
| Plan | 56 by 36 m | OSM way 27758761 |

Replaced provider ways: 27758761.

## Modelling choices and limits

Windows follow the photographed rhythm. The ground is taken level with the west square; the street to the south lies lower.

Gargoyles, statues and carved friezes are left out, as are the monumental stairs and terrace on the street below the south side.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-maclou-de-pontoise`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-maclou-de-pontoise/cathedrale-saint-maclou-de-pontoise.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-maclou-de-pontoise --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9913 | 8 | 139788 |
| far | 2697 | 6 | 44320 |

**Cityscape: verified. Full 3D world: verified.**
