# Billy Bishop Toronto City Airport terminal

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toronto, Canada, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

The passenger terminal of Billy Bishop Toronto City Airport on the Toronto Islands: a white metal-clad building with bands of deep blue glass towards the forecourt, the long white screen wall that runs over the front and past its end as a gateway, the glazed atrium wing, the low concourse with its walkways to the stands, the two-storey link to the ferry building at the quay, and the airport's squat control tower with its flared dark cab.

- [Billy Bishop Toronto City Airport (Wikipedia)](https://en.wikipedia.org/wiki/Billy_Bishop_Toronto_City_Airport)
- [OSM mapped outline (relation 8415135)](https://www.openstreetmap.org/relation/8415135)
- [OSM mapped outline (way 143179001)](https://www.openstreetmap.org/way/143179001)
- [OSM mapped outline (way 1568023842)](https://www.openstreetmap.org/way/1568023842)
- [OSM mapped outline (way 1568023843)](https://www.openstreetmap.org/way/1568023843)
- [OSM mapped outline (way 111057248)](https://www.openstreetmap.org/way/111057248)
- [Natural Resources Canada HRDEM (1 m surface and terrain models) (Open Government Licence - Canada) and City of Toronto orthophotos (Open Government Licence - Toronto): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Billy Bishop Toronto City Airport 34.jpg — Fabian Roudra Baroi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Billy_Bishop_Toronto_City_Airport_34.jpg)
- [BillyBishopAirportTower.jpg — Raysonho @ Open Grid Scheduler / Grid Engine — CC0; comparison only](https://commons.wikimedia.org/wiki/File:BillyBishopAirportTower.jpg)
- [BillyBishopAirportTower2.jpg — Raysonho @ Open Grid Scheduler / Grid Engine — CC0; comparison only](https://commons.wikimedia.org/wiki/File:BillyBishopAirportTower2.jpg)
- [YTZ Control tower.JPG — You may select the license of your choice. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:YTZ_Control_tower.JPG)
- [PorterAirlinesAtBillyBishopAirport2.jpg — Raysonho @ Open Grid Scheduler / Grid Engine — CC0; comparison only](https://commons.wikimedia.org/wiki/File:PorterAirlinesAtBillyBishopAirport2.jpg)
- [Billy Bishop Airport Doors Open 2026, May 23 2026 (04).jpg — Dillan Payne — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Billy_Bishop_Airport_Doors_Open_2026%2C_May_23_2026_%2804%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.3965, 43.6316]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Front building | 11.3 m; screen wall 14.6 m, 133 m long | HRDEM surface minus terrain |
| Atrium wing | 10.4 m high, 19 m wide | HRDEM and orthophoto |
| Concourse | 6 m high, 158 m wide | HRDEM and mapped outline |
| Link to the ferry | 7.4 m; stair tower 10.6 m | HRDEM |
| Older terminal | 3.2 to 7.8 m | HRDEM |
| Control tower | 14.5 m to the cab roof, base 17 x 20 m | HRDEM and mapped outline; tiers from photographs |
| Outline | Relation 8415135, front facing north-west (323.5 degrees) | OpenStreetMap |

Replaced provider outlines: 8415135, 143179001, 1568023842, 1568023843, 111057248. Hangars 1 and 4, the large hangar, the fire hall and the garage keep their mapped outlines.

## Modelling choices and limits

Roofs are flat blocks set out from measured heights inside the mapped outline. Curtain walls are real panes set in dark bars; other walls carry ribbon windows.

Airline names, signs and lettering, aircraft, boarding stairs, roof light masts and the pedestrian tunnel pavilion on the mainland are left out. The hangars, the fire hall and the airfield buildings stay as mapped. Window rhythm on the apron and hangar sides is schematic: no close photograph of them was found.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks billy-bishop-airport-terminal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/billy-bishop-airport-terminal/billy-bishop-airport-terminal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids billy-bishop-airport-terminal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13825 | 10 | 175100 |
| far | 2717 | 5 | 38040 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
