# Édifice Price

Original procedural exterior, Québec, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Old Québec's art deco tower of 1931, grey limestone with vertical piers, stepping back to a steep green copper roof.

Architect and year: Ross and Macdonald (Montréal), built about 1929–1931; partners dead.

- [Édifice Price (Wikipédia)](https://fr.wikipedia.org/wiki/%C3%89difice_Price)
- [Price Building, English Wikipedia](https://en.wikipedia.org/wiki/%C3%89difice_Price)
- [OSM mapped outline (way 27336877)](https://www.openstreetmap.org/way/27336877)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Edifice-Price-Bassin-Louise.JPG — Gilbert Bochenek — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice-Price-Bassin-Louise.JPG)
- [Edifice Price 02.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Price_02.JPG)
- [Edifice Price 03.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Price_03.jpg)
- [Edifice Price 07.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Price_07.JPG)
- [Edifice Price 10.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Price_10.JPG)
- [Clarendon - Price - 01.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Clarendon_-_Price_-_01.jpg)
- [Clarendon - Price - 03.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Clarendon_-_Price_-_03.jpg)
- [Edifice Price 14.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Edifice_Price_14.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-71.20811, 46.81295]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Footprint | about 23 × 27 m | OSM w27336877 |
| Total height | 82 m | OSM height; LiDAR 81 to 82 m |
| Base block with end wings | 19.5 m | LiDAR; photographs |
| Shaft | to 48.5 m, about 15.6 m wide | LiDAR; photographs |
| Arched storey | to 59 m | LiDAR; photograph proportion |
| Crown and roof eave | 67.5 to 68.5 m | LiDAR; photograph proportion |
| Ground slope across the footprint | about 0.5 m | LiDAR terrain 52.1 to 52.9 m |

Replaced provider objects: 27336877.

## Modelling choices and limits

Base block on the mapped outline, then a shaft, an arched storey and a crown, each set back, with real window openings, proud piers on the shaft, an arched entrance, carved spandrel panels suggested as flat plates, and a steep hipped copper roof with a small lantern.

Setback heights and widths are read from photographs and LiDAR to about 1 m. The back and west faces are partly guessed. Carving, the roof spotlights, flags and flagpoles are left out. No terrain pad: the ground is nearly flat.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks edifice-price-quebec`
- Focused test: `node --test src/peregrine/landmarks/top-cities/edifice-price-quebec/edifice-price-quebec.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids edifice-price-quebec --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8497 | 6 | 112544 |
| far | 4515 | 6 | 59684 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
