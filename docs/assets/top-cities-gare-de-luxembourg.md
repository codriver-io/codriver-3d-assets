# Luxembourg station

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Luxembourg City, Luxembourg, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

Luxembourg railway station: a yellow sandstone portal with a great arched window between paired columns, a slim clock tower with a green copper spire, long slate mansard roofs with small copper dormers, and a low glass hall from 2012.

**Architect:** Alexander Rüdell, with Jüsgen and Scheuffel, 1907 to 1913; dates of death of Jüsgen and Scheuffel not found; glass hall 2012, architect not found (recent part, owner to decide on rights before publishing).

- [Luxembourg station, Wikipedia](https://en.wikipedia.org/wiki/Luxembourg_railway_station)
- [Wikipedia: Luxembourg railway station](https://en.wikipedia.org/wiki/Luxembourg_railway_station)
- [Geoportal Luxembourg: aerial photographs](https://map.geoportail.lu/)
- [OSM mapped outline (way 209293282)](https://www.openstreetmap.org/way/209293282)
- [OSM mapped outline (way 209293283)](https://www.openstreetmap.org/way/209293283)
- [OSM mapped outline (way 198144651)](https://www.openstreetmap.org/way/198144651)
- [Administration du cadastre et de la topographie, Luxembourg, orthophotos and LiDAR (CC0): setting-out](https://data.public.lu/)
- [Luxemburg station 2018 03.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Luxemburg_station_2018_03.jpg)
- [Luxembourg Railway Station in 2019.12.jpg — CAPTAIN RAJU — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Luxembourg_Railway_Station_in_2019.12.jpg)
- [Luxembourg, place de la Gare 11-2020 (101).jpg — GilPe — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Luxembourg,_place_de_la_Gare_11-2020_(101).jpg)
- [LUXGARE8.jpg — Basile — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:LUXGARE8.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.134021,49.599992]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 133 m along the square, 34 m deep | OSM ways 209293282, 209293283 and 198144651; official aerial |
| Clock tower | 6.8 m wide, copper top about 48 m, point 51.5 m | photograph scaled by the plan; no height data read |
| Portal | 22 m wide, gable top about 33 m | photograph scaled by the plan |
| Wings | eaves about 11 m, roofs about 19 m | photograph scaled by the plan |

Replaced mapped objects: way 209293282, way 209293283, way 198144651. 

## Modelling choices and limits

The station name on the glass hall and the railway signs are left out.

All heights are scaled from one front photograph against the plan, so they may be out by about 5 %. The south offices and the platform side are inferred from the aerial.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-luxembourg`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-luxembourg/gare-de-luxembourg.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-luxembourg --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10,835 | 9 | 153,084 |
| far | 3,063 | 7 | 47,860 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
