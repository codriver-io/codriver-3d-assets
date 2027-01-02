# Gare de Tourcoing

Original procedural exterior, Tourcoing, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The border station of Tourcoing: a tall glass gable of seven arched lights under a white clock turret, striped brick-and-stone piers, long arcaded wings and two mansard pavilions at the ends.

**Architect:** Sidney Dunnett (died in 1895), opened in 1905.

- [Gare de Tourcoing (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_de_Tourcoing)
- [OSM mapped outline (way 56238708)](https://www.openstreetmap.org/way/56238708)
- [OSM mapped outline (way 1272972969)](https://www.openstreetmap.org/way/1272972969)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare de Tourcoing (2023).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Tourcoing_%282023%29.jpg)
- [Tourcoing gare gp.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Tourcoing_gare_gp.jpg)
- [Gare de Tourcoing.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20de%20Tourcoing.JPG)
- [Gare de Tourcoing.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20de%20Tourcoing.jpg)
- [Gare de Tourcoing (2).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20de%20Tourcoing%20%282%29.jpg)
- [Tourcoing gare halle centrale face.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Tourcoing%20gare%20halle%20centrale%20face.jpg)
- [Gare de Tourcoing, France.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20de%20Tourcoing%2C%20France.JPG)
- [Jielbeaumadier gare de tourcoing 2008.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Jielbeaumadier%20gare%20de%20tourcoing%202008.jpg)
- [Gare de Tourcoing - Quai Saint-Philibert.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20de%20Tourcoing%20-%20Quai%20Saint-Philibert.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.1682, 50.7166]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 107 m | OSM way 56238708 |
| Hall | 22 m wide, eaves 11.8 m, ridge 16.6 m | LiDAR 16.3 m, photographs |
| Wings | 6.6 m, roof 9.5 m | LiDAR 9.6 m |
| End pavilions | 18.4 m, chimneys 20.3 m | LiDAR 18 to 18.6 m |
| Clock turret | 24 m, 26.5 m with its spike | photographs; not in the LiDAR model |

Replaced provider ways: 56238708, 1272972969.

## Modelling choices and limits

The rear gable, which has two storeys of windows between brick panels, is drawn as one brick gable with arched lights.

The station name, operator signs, tracks, wires, stairs to the metro and street furniture are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-tourcoing`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-tourcoing/gare-de-tourcoing.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-tourcoing --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 22874 | 11 | 305520 |
| far | 3957 | 8 | 58444 |

**Cityscape: verified. Full 3D world: verified.**
