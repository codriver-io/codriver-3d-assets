# Gare de Nantes

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Nantes, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

Nantes main station: the 1968 north building by Louis Arretche, the mezzanine of 2020 by Rudy Ricciotti bridging the tracks on white branching columns, and the 1989 south building, with the glazed office tower at the north-east corner.

Architect: Louis Arretche (north building, 1968), Rudy Ricciotti (mezzanine, 2020); south building 1989.

- [Wikipedia: Gare de Nantes](https://fr.wikipedia.org/wiki/Gare_de_Nantes)
- [OSM mapped outline (way 142292487)](https://www.openstreetmap.org/way/142292487)
- [OSM mapped outline (way 762088042)](https://www.openstreetmap.org/way/762088042)
- [OSM mapped outline (way 310066165)](https://www.openstreetmap.org/way/310066165)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Nantes-gare-extension Tour Direction-02.jpg — MHM55 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nantes-gare-extension_Tour_Direction-02.jpg)
- [Gare de Nantes-2025.jpg — MHM55 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Nantes-2025.jpg)
- [Flickr - IngolfBLN - Nantes - Gare (58).jpg — IngolfBLN — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Flickr_-_IngolfBLN_-_Nantes_-_Gare_(58).jpg)
- [Flickr - IngolfBLN - Nantes - Gare (57).jpg — IngolfBLN — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Flickr_-_IngolfBLN_-_Nantes_-_Gare_(57).jpg)
- [Gare Nantes - Nantes (FR44) - 2022-09-17 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Nantes_-_Nantes_(FR44)_-_2022-09-17_-_3.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.54222, 47.21694]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Mezzanine | 161 m long (v -71 to 89), glazed box 24 m wide | OSM and LiDAR |
| Mezzanine roof | edges 17.2 to 18 m, crown 20 m | LiDAR |
| Concourse floor and soffit | 12 m and 10.8 m | OSM min_height; soffit estimated from photographs |
| Columns | 18, in pairs 16.7 m apart | OSM |
| North building | 113 m long, 10 m high | LiDAR and OSM |
| South building | 133 m long, about 7 m | LiDAR |
| Tower | 15 by 44 m, parapet 31.5 m, plant 34.5 m | LiDAR |

Replaced provider ways: 142292487, 762088042, 310066165, 905355268, 905355267, 904402129, 904402128, 904402130, 904402132, 904402131, 904410131, 1155041120, 522246947, 904777877, 904777879, 904777881, 904777883.

## Modelling choices and limits

Set out from LiDAR on an axis turned 16.3 degrees. The eighteen columns stand on their mapped positions. Flat ground plane: the ground under the footprint varies by about 1 m.

The white trees are simplified and those of the concourse are set just outside its glazing so that they read from the street. The foliage roof edge is a coarse lattice. The mosaic is an impression in flat patches and its wall is assumed to be the north end. South building and track side are plain, as no exterior photograph of them was available. No tracks, platforms, trains or lettering.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-nantes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-nantes/gare-de-nantes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-nantes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10496 | 10 | 154504 |
| far | 2594 | 8 | 47008 |

**Cityscape: verified. Full 3D world: verified.**
