# Aéroport de Toulouse-Blagnac

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toulouse, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The passenger terminal of Toulouse-Blagnac airport, halls A to D in one curved line: the grey panelled front of halls B and C bending round the forecourt with its two-level kerb and long canopy, the red metal roofs of hall B, the high white hall D with a curved glass front, the crescent-shaped boarding satellite with its glazed gangways, and the low pier with a saw-tooth roof beyond hall A.

Architect: Hall D: Cardete Huet Architectes, now Kardham Cardete Huet (2010); architects of the older halls not found.

- [Aéroport de Toulouse-Blagnac, Wikipedia (French)](https://fr.wikipedia.org/wiki/Aéroport_de_Toulouse-Blagnac)
- [OSM mapped outline (way 64425239)](https://www.openstreetmap.org/way/64425239)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aéroport Toulouse Blagnac, jettée.JPG — Caroline Léna Becker — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Toulouse_Blagnac,_jett%C3%A9e.JPG)
- [Aérogare LFBO 2016.jpg — Gyrostat — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9rogare_LFBO_2016.jpg)
- [Toulouse-Blagnac airport Hall D.JPG — Duch.seb — GFDL; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse-Blagnac_airport_Hall_D.JPG)
- [Aéroport de Toulouse-Blagnac, côté piste.jpg — Duch.seb — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_de_Toulouse-Blagnac,_c%C3%B4t%C3%A9_piste.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.373107,43.630946]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall D | 110 × 100 m, roof rising from 16.9 to 20.2 m | LiDAR and orthophoto |
| Satellite | crescent of 68 m outer and 44 m inner radius, roof 14 m | LiDAR |
| Halls B and C | front curve about 260 m long, roofs 15 to 19 m | LiDAR and OSM ways 64425239 and 64419169 |
| Hall A | front about 110 m, roof 10.4 m | LiDAR and OSM way 284184579 |
| Pier | 183 × 25 m, saw-tooth roof 6 to 10 m | LiDAR and OSM way 1238152868 |
| Front storeys | kerb level 5 m, canopy 9.5 m, window band above | LiDAR for the levels, photographs for the windows |

Replaced provider ways: 64425239, 64419169, 284184579, 570983269, 64418495, 1238152868, 470250952. 

## Modelling choices and limits

One flat ground is used, about halfway between the forecourt and the apron, which differ by up to 1.5 m. Only a narrow strip of the departures level is modelled along the front, so that the road itself stays with the map.

The airport name, signs, movable jet bridges, aircraft, the raised departures road and its ramps, the car parks and the hotel at the end of hall A are left out. The control tower stands well away from the terminal and is not part of the model. Window spacing on the airside and on hall A is approximate.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-toulouse-blagnac`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-toulouse-blagnac/aeroport-toulouse-blagnac.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-toulouse-blagnac --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 28803 | 11 | 337668 |
| far | 9727 | 8 | 104720 |

**Cityscape: verified. Full 3D world: verified.**
