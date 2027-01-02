# Gare d’Arras

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Arras, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The rebuilt station of Arras: a long low hall between two orange brick end walls, its whole front one window behind forty slim white fins, with a round clock hung on the glass and a thin canopy over the doors.

**Architect:** Post-war reconstruction; the architect is not named in the sources read.

- [Gare d'Arras (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_d'Arras)
- [OSM mapped outline (way 144304399)](https://www.openstreetmap.org/way/144304399)
- [OSM mapped outline (way 674546296)](https://www.openstreetmap.org/way/674546296)
- [OSM mapped outline (way 674540608)](https://www.openstreetmap.org/way/674540608)
- [OSM mapped outline (way 674537196)](https://www.openstreetmap.org/way/674537196)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare d'Arras.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20d'Arras.JPG)
- [Gare d'Arras-2013.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20d'Arras-2013.jpg)
- [Arras Gare R01.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Arras%20Gare%20R01.jpg)
- [Arras Gare R02.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Arras%20Gare%20R02.jpg)
- [Arras Gare R03.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Arras%20Gare%20R03.jpg)
- [Arras Gare R04.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Arras%20Gare%20R04.jpg)
- [Station Arras 2025.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Station%20Arras%202025.jpg)
- [Arras, Place de la gare 01.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Arras%2C%20Place%20de%20la%20gare%2001.jpg)
- [Gare d'Arras - Parvis sous la pluie (sept 2022).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20d'Arras%20-%20Parvis%20sous%20la%20pluie%20%28sept%202022%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.7816, 50.2867]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall | 46 by 15.2 m | OSM way 674546296 |
| Hall height | 8.7 m at the front, 9.6 m at the ridge | LiDAR 8.6 to 9.4 m |
| Entrance canopy | 3.9 m high | LiDAR 3.5 to 3.9 m |
| Low wings | 4.3 m | LiDAR 3.4 to 5.5 m |
| Platform canopy | 107 by 6.4 m, 3.8 m high | OSM, LiDAR 3.3 m |

Replaced provider ways: 144304399, 674546296, 674540608, 674537196.

## Modelling choices and limits

The carved panels of the end walls are plain raised blocks. The shops in the low wings are drawn as plain glazing.

The station name, operator and shop signs, lettering, tracks and wires are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-d-arras`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-d-arras/gare-d-arras.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-d-arras --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 1350 | 9 | 33600 |
| far | 372 | 6 | 16104 |

**Cityscape: verified. Full 3D world: verified.**
