# Opéra de Lille

Original procedural exterior, Lille, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The Belle Époque opera house on the Place du Théâtre: a pale stone front with three tall arched windows between columns and relief groups, a crown of statues round Apollo, and behind it the low auditorium cone and the steep curved roof of the stage house.

**Architect:** Louis-Marie Cordonnier (died in 1940), 1907–1913, opened in 1923.

- [Opéra de Lille (Wikipédia)](https://fr.wikipedia.org/wiki/Op%C3%A9ra_de_Lille)
- [OSM mapped outline (relation 11371717)](https://www.openstreetmap.org/relation/11371717)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [2017-04 Opéra de Lille.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:2017-04_Op%C3%A9ra_de_Lille.jpg)
- [Lille opera vue frontale.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille_opera_vue_frontale.jpg)
- [Lille opera cote.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille_opera_cote.jpg)
- [Opéra - Lille (FR59) - 2024-02-24 - 1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Op%C3%A9ra_-_Lille_%28FR59%29_-_2024-02-24_-_1.jpg)
- [Opéra de Lille, dôme - 2012-04-04.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Op%C3%A9ra_de_Lille%2C_d%C3%B4me_-_2012-04-04.JPG)
- [Lille, vue du haut du beffroi J1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille%2C_vue_du_haut_du_beffroi_J1.jpg)
- [Lille, vue du haut du beffroi J2.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille%2C_vue_du_haut_du_beffroi_J2.jpg)
- [Lille place theatre CCI opera.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille_place_theatre_CCI_opera.jpg)
- [Lille opera parvis face.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille_opera_parvis_face.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.065, 50.6374]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 38 by 67 m | OSM relation 11371717 |
| Main cornice | 18.2 m | photographs |
| Attic | 22.6 m, vases 25.5 m | LiDAR 23 to 25 m |
| Statue group | 28.8 m | LiDAR 29 m, photographs |
| Auditorium lantern | 31.4 m | LiDAR 31 m |
| Stage house | 40 to 41 m | LiDAR 40 m |

Replaced provider ways: r11371717, 832979958, 832979957, 832979959.

## Modelling choices and limits

The balcony windows and side elevations follow the photographed rhythm. The rear and north sides are read from the plan and the measured roofs only.

The carved reliefs and statues are simplified figures; season banners, posters, lamps and lettering are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks opera-de-lille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/opera-de-lille/opera-de-lille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids opera-de-lille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10156 | 7 | 148784 |
| far | 2236 | 5 | 39260 |

**Cityscape: verified. Full 3D world: verified.**
