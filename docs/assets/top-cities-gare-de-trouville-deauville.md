# Gare de Trouville-Deauville

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Deauville, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The seaside station in Norman style: three tall brick gables with white half-timbering over a long porch, a steep brown roof, two low wings running back beside the tracks and two platform canopies.

**Architect:** Jean Philippot, 1931.

- [Gare de Trouville - Deauville (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_de_Trouville_-_Deauville)
- [OSM mapped outline (way 63613733)](https://www.openstreetmap.org/way/63613733)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [2019 gare de Deauville.jpg — Philippe Alès — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2019_gare_de_Deauville.jpg)
- [Façade Gare Deauville 2022.jpg — Loxyger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_Gare_Deauville_2022.jpg)
- [Gare de Trouville - Deauville 01.jpg — Clicsouris — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Trouville_-_Deauville_01.jpg)
- [BV Trouville - Deauville par Cramos.JPG — Cramos — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:BV_Trouville_-_Deauville_par_Cramos.JPG)
- [Gare Trouville Deauville - Deauville (FR14) - 2021-11-12 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Trouville_Deauville_-_Deauville_%28FR14%29_-_2021-11-12_-_1.jpg)
- [Gare Trouville Deauville - Deauville (FR14) - 2021-11-12 - 10.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Trouville_Deauville_-_Deauville_%28FR14%29_-_2021-11-12_-_10.jpg)
- [Gare Trouville Deauville - Deauville (FR14) - 2021-11-12 - 4.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Trouville_Deauville_-_Deauville_%28FR14%29_-_2021-11-12_-_4.jpg)
- [Gare de Trouville - Deauville 12.jpg — Clicsouris — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Trouville_-_Deauville_12.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [0.08433, 49.35991]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front | 86 m, wings to 63 m behind it | OSM way 63613733, LiDAR surface |
| Ridge | 13.4 m | LiDAR 13.2 to 13.7 m |
| Front gables | 13.8 m | LiDAR 13.8 m |
| Wings | 8.7 and 9.1 m | LiDAR 8.5 to 9.5 m |
| Canopies | 5.2 and 5.6 m | LiDAR 5 to 5.7 m |

Replaced provider ways: 63613733.

## Modelling choices and limits

The canopies run on beyond the survey used here and end where it ends.

The station and operator names, coats of arms, tracks, trains, wires and lamps are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-trouville-deauville`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-trouville-deauville/gare-de-trouville-deauville.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-trouville-deauville --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9407 | 9 | 136648 |
| far | 1417 | 6 | 28204 |

**Cityscape: verified. Full 3D world: verified.**
