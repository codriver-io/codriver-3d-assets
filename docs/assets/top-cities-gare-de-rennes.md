# Gare de Rennes

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Rennes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The station rebuilt over the tracks: four overlapping rows of translucent air cushions roll over the hall like waves above a planted square that climbs from the street, with a flat roof and long vaulted rooflights behind.

**Architect:** Rebuilt 2015–2019, commonly credited to AREP (not confirmed by the sources used); the architects are living.

- [Gare de Rennes (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_de_Rennes)
- [OSM mapped outline (way 249738036)](https://www.openstreetmap.org/way/249738036)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare-de-Rennes-Juin-2022-Panoramique-01.jpg — Erwan Corre — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare-de-Rennes-Juin-2022-Panoramique-01.jpg)
- [Gare-de-Rennes-Juin-2022-Panoramique-02.jpg — Erwan Corre — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare-de-Rennes-Juin-2022-Panoramique-02.jpg)
- [Parvis gare de Rennes septembre 2022.jpg — Laemito — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Parvis_gare_de_Rennes_septembre_2022.jpg)
- [Rennes station 2022 1.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_station_2022_1.jpg)
- [Rennes station 2022 2.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_station_2022_2.jpg)
- [Rennes station 2026 1.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_station_2026_1.jpg)
- [Gare de Rennes - August 2024.jpg — Lynx1211 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Rennes_-_August_2024.jpg)
- [Gare de Rennes vue du pont Saint-Hélier.jpg — Laemito — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Rennes_vue_du_pont_Saint-H%C3%A9lier.jpg)
- [2025-03-13 Rennes station.jpg — RAIL P (RAIL.PHOTOGRAPHY) — CC0; comparison only](https://commons.wikimedia.org/wiki/File:2025-03-13_Rennes_station.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.67228, 48.1034]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall and southern roof | 131 by 100 m | OSM way 249738036 |
| Crown of the cushions | 19.5 m above the street | LiDAR 18.6 to 19.2 m |
| Leading edges | 11 to 12 m | LiDAR 10.6 to 12.4 m |
| Southern roof | 14.9 m, rooflights 18.8 m | LiDAR 14.7 to 15 m, 18.5 to 18.9 m |
| Top of the square | 7.4 m | LiDAR ground model |

Replaced provider ways: 249738036.

## Modelling choices and limits

The cushions are smooth opaque lenses, slightly wavy as in the photographs, not the exact shape of each pillow. The square is a faceted slope with its planted flanks and metro entrance; its trees and seats are left out.

The station and operator names, platforms, tracks, wires, shelters and the office block at the southern end are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-rennes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-rennes/gare-de-rennes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-rennes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5201 | 10 | 93788 |
| far | 1537 | 7 | 37128 |

**Cityscape: verified. Full 3D world: verified.**
