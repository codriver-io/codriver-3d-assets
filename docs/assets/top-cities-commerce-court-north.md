# Commerce Court North

Original procedural exterior, Toronto, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Head office of the Canadian Bank of Commerce, finished in 1931 by York and Sawyer with Darling and Pearson: a limestone banking hall with tall round arches, a shaft that steps back at four levels, and a crown of buttresses round a green copper roof. It was the tallest building in the British Empire for thirty years.

- [Commerce Court, Wikipedia](https://en.wikipedia.org/wiki/Commerce_Court)
- [OSM mapped outline (way 43417400)](https://www.openstreetmap.org/way/43417400)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [The Canadian Bank of Commerce Building (Commerce Court North).jpg — Spudgun67 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:The_Canadian_Bank_of_Commerce_Building_%28Commerce_Court_North%29.jpg)
- [Commerce Court North.JPG — The original uploader was SimonP at English Wikipedia. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Commerce_Court_North.JPG)
- [Side facade of Commerce Court.jpg — Patrick B — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Side_facade_of_Commerce_Court.jpg)
- [Commerce Court West 2021.jpg — Canmenwalker — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Commerce_Court_West_2021.jpg)
- [Commerce Court North Toronto May 2012.jpg — Tyler. Chris Tyler from Toronto, Canada — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Commerce_Court_North_Toronto_May_2012.jpg)
- City of Toronto orthophoto (Open Government Licence – Toronto)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.3788, 43.6484]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Podium | 45.2 × 51.5 m, parapet 39.2 m | LiDAR, City of Toronto orthophoto |
| Shaft | 29.1 × 29.2 m, side bays 18.4 m wide to 96.6 m | LiDAR sections |
| Setbacks | 106, 120, 132.4 and 140.2 m | LiDAR, photograph |
| Roof | copper pyramid to 143.8 m | LiDAR |

Replaced provider ways: 43417400, 306196014, 306196015, 306196016, 306196017, 306196018. 

## Modelling choices and limits

OSM places the tower about 2.4 m north of the laser heights; the model follows the laser heights.

Carved heads, reliefs and the corbel tables are reduced to blocks. The King Street front follows the photographed south and east fronts because no open photograph shows it whole.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks commerce-court-north`
- Focused test: `node --test src/peregrine/landmarks/top-cities/commerce-court-north/commerce-court-north.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids commerce-court-north --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 29,394 | 8 | 355,636 |
| far | 4,104 | 5 | 47,364 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
