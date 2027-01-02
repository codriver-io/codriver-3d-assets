# Salle Wilfrid-Pelletier, Place des Arts

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

The large concert and opera hall of Place des Arts (1963): a sweeping curved front of slender white concrete piers before dark glass, and above it the long wedge of the auditorium, edged in green copper and rising towards the stage. The street side has rows of tall narrow windows and a bronze gallery.

Architect: Affleck, Desbarats, Dimakopoulos, Lebensold, Sise (today Arcop), 1963. The rights decision is the owner's.

- [Salle Wilfrid-Pelletier, Wikipédia](https://fr.wikipedia.org/wiki/Salle_Wilfrid-Pelletier)
- [Place des Arts, Wikipedia](https://en.wikipedia.org/wiki/Place_des_Arts)
- [OSM mapped outline (way 19891257)](https://www.openstreetmap.org/way/19891257)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [2022-05-07 Foyer, Salle Wilfrid-Pelletier (Montreal).jpg — Thomas1313 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2022-05-07_Foyer,_Salle_Wilfrid-Pelletier_%28Montreal%29.jpg)
- [Place des Arts - 005.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_des_Arts_-_005.jpg)
- [Place des Arts 07.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_des_Arts_07.JPG)
- [Place des Arts 27.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_des_Arts_27.jpg)
- [Place des Arts 53.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_des_Arts_53.JPG)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5668, 45.5082]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 101 × 71 m | OSM way 19891257 |
| Curved front | 13.9 m high, one pier every 3.6 m, 2.6 m deep | LiDAR, aerial picture, photographs |
| Auditorium wedge | 66 × 34 to 43 m, roof from 24.9 to 31.6 m | LiDAR sections every 4 m |
| Rear block | 15.1 m high | LiDAR |
| Copper edge | 1.9 m | photographs |

Replaced provider ways: 19891257. 

## Modelling choices and limits

The glass stands just behind the piers (3.1 m from their front line), so the front reads as a deep gallery. Far away every second pier is left out and the others are wider.

Only the hall is modelled, not the other theatres, the esplanade or its pools. Window counts on the street sides follow two photographs; the north side is mirrored from them. The street behind lies about 1.4 m lower than the esplanade; the model stands on the esplanade level.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks place-des-arts-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/place-des-arts-montreal/place-des-arts-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids place-des-arts-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3,620 | 7 | 59,476 |
| far | 1,768 | 6 | 31,556 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
