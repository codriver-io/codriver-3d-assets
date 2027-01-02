# Vieille Bourse de Lille

Original procedural exterior, Lille, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The old exchange of 1653 between the Grand-Place and the Place du Théâtre: a ring of merchants’ houses in red brick and golden carved stone round an arcaded court, with red dormers and a small brick and lead campanile.

**Architect:** Julien Destrée, 1652–1653.

- [Vieille Bourse de Lille (Wikipédia)](https://fr.wikipedia.org/wiki/Vieille_Bourse_de_Lille)
- [OSM mapped outline (relation 1624692)](https://www.openstreetmap.org/relation/1624692)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Vieille Bourse de Lille en octobre 2020 - façade place Charles-de-Gaulle.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Vieille%20Bourse%20de%20Lille%20en%20octobre%202020%20-%20fa%C3%A7ade%20place%20Charles-de-Gaulle.jpg)
- [France-Lille-VieilleBourse-FacadeGrandPlace.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:France-Lille-VieilleBourse-FacadeGrandPlace.jpg)
- [Vieille Bourse 1.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Vieille%20Bourse%201.JPG)
- [Vieille Bourse 5.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Vieille%20Bourse%205.JPG)
- [Vieille Bourse 6.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Vieille%20Bourse%206.JPG)
- [Lille vieille bourse facade.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille%20vieille%20bourse%20facade.JPG)
- [Lille vieille bourse detail facade ouest.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille%20vieille%20bourse%20detail%20facade%20ouest.jpg)
- [Campanile of la Vieille Bourse Place du Gl DeGaulle (Lille) (cropped).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Campanile_of_la_Vieille_Bourse_Place_du_Gl_DeGaulle_%28Lille%29_%28cropped%29.jpg)
- [Lille vieille bourse aile.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille_vieille_bourse_aile.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.06428, 50.63705]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 40.2 by 34.8 m | OSM relation 1624692 |
| Court | 20.8 by 14.8 m | OSM |
| Eaves and ridge | 11.9 and 17.4 m | LiDAR 11 to 12 m and 17 to 17.5 m |
| Chimneys | 19.8 m | LiDAR 19.2 m |
| Campanile | about 29 m with its finial | photographs; the LiDAR model does not show it |

Replaced provider ways: r1624692, 832981854.

## Modelling choices and limits

The carved pilasters are plain golden strips. The dormer and window rhythm of the front is kept; every side has its central doorway.

Garlands, masks, caryatids, shop signs and café terraces are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks vieille-bourse-de-lille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/vieille-bourse-de-lille/vieille-bourse-de-lille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids vieille-bourse-de-lille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16643 | 11 | 236080 |
| far | 3335 | 8 | 51368 |

**Cityscape: verified. Full 3D world: verified.**
