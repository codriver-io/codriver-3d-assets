# Osgoode Hall

Original procedural exterior, Toronto, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Law courts and Law Society of Ontario, begun in 1829 by John Ewart, extended in 1844-46 by Henry Bowyer Lane and given its sandstone centre by Cumberland and Storm in 1857-60: a six-column portico on three rusticated arches between two red brick wings with porticoes of their own.

- [Osgoode Hall, Wikipedia](https://en.wikipedia.org/wiki/Osgoode_Hall)
- [OSM mapped outline (relation 37964)](https://www.openstreetmap.org/relation/37964)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [1OsgoodeHallToronto.jpg — Mikerussell at English Wikipedia — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:1OsgoodeHallToronto.jpg)
- [2020-09-10 Osgoode Hall 007.jpg — Thomas1313 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2020-09-10_Osgoode_Hall_007.jpg)
- [Panorama of the grounds at Osgoode Hall, at the Intersection of University and Queen, 2017 07 29 -d (44127471710).jpg — booledozer — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Panorama_of_the_grounds_at_Osgoode_Hall,_at_the_Intersection_of_University_and_Queen,_2017_07_29_-d_%2844127471710%29.jpg)
- [Three Quarter view Osgoode Hall HDR.jpg — Oaktree b — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Three_Quarter_view_Osgoode_Hall_HDR.jpg)
- City of Toronto orthophoto (Open Government Licence – Toronto)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.3858, 43.6521]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front | 77 m between the outer walls of the wings | OSM parts, City of Toronto orthophoto |
| Centre | 34.5 m wide, cornice 18 m, balustrade 19 m, urns 20.6 m | LiDAR, photograph |
| Wings | 21.7 m wide, eaves 14.4 m, ridge 17.5 m | LiDAR |
| Centre portico | columns 6.3 to 12.6 m, pediment 18.1 m | LiDAR, OSM parts, photograph |
| Great Library | roof 20.7 m | LiDAR |
| Ventilation stack | 25.2 m | LiDAR |

Replaced provider ways: 37964. 

## Modelling choices and limits

The mapped parts sit about 1 m north of the laser heights on the south front; the model follows the laser heights.

The library and court ranges behind the front are simplified to their walls, window rows and roof shapes; their east side is not shown in any open photograph and its windows are estimated. Vermiculated stone and carved keystones are plain. The iron fence and lawns are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks osgoode-hall-toronto`
- Focused test: `node --test src/peregrine/landmarks/top-cities/osgoode-hall-toronto/osgoode-hall-toronto.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids osgoode-hall-toronto --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 28,820 | 10 | 382,176 |
| far | 3,589 | 6 | 51,384 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
