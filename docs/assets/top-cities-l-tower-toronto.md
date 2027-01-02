# L Tower

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toronto, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Condominium tower of 58 storeys by Daniel Libeskind, finished in 2015 beside Meridian Hall: a blue-green glass blade whose north face rises straight, then curves back to a point over the south wall. Balcony slots run up the sides in broken columns.

Architect: Daniel Libeskind with Page + Steele / IBI Group, 2015. The rights decision is the owner's.

- [L Tower, Wikipedia](https://en.wikipedia.org/wiki/L_Tower)
- [OSM mapped outline (way 238264282)](https://www.openstreetmap.org/way/238264282)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [L Tower from The Esplanande.JPG — Secondarywaltz — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:L_Tower_from_The_Esplanande.JPG)
- [The 'L' building, 2013 09 05 (2).JPG - panoramio.jpg — OldYorkGuy — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:The_'L'_building,_2013_09_05_%282%29.JPG_-_panoramio.jpg)
- [The 'L' building, 2014 01 03 (3).JPG - panoramio.jpg — OldYorkGuy — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:The_'L'_building,_2014_01_03_%283%29.JPG_-_panoramio.jpg)
- [Toronto 'L' building is still not complete as of 2014 04 06 (1).JPG - panoramio.jpg — OldYorkGuy — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Toronto_'L'_building_is_still_not_complete_as_of_2014_04_06_%281%29.JPG_-_panoramio.jpg)
- [Toronto's 'L' building seems to be almost complete on 2014 05 20 (3).JPG - panoramio.jpg — OldYorkGuy — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Toronto's_'L'_building_seems_to_be_almost_complete_on_2014_05_20_%283%29.JPG_-_panoramio.jpg)
- [L Tower Toronto.jpg — Roman Tokman — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:L_Tower_Toronto.jpg)
- City of Toronto orthophoto (Open Government Licence – Toronto)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.3764, 43.6464]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 33.4 m wide, 33 to 41 m deep, south wall slanted 13° | LiDAR, City of Toronto orthophoto |
| Curve | vertical to 90 m, then through 152 m, 179 m and 197 m to the peak | LiDAR section along the axis |
| Peak | 205 m | LiDAR 204.5 m, published 205 m |
| Foyer | 6 to 14.6 m | LiDAR |

Replaced provider ways: 238264282, 366948939, 950227680, 950227681, 950227682, 950227683, 950227684, 950227685. 

## Modelling choices and limits

OSM draws the south wall 3 m too far north; the model follows the laser heights.

Balcony slots and blinds follow a repeating pattern, not the exact plan of every floor. The chamfer at the foot of one corner, seen in construction photographs, is left out. The foyer is simplified to four facets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks l-tower-toronto`
- Focused test: `node --test src/peregrine/landmarks/top-cities/l-tower-toronto/l-tower-toronto.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids l-tower-toronto --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5,159 | 5 | 79,032 |
| far | 1,260 | 3 | 22,164 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
