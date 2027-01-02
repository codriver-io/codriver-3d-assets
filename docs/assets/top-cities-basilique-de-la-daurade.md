# Basilique Notre-Dame de la Daurade

Original procedural exterior, Toulouse, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The basilica on the Garonne quay: a severe stone portico of six giant columns under a pediment, between two plain stone pavilions, in front of a large brick church with half-round apses and low tiled roofs.

**Architect:** Joseph-Marie-Guillaume-Bernard de Virebent, from 1764 to the 19th century; portico about 1840 to 1883 (public domain).

- [Basilique Notre-Dame de la Daurade, Wikipedia](https://fr.wikipedia.org/wiki/Basilique_Notre-Dame_de_la_Daurade)
- [OSM mapped outline (way 38129169)](https://www.openstreetmap.org/way/38129169)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [France Toulouse eglise daurade.jpg — Pinpin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:France_Toulouse_eglise_daurade.jpg)
- [Basilique Notre-Dame de la Daurade.JPG — Florent Pécassou — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Notre-Dame_de_la_Daurade.JPG)
- [Basilique Notre-Dame la Daurade.jpg — Nip — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Notre-Dame_la_Daurade.jpg)
- [Notre-Dame de la Daurade.JPG — Caroline Léna Becker — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Notre-Dame_de_la_Daurade.JPG)
- [Basilique Notre-Dame de la Daurade (Toulouse).jpg — Gzen92 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Notre-Dame_de_la_Daurade_(Toulouse).jpg)
- [Basilique de la Daurade - septembre 2020 01.jpg — Patrice Bon — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_de_la_Daurade_-_septembre_2020_01.jpg)
- [Basilique de la Daurade - septembre 2020 03.jpg — Patrice Bon — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_de_la_Daurade_-_septembre_2020_03.jpg)
- [31 - Toulouse - Basilique de la Daurade - Façade.jpg — Didier Descouens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:31_-_Toulouse_-_Basilique_de_la_Daurade_-_Fa%C3%A7ade.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.439762,43.60092]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | about 73 m from the columns to the choir apse; 38 m across the two arms | IGN LiDAR HD; OSM outline |
| Roofs | eaves 25.4 m, ridge 29 m | LiDAR HD |
| Stone front | pavilions 21 m to the cornice, pediment 25 m | LiDAR HD |
| Columns | six, about 16.5 m with capital | proportion from the photographs |

Replaced mapped objects: way 38129169. 

## Modelling choices and limits



The brick vestries round the apses are simplified. The order of the columns is a plain Tower-of-the-Winds profile without leaves. Colours estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-de-la-daurade`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-de-la-daurade/basilique-de-la-daurade.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-de-la-daurade --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9,592 | 11 | 145,696 |
| far | 2,222 | 7 | 41,444 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
