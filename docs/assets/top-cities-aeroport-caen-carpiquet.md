# Caen-Carpiquet Airport terminal

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Carpiquet, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The passenger terminal of Caen-Carpiquet airport, opened in 2002: one wide curved metal roof sweeping almost to the ground at both ends over bowed glazed fronts, with a thin canopy on raking struts at the entrance.

Architect: not found in the sources read; opened 2002.

- [Aéroport de Caen-Carpiquet](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Caen-Carpiquet)
- [OSM mapped outline (way 263422674)](https://www.openstreetmap.org/way/263422674)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aérogare Aéroport de Caen - Carpiquet.jpg — Cboschet — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9rogare_A%C3%A9roport_de_Caen_-_Carpiquet.jpg)
- [Aéroport de caen carpiquet.JPG — Crochet.david — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_de_caen_carpiquet.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.459, 49.183]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof | 72 x 40 m, crown 11.4 m, ends 4 to 4.4 m | IGN LiDAR HD profiles, mapped outline |
| Entrance canopy | 40 m long, outer edge 5.6 m high | IGN LiDAR HD; length from photographs |
| North-west canopy | 9.4 x 18.8 m, 3.85 m high | IGN LiDAR HD |
| South-east box | 9 x 31 m, 7.85 m high | IGN LiDAR HD |
| Glazing | 46 m long, 4.2 m behind the roof edge, joints about 1.7 x 2.9 m | estimated from photographs |

Replaced provider objects: way/263422674. The model owns the terminal's mapped outline (way 263422674).

## Modelling choices and limits



The lettering, the operator's names and all aircraft are left out. The old control tower and the older buildings, 130 m to the south-east, stay with the map. The front towards the apron is estimated from the car park front: no free photograph shows it.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-caen-carpiquet`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-caen-carpiquet/aeroport-caen-carpiquet.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-caen-carpiquet --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 1476 | 9 | 36588 |
| far | 338 | 7 | 18284 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
