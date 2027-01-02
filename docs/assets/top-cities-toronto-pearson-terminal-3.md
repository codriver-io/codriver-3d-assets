# Toronto Pearson Terminal 3

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Mississauga, Ontario, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Terminal 3 of Toronto Pearson, opened in 1991, as drivers meet it at the departures road: a hall 370 m long bent round the forecourt, glass on the road side and a white half vault on the other, two glazed lift towers, a glass pyramid, and the white wave roof of the later east hall. The two piers behind are included.

Architect: Scott Associates Architects with B+H Architects, 1991 (later extensions by others). The rights decision is the owner's.

- [Toronto Pearson International Airport, Wikipedia](https://en.wikipedia.org/wiki/Toronto_Pearson_International_Airport)
- [Terminal 3 enhancement, Airport Improvement](https://airportimprovement.com/article/toronto-int-l-undertakes-terminal-enhancement-program-prepare-passenger-growth/)
- [OSM mapped outline (relation 8883468)](https://www.openstreetmap.org/relation/8883468)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Terminal 3 at Toronto Pearson (54595515049).jpg — Daniel from Glasgow, United Kingdom — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Terminal_3_at_Toronto_Pearson_%2854595515049%29.jpg)
- [View from the terminal shuttle cable car, Pearson, 2013 12 07 (2).JPG - panoramio.jpg — OldYorkGuy — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:View_from_the_terminal_shuttle_cable_car,_Pearson,_2013_12_07_%282%29.JPG_-_panoramio.jpg)
- [Approach Road to Pearson Terminal 3.jpg — Coolcaesar — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Approach_Road_to_Pearson_Terminal_3.jpg)
- [Terminal 3 at Pearson Airport, April 30 2026.jpg — Dillan Payne — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Terminal_3_at_Pearson_Airport,_April_30_2026.jpg)
- [Terminal 3 at Toronto Pearson (54595536348).jpg — Daniel from Glasgow, United Kingdom — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Terminal_3_at_Toronto_Pearson_%2854595536348%29.jpg)
- [Toronto ON Airport Lester-B-Pearson Terminal-3 2022-09-19.jpg — Milan Suvajac — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Toronto_ON_Airport_Lester-B-Pearson_Terminal-3_2022-09-19.jpg)
- [Toronto-terminal3.JPG — Qyd — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Toronto-terminal3.JPG)
- [MJK46760 Toronto Pearson, Terminal 3.jpg — Martin Kraft — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:MJK46760_Toronto_Pearson,_Terminal_3.jpg)
- [Terminal 3 at Toronto Pearson (54595629185).jpg — Daniel from Glasgow, United Kingdom — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Terminal_3_at_Toronto_Pearson_%2854595629185%29.jpg)
- City of Toronto orthophoto (Open Government Licence – Toronto)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.6205, 43.6858]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 534 × 709 m with both piers; the low north shed (a blank 4 m strip) is mapped but left out of the model | OSM relation 8883468 |
| Hall | crown line on a circle of 288.5 m radius, from 95° to 166° round its centre; crown 19.2 m, glass foot 11 m | LiDAR, fitted on 18 sections |
| Roofs | 11 m; metal roofs 14.7 and 17 m | LiDAR |
| East hall | 48.5 m wide; roof 21.4 m falling to 13.7 m | LiDAR |
| Lift towers | 10 m square, 35.5 m | LiDAR |
| Pyramid | 21 m square, 25.9 m | LiDAR |
| Piers | 10.9 m; skylights 15 m; west lantern 25.4 m | LiDAR to 300 m from the origin |

Replaced provider ways: 8883468. 

## Modelling choices and limits

Ground is the apron at 169.8 m above sea level: the terrain model is unusable under the building, so heights are surface heights less that figure. Aerial check: Ontario imagery 2018 to 2022 (Open Government Licence – Ontario).

Jet bridges, vehicles, signs and airline names are left out, and so are the garage, the hotel, the people mover and its station, the footbridges and the raised departures road. The satellite building 400 m to the west keeps its base map shape. The control tower stands far across the airfield and is not part of the model. Gate-level windows follow one regular pattern; the heights of the far half of the south pier head are estimated from its near half.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks toronto-pearson-terminal-3`
- Focused test: `node --test src/peregrine/landmarks/top-cities/toronto-pearson-terminal-3/toronto-pearson-terminal-3.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids toronto-pearson-terminal-3 --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15,103 | 10 | 217,404 |
| far | 1,468 | 7 | 31,796 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
