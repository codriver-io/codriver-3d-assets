# Tour de la Bourse

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Office tower of 1964 on Square Victoria, by Luigi Moretti and the engineer Pier Luigi Nervi: four pale concrete corner columns that taper upwards, and between them slightly bowed curtain walls of dark bronze, cut into three blocks by recessed plant floors.

Architect: Luigi Moretti with Greenspoon, Freedlander & Dunne; structure by Pier Luigi Nervi, 1964. The rights decision is the owner's.

- [Tour de la Bourse, Wikipédia](https://fr.wikipedia.org/wiki/Tour_de_la_Bourse)
- [Tour de la Bourse, Wikipedia](https://en.wikipedia.org/wiki/Tour_de_la_Bourse)
- [OSM mapped outline (way 19896201)](https://www.openstreetmap.org/way/19896201)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [TourBoursenov.jpg — Mtlfiredude — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:TourBoursenov.jpg)
- [800 rue du Square-Victoria - 2022-10-10 - 01.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:800_rue_du_Square-Victoria_-_2022-10-10_-_01.jpg)
- [Market Tower - panoramio.jpg — Mario Hains — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Market_Tower_-_panoramio.jpg)
- [Tour de la Bourse August 2017 02.jpg — Arild Vågen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_de_la_Bourse_August_2017_02.jpg)
- [Tour de la Bourse Montreal 01.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_de_la_Bourse_Montreal_01.JPG)
- [Tour de la Bourse Montreal 06.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_de_la_Bourse_Montreal_06.JPG)
- [Tour de la Bourse, Montréal, Northeast view 20170410 1.jpg — DXR — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_de_la_Bourse,_Montr%C3%A9al,_Northeast_view_20170410_1.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.56175, 45.50061]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tower | 47.5 m square over the columns, curtain wall to 185 m, plant to 190.6 m | OSM part 1094930216, LiDAR; published height 190 m |
| Columns | 5 m at the foot, 3.4 m at the top, 187.2 m high | photographs, LiDAR |
| Plant recesses | 22 to 26, 76 to 80.5 and 128 to 132.5 m | measured on an almost level photograph against the total height |
| Hall block | 67.6 × 49.5 m, 22 m, upper part 27.8 m high | LiDAR sections, OSM |

Replaced provider ways: 19896201, 1094930216, 1094930217. 

## Modelling choices and limits

Each side is bowed in four flat facets, 0.9 m in all, as the real one is faceted. Mullions and floor bands are real members near and strips in one plane far away.

The recesses are drawn as plain dark bands with a few diagonal members. The trading-hall block beside the tower is simplified, and its lower floor carries no shop fronts or signs. The hotel behind it is not part of the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-de-la-bourse-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-de-la-bourse-montreal/tour-de-la-bourse-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-de-la-bourse-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11,156 | 8 | 168,604 |
| far | 1,646 | 6 | 32,004 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
