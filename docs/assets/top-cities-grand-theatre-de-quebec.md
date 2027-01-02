# Grand Théâtre de Québec

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Québec, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Theatre of 1971: a square concrete box with fins between plain panels, dark glazed corners with stairs behind them, a steel and glass screen put round it in 2019, and a tall stage tower over a falling roof.

Architect: Victor Prus, 1971; glass screen by Lemay and Atelier 21, 2019. The rights decision is the owner's.

- [Grand Théâtre de Québec, Wikipédia](https://fr.wikipedia.org/wiki/Grand_Th%C3%A9%C3%A2tre_de_Qu%C3%A9bec)
- [OSM mapped outline (way 31121378)](https://www.openstreetmap.org/way/31121378)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Grand Theatre de Quebec 19.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Theatre_de_Quebec_19.jpg)
- [Grand Theatre de Quebec 05.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Theatre_de_Quebec_05.jpg)
- [Grand Theatre de Quebec 08.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Theatre_de_Quebec_08.jpg)
- [Grand Theatre de Quebec 12.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Theatre_de_Quebec_12.jpg)
- [Grand Theatre de Quebec 18.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Theatre_de_Quebec_18.jpg)
- [Grand Theatre de Quebec 22.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Theatre_de_Quebec_22.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-71.2222, 46.806]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Box | 60.8 × 55 m, head 18.4 m | map outline, LiDAR |
| Bays | 6.1 m, eight and seven between the corners | aerial picture |
| Stage tower | 19.8 × 32 m, 35.6 m high | LiDAR |
| Auditorium roof | falls from 27.4 to 23.7 m | LiDAR |
| Screen | 3.1 m in front of the panels, 19.1 m high | aerial picture, photographs |

Replaced provider ways: 31121378. 

## Modelling choices and limits

The laser survey does not show the screen clearly, so its depth and height come from the aerial picture and the photographs.

The glass of the 2019 screen is clear, so only its posts, rails and top strip are modelled and the concrete stays visible behind them. The carved relief of the panels, the lettering and the planted terraces are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks grand-theatre-de-quebec`
- Focused test: `node --test src/peregrine/landmarks/top-cities/grand-theatre-de-quebec/grand-theatre-de-quebec.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids grand-theatre-de-quebec --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4,402 | 10 | 78,516 |
| far | 1,320 | 7 | 30,884 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
