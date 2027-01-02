# Hamilton GO Centre

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Hamilton, Ontario, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Art Moderne station of the Toronto, Hamilton and Buffalo Railway, finished in 1933 and used by GO trains since 1996: a stepped limestone block with a glazed slot and a flagpole up the middle, low wings with rounded corners, and the platform canopy behind.

Architects: Fellheimer and Wagner, 1933 (plaque on the building). Alfred Fellheimer died in 1959 and Steward Wagner in 1958, less than 70 years ago for both; the rights decision is the owner's.

- [Fellheimer and Wagner, North Carolina Architects](https://ncarchitects.lib.ncsu.edu/people/P000462)
- [Hamilton GO Centre, Wikipedia](https://en.wikipedia.org/wiki/Hamilton_GO_Centre)
- [OSM mapped outline (way 122209393)](https://www.openstreetmap.org/way/122209393)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [TH&B Railway Station 1.JPG — Robbie.dmo — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:TH%26B_Railway_Station_1.JPG)
- [Bus bays IMG 20220827 135923557.jpg — Oaktree b — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bus_bays_IMG_20220827_135923557.jpg)
- [GO Station (6577549861).jpg — V. L. — CC0; comparison only](https://commons.wikimedia.org/wiki/File:GO_Station_%286577549861%29.jpg)
- [Hamilton Go Centre (37937240326).jpg — Adam Moss from Tonawanda, New York, United States — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Hamilton_Go_Centre_%2837937240326%29.jpg)
- [Hamilton GO Centre.JPG — Nhl4hamilton | Chit-Chat — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Hamilton_GO_Centre.JPG)
- City of Toronto orthophoto (Open Government Licence – Toronto)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.8692, 43.253]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main block | 19.6 × 15.5 m, 19.9 m high | LiDAR, OSM parts |
| Middle tower | 10 m wide, 24.4 m; flagpole to 31.5 m | LiDAR; pole from photographs |
| Wings | 7.8 m wide, 6.7 m high | LiDAR |
| Platform and canopy | 5 m and 9 m above the street | LiDAR |

Replaced provider ways: 122209393, 1121566784, 1121566785, 1121566786, 1121566787, 1121566788. 

## Modelling choices and limits

Ground is the pavement of Hunter Street, 97.6 m above sea level; the railway behind lies about 4 m higher. Aerial check: Ontario imagery 2018 to 2022 (Open Government Licence – Ontario).

The bus terminal with its folded blue roofs, the tracks and the raised railway land are not part of the model; the canopy ends with the station outline although the real one runs on to the east. Signs and logos are left out. The concourse front is simplified.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hamilton-go-centre`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hamilton-go-centre/hamilton-go-centre.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hamilton-go-centre --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2,584 | 6 | 42,532 |
| far | 888 | 3 | 15,308 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
