# Paris Charles de Gaulle Airport, Terminal 2 and TGV station

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Roissy-en-France, Paris region, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Halls C, D, E and F of Terminal 2 at Paris-Charles de Gaulle, facing each other in pairs across two road loops, with the TGV station's rising glass roofs, the lens-shaped hotel that stands across it and the south control tower.

Architect: Paul Andreu (died 2018), with Jean-Marie Duthilleul (died 2026) and Peter Rice (died 1992) for the TGV station; halls C and D 1981 to 1993, station and hotel 1994 to 1995, hall F 1998 to 1999, hall E 2003, rebuilt 2008.

- [Gare de l'aéroport Charles-de-Gaulle 2 TGV](https://fr.wikipedia.org/wiki/Gare_A%C3%A9roport_Charles-de-Gaulle_2_TGV)
- [OSM mapped outline (way 140940413)](https://www.openstreetmap.org/way/140940413)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [15-07-22-Flughafen-Paris-CDG-RalfR-N3S 9847.jpg — Ralf Roletschek — GFDL 1.2; comparison only](https://commons.wikimedia.org/wiki/File:15-07-22-Flughafen-Paris-CDG-RalfR-N3S_9847.jpg)
- [CDG airport terminal 2 at dusk 7.jpg — Syced — CC0; comparison only](https://commons.wikimedia.org/wiki/File:CDG_airport_terminal_2_at_dusk_7.jpg)
- [Le Mesnil-Amelot - CDG Terminal 2F 20171027.jpg — Pymouss — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Mesnil-Amelot_-_CDG_Terminal_2F_20171027.jpg)
- [Paris - Charles de Gaulle (Roissy) (CDG - LFPG) AN0844044.jpg — Dmitry Avdeev — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Charles_de_Gaulle_(Roissy)_(CDG_-_LFPG)_AN0844044.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.5732279, 49.0038297]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

Terrain pad (Full 3D world): on the mapped outline; y=0 is the road at the doors of halls D and E (104.6 m in the app's ground, 105.9 m in the survey). The pad also takes the ground between the halls, which the survey shows flat (105 to 107 m) and the open terrain humps by up to 8 m.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Halls C and D | roof at 16.6 m and 13.6 m, nine bays each | IGN LiDAR HD profiles, mapped outlines |
| Halls E and F | roof from 14 m on the road side to 20.6 m, 75 m deep | IGN LiDAR HD profiles |
| Gate piers of hall F | ridge 21.8 m, eaves 12.8 m, 45 m wide, 135 to 147 m long | IGN LiDAR HD |
| Gate pier of hall E | 650 m long, 33 m wide, 18.4 m high | IGN LiDAR HD, mapped outline |
| Station roofs | rising from 5.6 m to 19.4 m over about 100 m | IGN LiDAR HD |
| Hotel | 174 m long, 30 m wide, 27.6 m high | IGN LiDAR HD, mapped outline |
| Control tower | 80 m, saucer 21 m across, shaft 10.8 m | OpenStreetMap height and outline; proportions from a photograph |

Replaced provider objects: way/140940413, way/172836959, relation/7409460, relation/12238150, relation/12238148, way/178878402, way/178878409, way/1020882998, way/1020883004, way/1222110810, way/1020883001, way/40016806, way/52667314, way/178875934, way/178875935, way/178875936, way/179450440, way/1020883002, way/1020882995, way/1020882996, way/1222110811. The outline covers both pairs of halls, hall E's gate pier with its offices, the station with its canopies, the hotel and the control tower.

## Modelling choices and limits



Halls A, B and G, the satellites, the viaducts, car parks, boarding bridges and lightweight sheds stay with the map. The platforms under the station roofs are not modelled: the roofs close down to the ground. The control tower is set from the mapped outline and height, because the LiDAR survey predates or misses it.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cdg-terminal-2`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cdg-terminal-2/cdg-terminal-2.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cdg-terminal-2 --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15400 | 14 | 205716 |
| far | 5484 | 7 | 81620 |

**Cityscape: checked in the app on 2026-12-30 from afar, near and at street level, day and night, with and without lane details; the raised roads of the lane details pass between the halls and in front of the hotel. Full 3D world: checked from afar, near and at street level.**
