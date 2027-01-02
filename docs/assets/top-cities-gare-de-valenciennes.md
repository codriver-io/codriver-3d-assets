# Gare de Valenciennes

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Valenciennes, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The Flemish-revival station of 1909: a great arched hall in brick and pale stone under a high slate roof, round corner turrets, a clock gable with an open metal belfry behind it, glazed low wings and a tall-roofed house at either end.

**Architect:** Opened in 1909; the architect is not named in the sources read.

- [Gare de Valenciennes (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_de_Valenciennes)
- [OSM mapped outline (way 110110538)](https://www.openstreetmap.org/way/110110538)
- [OSM mapped outline (way 110104892)](https://www.openstreetmap.org/way/110104892)
- [Valenciennes station 2019 1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Valenciennes_station_2019_1.jpg)
- [Valenciennes station 2019 3.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Valenciennes_station_2019_3.jpg)
- [Valenciennes Station Gare 2018.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Valenciennes_Station_Gare_2018.jpg)
- [Gare de Valenciennes en 2023.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Valenciennes_en_2023.jpg)
- [Valenciennes station 2026 1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Valenciennes_station_2026_1.jpg)
- [Valenciennes station 2026 2.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Valenciennes_station_2026_2.jpg)
- [Valenciennes - Gare de Valenciennes (01).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Valenciennes_-_Gare_de_Valenciennes_%2801%29.JPG)
- [Valenciennes - Gare de Valenciennes (04).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Valenciennes_-_Gare_de_Valenciennes_%2804%29.JPG)
- [Valenciennes Gare vue de haut.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Valenciennes_Gare_vue_de_haut.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.5167, 50.3636]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 105 m | OSM way 110110538 |
| Great hall | 38.2 by 20 m | OSM |
| Hall cornice | 13.5 m, roof 21.6 m | scaled from photographs |
| Belfry | 38 m | scaled from photographs |
| End houses | 11.6 by 20 m, 16.8 m high | OSM, photographs |

Replaced provider ways: 110110538, 110104892.

## Modelling choices and limits

No LiDAR is published for this place, so the heights are scaled from photographs against the doors and the known widths. Carved figures and coats of arms are plain blocks. The offices beyond the southern house are one simple block.

The station name, the buffet sign, operator signs, flags, tracks, platform canopies and wires are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-valenciennes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-valenciennes/gare-de-valenciennes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-valenciennes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18382 | 9 | 254008 |
| far | 3456 | 6 | 53964 |

**Cityscape: verified. Full 3D world: verified.**
