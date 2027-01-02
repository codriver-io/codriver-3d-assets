# Canada Life Building

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toronto, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Beaux-Arts head office of 1931 on University Avenue at Queen Street: a long limestone block with a ten-column colonnade, two lower end wings, stepped stages and a square belfry that carries an open steel weather beacon.

Architects: Sproatt and Rolph, 1931. Henry Sproatt died in 1934 and Ernest Rolph in 1958, less than 70 years ago for the second; the rights decision is the owner's.

- [Canada Life Building, Wikipedia](https://en.wikipedia.org/wiki/Canada_Life_Building)
- [OSM mapped outline (way 34121572)](https://www.openstreetmap.org/way/34121572)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [1Canada Life Building.jpg — The original uploader was SimonP at English Wikipedia. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:1Canada_Life_Building.jpg)
- [Canada Life - 20200221.jpg — Sikander Iqbal — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Canada_Life_-_20200221.jpg)
- [Canada Life Building, Toronto, Ontario (29375673524).jpg — Ken Lund from Reno, Nevada, USA — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Canada_Life_Building,_Toronto,_Ontario_%2829375673524%29.jpg)
- [Canada Life Insurance Building with Campbell House Museum (9160023609).jpg — Richie Diesterheft from Santa Barbara, CA, USA — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Canada_Life_Insurance_Building_with_Campbell_House_Museum_%289160023609%29.jpg)
- [Queen Street and University Avenue, September 30 2024.jpg — Dillan Payne — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Queen_Street_and_University_Avenue,_September_30_2024.jpg)
- [Toronto centre-ville 2011.jpg — abdallahh from Montréal, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Toronto_centre-ville_2011.jpg)
- City of Toronto orthophoto (Open Government Licence – Toronto)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.3869, 43.6518]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 32.2 × 94.5 m | LiDAR; OSM lies about 2 m west of it |
| Wings, middle, cross bar | 39.4, 51.9 and 57.9 m | LiDAR |
| Belfry | 11.8 m square, 76.4 m | OSM parts, LiDAR |
| Beacon | 97.5 m | LiDAR 96.9 m less 1.6 m of pavement; OSM 97.8 m |
| Colonnade | ten columns 3.62 m apart, entablature 19.2 m | OSM parts, LiDAR |

Replaced provider ways: 34121572. 

## Modelling choices and limits

The aerial picture leans 3 to 5 m at roof level, so every edge follows the laser heights.

Carved ornament is reduced to plain mouldings, and the lettering on the tower is left out. Windows on the light courts and the lane side are estimated; the footbridge over the lane to the newer office block is left out. The beacon is shown white and does not change with the weather.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks canada-life-building-toronto`
- Focused test: `node --test src/peregrine/landmarks/top-cities/canada-life-building-toronto/canada-life-building-toronto.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids canada-life-building-toronto --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16,628 | 9 | 219,032 |
| far | 4,376 | 5 | 49,832 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
