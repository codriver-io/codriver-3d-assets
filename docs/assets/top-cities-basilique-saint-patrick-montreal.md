# St. Patrick's Basilica

Original procedural exterior, Montréal, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Montréal's Irish Catholic basilica of 1843–1847 by Pierre-Louis Morin and Félix Martin: grey limestone Gothic Revival with a single front tower and copper spire, two slate-capped turrets, a rose window over a gabled portal, and buttressed walls with tall lancets under a long dark metal roof.

Architect and year: Pierre-Louis Morin (1811–1886) and Félix Martin, SJ (1804–1886); both deceased

- [St. Patrick's Basilica (Wikipédia)](https://fr.wikipedia.org/wiki/Basilique_Saint-Patrick_de_Montr%C3%A9al)
- [Wikipedia (en), St. Patrick's Basilica (Montreal)](https://en.wikipedia.org/wiki/St._Patrick's_Basilica_(Montreal))
- [Wikipédia (fr), Basilique Saint-Patrick de Montréal](https://fr.wikipedia.org/wiki/Basilique_Saint-Patrick_de_Montr%C3%A9al)
- [Wikimedia Commons photos by Jeangagnon, CC BY-SA 3.0 (looked at only)](https://commons.wikimedia.org/wiki/Category:Saint_Patrick%27s_Basilica_(Montreal))
- [OSM mapped outline (way 112854784)](https://www.openstreetmap.org/way/112854784)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Basilique Saint Patrick Montreal 01.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Patrick_Montreal_01.jpg)
- [Basilique Saint Patrick Montreal 05.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Patrick_Montreal_05.jpg)
- [Basilique Saint Patrick Montreal 09.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint_Patrick_Montreal_09.JPG)
- [Basilique Saint-Patrick Montreal 15.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Patrick_Montreal_15.jpg)
- [Basilique Saint-Patrick Montreal 18.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Patrick_Montreal_18.jpg)
- [Basilique Saint-Patrick Montreal 21.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Patrick_Montreal_21.jpg)
- [Basilique Saint-Patrick Montreal 34.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Patrick_Montreal_34.jpg)
- [Basilique Saint-Patrick Montreal 39.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Patrick_Montreal_39.jpg)
- [Basilique Saint-Patrick Montreal 44.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Saint-Patrick_Montreal_44.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.56483, 45.50354]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| spire tip | 69 m | Wikipedia en/fr; NRCan LiDAR surface max 66.5 m on the 1 m grid |
| ridge | 34.5 m | LiDAR |
| eaves | 19.5 m | LiDAR roof profile, photos |
| tower top / spire foot | 44 m | photo proportions |
| length x width | 71 x 34 m | OSM outline (Wikipedia 71 x 32 m) |
| axis | 24.5° (front faces 115°) | OSM outline |

Replaced provider objects: 112854784.

## Modelling choices and limits

One roof over nave and aisles (a hall church, as LiDAR shows), hipped onto a polygonal apse; eight lancet bays each side; small south porch at the mapped bump; statue and tracery only suggested.

Terrain under the footprint rises about 3 m from the front (east) to the apse (west); the model stands on a flat datum, so the front steps and the retaining slope below are not modelled. North side and apse windows are inferred from the south side (no photo of them). The rear sacristy and presbytery buildings stay the base map's.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-saint-patrick-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-saint-patrick-montreal/basilique-saint-patrick-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-saint-patrick-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10694 | 10 | 158576 |
| far | 3546 | 7 | 61164 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
