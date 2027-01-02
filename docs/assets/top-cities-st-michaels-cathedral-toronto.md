# St. Michael's Cathedral

Original procedural exterior, Toronto, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Catholic cathedral of 1845-48 by William Thomas, in buff brick: one steep slate roof with gabled dormers over nave and aisles, a rose window over each side porch, and a west tower whose spire was finished in 1867 by Gundry and Langley.

- [St. Michael's Cathedral Basilica (Toronto), Wikipedia](https://en.wikipedia.org/wiki/St._Michael%27s_Cathedral_Basilica_%28Toronto%29)
- [OSM mapped outline (way 43808581)](https://www.openstreetmap.org/way/43808581)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [2018 - St. Michael's Cathedral Basilica - 01.jpg — Oleg Yunakov — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2018_-_St._Michael's_Cathedral_Basilica_-_01.jpg)
- [2018 - St. Michael's Cathedral Basilica - 09.jpg — Oleg Yunakov — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2018_-_St._Michael's_Cathedral_Basilica_-_09.jpg)
- [St Michael's Catholic Cathedral (2) (22897815409).jpg — Larry Koester — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:St_Michael's_Catholic_Cathedral_%282%29_%2822897815409%29.jpg)
- [St. Michael's Cathedral Basilica.jpg — Rosco1011 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:St._Michael's_Cathedral_Basilica.jpg)
- City of Toronto orthophoto (Open Government Licence – Toronto)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.3771, 43.6549]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | 58 × 26 m, side porches 4 m deep | OSM way 43808581, City of Toronto orthophoto |
| Roof | eaves 13.9 m, ridge 23.4 m | LiDAR sections |
| Tower | 8.5 m square, parapet 42.2 m | LiDAR |
| Spire | cross at 79.25 m | published 260 ft; LiDAR slope of the spire agrees |
| Porch gables | 18.4 m | LiDAR |

Replaced provider ways: 43808581, 289215698. 

## Modelling choices and limits

OSM draws the tower 10 m too far east and 10 m square; the model follows the laser heights and the photograph. The spire is slate, as after the 2016 restoration.

Statues are plain figures and window tracery is reduced to its main bars. The low sacristy behind the east window stays with the ordinary map buildings.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks st-michaels-cathedral-toronto`
- Focused test: `node --test src/peregrine/landmarks/top-cities/st-michaels-cathedral-toronto/st-michaels-cathedral-toronto.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids st-michaels-cathedral-toronto --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 20,582 | 8 | 273,840 |
| far | 2,641 | 4 | 40,648 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
