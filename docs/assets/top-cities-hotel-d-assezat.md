# Hôtel d’Assézat

Original procedural exterior, Toulouse, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The grandest Renaissance town house of Toulouse, built for a woad merchant: brick and stone wings with three tiers of paired columns, a domed stair tower in their corner, an arcaded loggia and a corbelled gallery round a cobbled court.

**Architect:** Nicolas Bachelier, from 1555; continued by Dominique Bachelier (public domain).

- [Hôtel d’Assézat, Wikipedia](https://fr.wikipedia.org/wiki/H%25C3%25B4tel_d%2527Ass%25C3%25A9zat)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Hotel Assezat Toulouse.jpg — Abxbay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel_Assezat_Toulouse.jpg)
- [Hotel d Assezat Toulouse.jpg — Abxbay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel_d_Assezat_Toulouse.jpg)
- [Haute-Garonne Toulouse Hotel D Assezat - panoramio.jpg — rene boulay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Haute-Garonne_Toulouse_Hotel_D_Assezat_-_panoramio.jpg)
- [Bachelier - Hôtel d'Assézat - Toulouse.jpg — Didier Descouens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bachelier_-_H%C3%B4tel_d%27Ass%C3%A9zat_-_Toulouse.jpg)
- [Bachelier - Hôtel d'Assézat - Toulouse - La cour d'honneur.jpg — Didier Descouens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bachelier_-_H%C3%B4tel_d%27Ass%C3%A9zat_-_Toulouse_-_La_cour_d%27honneur.jpg)
- [Assezat-façade-nord.jpg — Frédéric Neupont — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Assezat-fa%C3%A7ade-nord.jpg)
- [Entrée de l'hôtel d'Assezat.jpg — Jean-Jacques Lasmolles — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_de_l%27h%C3%B4tel_d%27Assezat.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.442025,43.600327]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Court | about 23.6 × 17 to 26 m | IGN aerial and LiDAR HD |
| Wings | parapet 18.3 m, ridge about 20 m | LiDAR HD |
| Tower | dome 32 m, finial about 35 m | LiDAR HD (32 m); finial estimated |
| Loggia range | ridge about 12.9 m | LiDAR HD |

Replaced mapped objects: none. 

## Modelling choices and limits



The street front and the rear walls are inferred from the aerial. The outline is measured by hand because the map-data relation came without geometry. Colours estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-d-assezat`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-d-assezat/hotel-d-assezat.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-d-assezat --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14,376 | 10 | 196,824 |
| far | 4,762 | 8 | 68,924 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
