# Hôtel de ville de Roubaix

Original procedural exterior, Roubaix, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Roubaix's town hall on the Grand-Place: the cream stone front with its great arched window, clock and carved gable, steep slate roof and slender lead campanile, between two long lower wings with pedimented fronts.

Architect: Victor Laloux (died 1937), opened 1911; begun by Ernest Thibeau (died 1919).

- [Hôtel de ville de Roubaix](https://fr.wikipedia.org/wiki/H%C3%B4tel_de_ville_de_Roubaix)
- [OSM mapped outline (relation 3286345)](https://www.openstreetmap.org/relation/3286345)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [20150125 roubaix070.JPG — Jean Housen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20150125_roubaix070.JPG)
- [20150125 roubaix083.JPG — Jean Housen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20150125_roubaix083.JPG)
- [20190316 002 roubaix.jpg — Jean Housen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20190316_002_roubaix.jpg)
- [20190316 070 roubaix.jpg — Jean Housen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20190316_070_roubaix.jpg)
- [Hôtel de ville (3).JPG — Mairie de roubaix — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_ville_(3).JPG)
- [Hôtel Ville Roubaix 12.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_Roubaix_12.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.174, 50.6912]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole group | about 93 x 70 m | OSM mapped outline |
| Front block | 53.4 x 15.4 m, eaves 22.4 m, ridge 34 m | OSM outline and IGN LiDAR HD |
| Campanile | 7.4 m square at its foot, top 53 m | LiDAR returns to 51 m; stages from photographs |
| Side wings | 15 x 61 m, eaves 16 m, roof 22.4 m | OSM outline and IGN LiDAR HD |

Replaced provider objects: relation/3286345. The model owns the town hall's mapped outline, its two side wings included (relation 3286345).

## Modelling choices and limits



Roofs were read from the IGN LiDAR surface; the storeys and the campanile's stages come from frontal photographs scaled on the mapped width. The carved friezes, statues and coats of arms are plain raised panels, the lettering over the door is left out, and the courtyard sides are simplified because no open photograph shows them.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-de-ville-roubaix`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-de-ville-roubaix/hotel-de-ville-roubaix.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-de-ville-roubaix --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16951 | 9 | 237768 |
| far | 3568 | 6 | 54360 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
