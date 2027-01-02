# Aéroport de Perpignan-Rivesaltes

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Perpignan, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The passenger terminal of Perpignan-Rivesaltes: a departures hall under a tilted roof carried out over the pavement by tall white V-shaped pillars, an arrivals hall beside it under a roof that rises in one long wave, a white screen pierced with round holes on the apron side, then the ochre hall next door and the control tower with its glass cabin.

- [Aéroport de Perpignan-Rivesaltes, Wikipedia (French)](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Perpignan-Rivesaltes)
- [OSM mapped outline (way 81583858)](https://www.openstreetmap.org/way/81583858)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aeroport Perpignan.jpg — Aéroport de Perpignan — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aeroport_Perpignan.jpg)
- [MB8A1171.jpg — Alexandre66000 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:MB8A1171.jpg)
- [Rivesaltes - Aéroport - Tour de contrôle.jpg — Fabricio Cardenas — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rivesaltes_-_A%C3%A9roport_-_Tour_de_contr%C3%B4le.jpg)
- [Aeroport Perpignan Rivesaltes.jpg — Aéroport de Perpignan — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aeroport_Perpignan_Rivesaltes.jpg)
- [MB8A1150.jpg — Alexandre0798 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:MB8A1150.jpg)
- [MB8A1382.jpg — Alexandre0798 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:MB8A1382.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.868747,42.740859]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Departures roof | 42 m long, street edge 12.1 m, falling to 10.6 m | LiDAR |
| Arrivals wave roof | 27 × 34 m, from 6.7 m to 9.8 m | LiDAR |
| Apron block with the screen | 48 × 14 m, 11.2 to 12.6 m | LiDAR; screen position from a photograph |
| Apron canopy | 75 × 7 m at 4.3 m | LiDAR |
| Hall next door | 25 × 31 m, 7.4 to 8 m | LiDAR |
| Control tower | block 14.9 m, terrace 17.7 m, cabin roof 21.9 m | LiDAR |
| V-shaped pillars | five, feet 8 m apart | estimated from photographs |
| Floor and window levels | first floor 4 to 4.9 m | estimated from photographs |

Replaced provider ways: 81583858, 81587430, 1239895151, 81699122, 672278042, 1408763106, 1408763107, 1408763108, 1408763109, 81686176. 

## Modelling choices and limits

Level y=0 is the pavement on the street side; the apron behind is about half a metre higher in reality and drawn at the same level. Walls run 0.9 m below y=0. The control tower stands 25 m from the hall next to the terminal and is part of the same row, so it is included.

All lettering, regional and airline signs and flags are left out, with the furniture on the pavement. The holes of the screen follow a repeating pattern, not the real drawing. The pale hall and the office block below the tower are simplified: few photographs show them. The low building attached west of the arrivals hall and the solar car parks are left to the map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-de-perpignan`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-de-perpignan/aeroport-de-perpignan.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-de-perpignan --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10582 | 8 | 117536 |
| far | 3815 | 8 | 48140 |

**Cityscape: verified. Full 3D world: verified.**
