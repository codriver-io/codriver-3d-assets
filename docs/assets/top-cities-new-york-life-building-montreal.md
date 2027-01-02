# New York Life Building

Original procedural exterior, Montréal, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

The first tall office building of Montréal (1889) on Place d’Armes, by Babb, Cook & Willard: eight storeys of red Scottish sandstone with rows of windows that end in round arches, a deep entrance arch, and a clock tower with a small copper-capped turret at its corner.

- [Édifice New York Life, Wikipédia](https://fr.wikipedia.org/wiki/%C3%89difice_New_York_Life)
- [New York Life Insurance Building (Montreal), Wikipedia](https://en.wikipedia.org/wiki/New_York_Life_Insurance_Building,_Montreal)
- [OSM mapped outline (way 339885417)](https://www.openstreetmap.org/way/339885417)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Edifice New York Life Montreal 06.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_New_York_Life_Montreal_06.jpg)
- [Edifice Aldred 08.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Aldred_08.jpg)
- [Edifice New York Life Montreal 07.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_New_York_Life_Montreal_07.jpg)
- [Edifice New York Life Montreal 14.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_New_York_Life_Montreal_14.JPG)
- [Edifice New York Life Montreal 21.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_New_York_Life_Montreal_21.JPG)
- [Edifices New York Life et Aldred 10.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifices_New_York_Life_et_Aldred_10.jpg)
- [Montreal, August 2017 - 122.jpg — Another Believer — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Montreal,_August_2017_-_122.jpg)
- [Place d'Armes August 2017 02.jpg — Arild Vågen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_d'Armes_August_2017_02.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5568, 45.5051]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 24 × 32.9 m | OSM way 339885417 |
| Cornice | 35.5 m, balustrade to 36.9 m, roof storey set back at 38 m | LiDAR sections every 2 m, photographs |
| Clock tower | 11.9 × 12.6 m, 44.8 m, balustrade to 46.1 m | LiDAR |
| Turret | tip 49.8 m | LiDAR 48.8 m, photographs |
| Light well | 9 × 9.5 m, floor at 31 m | LiDAR |
| Bays | three and the tower on the square, ten on rue Saint-Jacques | photographs |

Replaced provider ways: 339885417. 

## Modelling choices and limits

All windows are real openings with stone surrounds near. The rock-faced corners are drawn as proud courses.

The carved ornament by Henry Beaumont is reduced to plain blocks and panels. The east and rear walls are partly hidden and drawn as plain brick with few windows. The clock has rings and hands but no numerals.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks new-york-life-building-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/new-york-life-building-montreal/new-york-life-building-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids new-york-life-building-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9,594 | 9 | 141,680 |
| far | 2,110 | 7 | 35,972 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
