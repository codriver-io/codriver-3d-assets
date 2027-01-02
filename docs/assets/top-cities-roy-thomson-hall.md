# Roy Thomson Hall

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toronto, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Concert hall by Arthur Erickson, opened in 1982: a round drum under a flaring net of mirror-glass triangles, on a square concrete deck beside David Pecaut Square.

Architect: Arthur Erickson with Mathers and Haldenby, 1982. The rights decision is the owner's.

- [Roy Thomson Hall, Wikipedia](https://en.wikipedia.org/wiki/Roy_Thomson_Hall)
- [OSM mapped outline (way 141694015)](https://www.openstreetmap.org/way/141694015)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [RoyThompsonHall.jpg — Kerthi — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:RoyThompsonHall.jpg)
- [David Pecaut Square (24820899458).jpg — Jeff Hitchcock from Seattle, WA, USA — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:David_Pecaut_Square_%2824820899458%29.jpg)
- [Roy Thompson Hall, 2015 05 05 (1).jpg — OldYorkGuy — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Roy_Thompson_Hall,_2015_05_05_%281%29.jpg)
- [Roy Thomson Hall (497150962).jpg — BriYYZ from Toronto, Canada — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Roy_Thomson_Hall_%28497150962%29.jpg)
- [Roy Thomson Hall.jpg — The original uploader was SimonP at English Wikipedia. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Roy_Thomson_Hall.jpg)
- [TIFF Event Pecaut 01.jpg — PvOberstein — CC0; comparison only](https://commons.wikimedia.org/wiki/File:TIFF_Event_Pecaut_01.jpg)
- [Toronto Canada Day IMG 5252 (2629747578).jpg — 松林 Ｌ from Toronto, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Toronto_Canada_Day_IMG_5252_%282629747578%29.jpg)
- City of Toronto orthophoto (Open Government Licence – Toronto)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.3864, 43.6466]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Deck | 76.6 × 73.6 m, top 5.9 m | LiDAR, City of Toronto orthophoto |
| Drum | 71.4 m across at the deck, 49.8 m at the rim | LiDAR, sections both ways |
| Rim | 26.8 m above Simcoe Street | LiDAR 110.7 m above sea level; street 83.9 m |

Replaced provider ways: 141694015, 169777693, 888791530. 

## Modelling choices and limits

OSM turns the drum into a polygon of 43 points; the model uses the circle fitted to the laser heights.

The net has 11 rows of 60 panels, fewer than the real one, and the reflections are two flat tones. The sunken garden on the north side is at pavement level because the ground is not cut. Signs and the screen on the corner are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks roy-thomson-hall`
- Focused test: `node --test src/peregrine/landmarks/top-cities/roy-thomson-hall/roy-thomson-hall.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids roy-thomson-hall --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6,238 | 8 | 111,068 |
| far | 792 | 5 | 22,620 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
